const pool = require("../db/db");
const stripe = require("stripe")(process.env.STRIPE_SECRET_KEY);

const UNKNOWN_OUTCOME = ["StripeConnectionError", "StripeAPIError"];
const isUnknownOutcome = (err) => UNKNOWN_OUTCOME.includes(err.type);

function sendWithdrawal({ transaction_id, cents, destination, description }) {
  return stripe.transfers.create(
    {
      amount: cents,
      currency: "sgd",
      destination: destination,
      description: description,
      metadata: { transaction_id }
    },
    {
      idempotencyKey: `withdraw_${transaction_id}`,
    },
  );
}
async function markCompleted(transaction_id, stripeRef) {
  await pool.query(
    `UPDATE transactions SET status='COMPLETED',stripe_ref=$1,updated_at=NOW() WHERE transaction_id =$2`,
    [stripeRef, transaction_id],
  );
}
async function markFailed(transaction_id) {
  await pool.query(
    `WITH failed AS (
        UPDATE transactions SET status='FAILED',updated_at=NOW()
        WHERE transaction_id =$1 AND status='PENDING'
        RETURNING account_id,amount 
        )
        UPDATE accounts a SET balance=a.balance-failed.amount, updated_at=NOW() FROM failed WHERE a.account_id = failed.account_id`,
    [transaction_id],
  );
}

module.exports = {
  sendWithdrawal,
  isUnknownOutcome,
  markCompleted,
  markFailed,
};
