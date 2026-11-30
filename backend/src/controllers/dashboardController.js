const pool = require("../db/db");

const getDashboardData = async (req, res) => {
  try {
    const user_id = req.user.id;
    const n = (v) => Number(v ?? 0);
    //Previous transaction list
    const [transactionResult, escrowResult] = await Promise.all([
      pool.query(
        `SELECT 
                t.transaction_id,
                COALESCE(u.username, t.counterparty) AS counterparty,
                t.amount, 
                t.created_at 
            FROM transactions t
            JOIN accounts a ON t.account_id = a.account_id
            LEFT JOIN accounts ca ON t.counterparty = ca.account_id::varchar
            LEFT JOIN users u ON ca.user_id = u.user_id
            WHERE a.user_id = $1
            ORDER BY t.created_at DESC
            LIMIT 10`,
        [user_id],
      ),
      pool.query(
        `SELECT
      COALESCE(SUM(amount) FILTER (WHERE seller_id=$1),0) AS incoming,
      COALESCE(SUM(amount) FILTER (WHERE buyer_id=$1),0) AS outgoing,
      COUNT(*) as active_count,
      COUNT(*) FILTER(WHERE seller_id =$1) as incoming_count,
      COUNT(*) FILTER(WHERE buyer_id =$1) as outgoing_count,
      MIN(CASE status
      WHEN 'FUNDED' THEN ship_by
      WHEN 'SHIPPED' THEN deliver_by
      WHEN 'DELIVERED' THEN auto_release_at
      END)as next_deadline
      FROM deals 
      WHERE status IN ('FUNDED','SHIPPED','DELIVERED','DISPUTED') AND (seller_id =$1 OR buyer_id =$1)`,
        [user_id],
      ),
    ]);
    const e = escrowResult.rows[0];

    return res.status(200).json({
      message: "Dashboard Data",
      data: {
        transactions: transactionResult.rows,
        escrow: {
          incoming: n(e.incoming),
          outgoing: n(e.outgoing),
          total: n(e.incoming) + n(e.outgoing),
          incomingCount: n(e.incoming_count),
          outgoingCount: n(e.outgoing_count),
          activeCount: n(e.active_count),
          nextDeadline: e.next_deadline,
        },
      },
    });
  } catch (error) {
    console.error("Dashboard Error:", error.message);
    return res
      .status(500)
      .json({ message: "Server error fetching dashboard data" });
  }
};

module.exports = { getDashboardData };
