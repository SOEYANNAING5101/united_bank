const pool = require("../db/db");
const {round2} = require("../schemas/helper")
const sgDate = (d) =>
  new Date(d).toLocaleDateString("en-CA", { timeZone: "Asia/Singapore" });

const lastDayOf = (month) => {
  const [y, m] = month.split("-").map(Number);
  return new Date(Date.UTC(y, m, 0)).toISOString().slice(0, 10);
};
const addDays = (s, n) => {
  const [y, m, d] = s.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d + n)).toISOString().slice(0, 10);
};
const getChartData = async (req, res) => {
  try {
    const { account_id, month } = req.valid.query;
    const user_id = req.user.id;
    const startDate = `${month}-01`;
    const endDate = lastDayOf(month);
    let currentBalance;
    let accountFilter;
    let params;

    if (account_id === "all") {
      const { rows } = await pool.query(
        `SELECT 
          COALESCE(SUM(balance),0) AS total
          FROM accounts
          WHERE user_id =$1
        `,
        [user_id],
      );
      currentBalance = Number(rows[0].total);
      accountFilter = `IN (SELECT account_id FROM accounts WHERE user_id=$1)`;
      params = [user_id, startDate];
    } else {
      const { rows } = await pool.query(
        `SELECT 
          balance
        FROM accounts
        WHERE user_id =$1 AND account_id=$2
          `,
        [user_id, account_id],
      );
      if (rows.length === 0) {
        return res.status(404).json({ message: "Account not found" });
      }
      currentBalance = Number(rows[0].balance);
      accountFilter = `=$1`;
      params = [account_id, startDate];
    }
    const { rows: transactions } = await pool.query(
      `SELECT amount,created_at
      FROM transactions
      WHERE account_id ${accountFilter}
        AND created_at>= ($2::date)::timestamp AT TIME ZONE 'Asia/Singapore'
        AND status<>'FAILED'
      `,
      params,
    );
    const netByDay = {};
    for (const t of transactions) {
      const day = sgDate(t.created_at);
      netByDay[day] = (netByDay[day] || 0) + Number(t.amount);
    }
    let balance = currentBalance;
    const todaySG = sgDate(new Date());
    const balanceOn = {};
    for (let d = todaySG; d >= startDate; d = addDays(d, -1)) {
      balanceOn[d] = balance;
      balance -= netByDay[d] || 0;
    }
    const chartData = [];
    for (let d = startDate; d <= endDate; d = addDays(d, 1)) {
      const future = d > todaySG;
      chartData.push({
        date: d,
        balance: future ? null : round2(balanceOn[d]),
        net: future ? null : round2(netByDay[d]) || 0,
      });
    }
    return res
      .status(200)
      .json({ message: "Chart data compiled successfully.", data: chartData });
  } catch (error) {
    console.error("Chart Error: ", error.message);
    return res
      .status(500)
      .json({ message: "Server error fetching chart data." });
  }
};
module.exports = { getChartData };
