const pool = require("../db/db");

const getDashboardData = async (req, res) => {
  try {
    const user_id = req.user.id;
    const n = (v) => Number(v ?? 0);
    //Previous transaction list
    const [transactionResult, escrowResult, statsResult,needsYouResult] = await Promise.all([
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
      pool.query(
        `SELECT
        COUNT(*) FILTER (WHERE status IN ('FUNDED','SHIPPED','DELIVERED')) AS active,
        COALESCE(SUM(amount) FILTER (WHERE status IN ('FUNDED','SHIPPED','DELIVERED')),0) as active_amount,
        COUNT(*) FILTER (WHERE status ='CREATED') AS awaiting_payment,
        COALESCE(SUM(amount) FILTER (WHERE status ='CREATED'),0) as awaiting_amount,
        COUNT(*) FILTER (WHERE status ='RELEASED') AS completed,
        COALESCE(SUM(amount) FILTER (WHERE status ='RELEASED'),0) as completed_amount,
        COUNT(*) FILTER (WHERE status ='DISPUTED') AS disputed,
        COALESCE(SUM(amount) FILTER (WHERE status ='DISPUTED'),0) as disputed_amount
        FROM deals
        WHERE seller_id =$1 OR buyer_id=$1`,
        [user_id],
      ),
      pool.query(
        `SELECT d.deal_id,d.title,d.amount,d.status,
          CASE d.status
            WHEN 'FUNDED' THEN d.ship_by
            WHEN 'SHIPPED' THEN d.deliver_by
            WHEN 'DELIVERED' THEN d.auto_release_at
          END AS due_at,
          CASE
            WHEN d.seller_id=$1 AND d.status='SHIPPED' AND d.cancel_requested THEN 'CANCEL_REQUEST'
            WHEN d.seller_id=$1 AND d.status='FUNDED' THEN 'SHIP'
            WHEN d.seller_id=$1 AND d.status='SHIPPED' THEN 'DELIVER'
            WHEN d.buyer_id=$1 AND d.status='DELIVERED' THEN 'RELEASE'
          END AS action,
          CASE WHEN d.buyer_id=$1 THEN 'BUYER' ELSE 'SELLER' END AS my_role
        FROM deals d
        WHERE (d.buyer_id =$1 AND d.status='DELIVERED')
          OR (d.seller_id=$1 AND d.status IN ('FUNDED','SHIPPED'))
        ORDER BY due_at ASC NULLS LAST
        LIMIT 3`,
        [user_id]
      ),
    ]);
    const e = escrowResult.rows[0];
    const s = statsResult.rows[0];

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
        dealStats: {
          active: { count: n(s.active), amount: n(s.active_amount) },
          awaitingPayment: {
            count: n(s.awaiting_payment),
            amount: n(s.awaiting_amount),
          },
          completed: { count: n(s.completed), amount: n(s.completed_amount) },
          disputed: { count: n(s.disputed), amount: n(s.disputed_amount) },
        },
        needsYou:needsYouResult.rows,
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
