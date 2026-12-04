const pool = require("../db/db")
const { dbToCents } = require("../utils/money");
const { sendWithdrawal, markCompleted, markFailed, isUnknownOutcome } = require("../services/withdrawals");

const MIN_AGE = "2 minutes";
const MAX_AGE_HOURS = 23;

async function reconcileOne(row) {
  const ageHours = (Date.now() - new Date(row.created_at).getTime()) / 3_600_000;
  if (ageHours > MAX_AGE_HOURS) {
    console.error(`[reconciler] ${row.transaction_id} pending ${ageHours.toFixed(1)}h — manual review, not retrying`);
    return;
  }

  let transfer;
  try {
    transfer = await sendWithdrawal({
      transaction_id: row.transaction_id,
      cents: Math.abs(dbToCents(row.amount)),
      destination: row.stripe_connect_id,
      description: row.description,
    });
  } catch (err) {
    if (isUnknownOutcome(err)) {
      console.warn(`[reconciler] ${row.transaction_id} still unknown, will retry`);
      return;
    }
    if (err.type === "StripeIdempotencyError") {
      // same key, different parameters — the first attempt may have succeeded
      console.error(`[reconciler] ${row.transaction_id} parameter mismatch — manual review`);
      return;
    }
    await markFailed(row.transaction_id);
    console.log(`[reconciler] ${row.transaction_id} failed at Stripe, balance restored`);
    return;
  }

  await markCompleted(row.transaction_id, transfer.id);
  console.log(`[reconciler] ${row.transaction_id} completed (${transfer.id})`);
}
async function runWithdrawalReconciler() {
  const { rows } = await pool.query(
    `SELECT t.transaction_id, t.amount, t.description, t.created_at, u.stripe_connect_id
     FROM transactions t
     JOIN accounts a ON a.account_id = t.account_id
     JOIN users u ON u.user_id = a.user_id
     WHERE t.transaction_type = 'EXTERNAL_WITHDRAWAL'
       AND t.status = 'PENDING'
       AND t.created_at < NOW() - $1::interval
     ORDER BY t.created_at`,
    [MIN_AGE],
  );
  for (const row of rows) {
    try {
      await reconcileOne(row);
    } catch (err) {
      console.error(`[reconciler] ${row.transaction_id} error:`, err.message);
    }
  }
  return rows.length;
}
let running = false;
function startWithdrawalReconciler(intervalMinutes = 2) {
  setInterval(async () => {
    if (running) return;
    running = true;
    try {
      await runWithdrawalReconciler();
    } catch (err) {
      console.error("[reconciler] run failed", err.message);
    } finally {
      running = false;
    }
  }, intervalMinutes * 60 * 1000);
  console.log(`[reconciler] withdrawals checked every ${intervalMinutes} min`);
}
module.exports = { startWithdrawalReconciler, runWithdrawalReconciler };