const pool = require("../db/db");
const crypto = require("crypto");
//Open new account with valid token
const createAccount = async (req, res) => {
  try {
    const ALLOWED_TYPES = ["checking", "saving"];

    const { account_type } = req.valid.body;
    if (!account_type) {
      return res.status(400).json({ message: "Account type is required" });
    } else if (!ALLOWED_TYPES.includes(account_type)) {
      return res.status(400).json({ message: "Invalid account type." });
    }
    const user_id = req.user.id;

    const existingAccount = await pool.query(
      `SELECT 1 FROM accounts WHERE user_id =$1 AND account_type=$2 LIMIT 1`,
      [user_id, account_type],
    );
    if (existingAccount.rows.length > 0) {
      return res.status(409).json({
        message: `You already have an active ${account_type} account`,
      });
    }
    let newAccount;
    for (let attempt = 1; attempt <= 5; attempt++) {
      try {
        newAccount = await pool.query(
          `
          INSERT INTO accounts (user_id,account_number,account_type,balance)
          VALUES($1,$2,$3,0.0)
          RETURNING account_id,user_id,account_number,account_type,balance,created_at`,
          [user_id, generateAccountNumber(), account_type],
        );
        break;
      } catch (err) {
        if (
          err.code === "23505" &&
          err.constraint === "account_user_type_unique"
        ) {
          return res
            .status(409)
            .json({ message: `You already have a ${account_type} account` });
        }
        const numberTaken =
          err.code === "23505" && err.constraint === "account_number_unique";
        if (!numberTaken || attempt === 5) throw err;
      }
    }
    return res.status(200).json({
      message: "New account is created",
      account: newAccount.rows[0],
    });
  } catch (error) {
    console.error("Create account error: ", error.message);
    return res
      .status(500)
      .json({ message: "Could not create the account. Please try again." });
  }
};

const generateAccountNumber = () => {
  let num = "";
  for (let i = 0; i < 10; i++) num += crypto.randomInt(0, 10);
  return num;
};

//Get Account Owner
const getAccountOwner = async (req, res) => {
  try {
    const { account_number } = req.valid.params;
    const userCheck = await pool.query(
      `SELECT u.username
            FROM accounts a 
            JOIN users u ON a.user_id = u.user_id
            WHERE a.account_number = $1 AND a.account_type<>'escrow' AND a.status='ACTIVE'`,
      [account_number],
    );
    if (userCheck.rows.length === 0) {
      return res.status(404).json({ message: "Account not found" });
    }
    const name = userCheck.rows[0].username;
    const maskedName =
      name.length <= 2
        ? `${name[0]}***`
        : `${name[0]}***${name[name.length - 1]}`;
    return res.status(200).json({
      message: "Account found",
      maskedName,
    });
  } catch (error) {
    console.error("Lookup Error:", error.message);
    return res
      .status(500)
      .json({ message: "Server error during account lookup" });
  }
};

// get account data based on the account_id
const getAccountDetails = async (req, res) => {
  try {
    const { account_id } = req.valid.params;
    const user_id = req.user.id;
    const query = `
    SELECT 
    a.account_type,a.account_id,a.balance,a.txn_limit_per_transfer,a.daily_transfer_limit,a.monthly_transfer_limit,a.account_number,a.status,a.currency,a.created_at,
    COALESCE(
    (SELECT SUM(ABS(amount))
    FROM transactions
    WHERE account_id = $1
      AND status IN ('COMPLETED','PENDING')
      AND direction = 'OUT' AND transaction_type IN ('PEER_TRANSFER','EXTERNAL_WITHDRAWAL','DEAL_HOLD')
      AND created_at >= DATE_TRUNC('day', NOW() AT TIME ZONE 'Asia/Singapore') AT TIME ZONE 'Asia/Singapore'
     ),0
     )AS spent_today,
    COALESCE(
      (SELECT SUM(ABS(amount))
        FROM transactions
        WHERE account_id = $1
        AND status IN ('COMPLETED','PENDING')
        AND direction = 'OUT' AND transaction_type IN ('PEER_TRANSFER','EXTERNAL_WITHDRAWAL','DEAL_HOLD')
        AND created_at >= DATE_TRUNC('month', NOW() AT TIME ZONE 'Asia/Singapore') AT TIME ZONE 'Asia/Singapore'
      ),0
      )AS spent_this_month,
    COALESCE(
        (SELECT SUM(ABS(amount))
        FROM transactions
        WHERE account_id = $1
        AND status IN ('COMPLETED','PENDING')
        AND amount <0 
        AND created_at >= DATE_TRUNC('month', NOW() AT TIME ZONE 'Asia/Singapore') AT TIME ZONE 'Asia/Singapore'  
        ),0    
    )AS out_this_month,
    COALESCE(
        (SELECT SUM(ABS(amount))
        FROM transactions
        WHERE account_id = $1
        AND status ='COMPLETED'
        AND amount >0 
        AND created_at >= DATE_TRUNC('month', NOW() AT TIME ZONE 'Asia/Singapore') AT TIME ZONE 'Asia/Singapore'  
        ),0    
    )AS in_this_month
    FROM accounts a
    WHERE a.account_id =$1 AND a.user_id =$2      
     `;
    const { rows } = await pool.query(query, [account_id, user_id]);
    if (rows.length === 0) {
      return res.status(404).json({ message: "Account not found" });
    }

    return res.status(200).json({
      message: "Account details retrieved successfully.",
      data: rows[0],
    });
  } catch (err) {
    console.error("Error fetching account details.", err.message);
    return res
      .status(500)
      .json({ message: "Server error fetching account details." });
  }
};

// Get Transaction history for a specific month)
const getTransactionHistory = async (req, res) => {
  try {
    const user_id = req.user.id;
    const { account_id } = req.valid.params;
    const { month, page, filter } = req.valid.query;
    const limit = 10;
    const offset = (page - 1) * limit;
    let queryStr = `
    SELECT
      t.transaction_id,
      COALESCE(u.username, t.counterparty) AS counterparty,
      t.amount,
      t.description,
      t.status,
      t.transaction_type,
      t.created_at
    FROM transactions t
    JOIN accounts a ON t.account_id = a.account_id
    LEFT JOIN accounts ca ON t.counterparty = ca.account_id::varchar
    LEFT JOIN users u ON ca.user_id =u.user_id`;
    let queryParams = [];
    let paramCount = 1;
    if (account_id === "all") {
      queryStr += ` WHERE a.user_id= $${paramCount++} AND TO_CHAR(t.created_at AT TIME ZONE 'Asia/Singapore', 'YYYY-MM') = $${paramCount++}`;
      queryParams.push(user_id, month);
    } else {
      const accCheck = await pool.query(
        `SELECT account_id FROM accounts WHERE user_id = $1 and account_id = $2`,
        [user_id, account_id],
      );
      if (accCheck.rows.length === 0) {
        return res
          .status(404)
          .json({ message: "Account not found or access denied" });
      }
      queryStr += ` WHERE t.account_id= $${paramCount++} AND a.user_id = $${paramCount++} AND TO_CHAR(t.created_at AT TIME ZONE 'Asia/Singapore', 'YYYY-MM') = $${paramCount++}`;
      queryParams.push(account_id, user_id, month);
    }
    if (filter == "money_in") {
      queryStr += ` AND t.amount > 0 `;
    } else if (filter == "money_out") {
      queryStr += ` AND t.amount<0`;
    }
    queryStr += ` ORDER BY t.created_at DESC,t.transaction_id DESC LIMIT $${paramCount++} OFFSET $${paramCount++}`;
    queryParams.push(limit + 1, offset);

    const result = await pool.query(queryStr, queryParams);
    const hasMore = result.rows.length > limit;
    const rows = result.rows.slice(0, limit);
    const mask = (name) =>
      !name
        ? name
        : name.length <= 2
          ? `${name[0]}***`
          : `${name[0]}***${name[name.length - 1]}`;
    return res.status(200).json({
      message: "History fetched successfully!",
      transactions: rows.map((t) => ({
        ...t,
        counterparty: mask(t.counterparty),
      })),
      nextPage: hasMore ? page + 1 : null,
    });
  } catch (error) {
    console.error("History error", error.message);
    return res.status(500).json({ message: "Server error fetching history" });
  }
};

const updateAccountDetails = async (req, res) => {
  const { account_id } = req.valid.params;
  const user_id = req.user.id;

  const {
    txn_limit_per_transfer: perTxnCents,
    daily_transfer_limit: dailyCents,
    monthly_transfer_limit: monthlyCents,
  } = req.valid.body;

  const perTxn = (perTxnCents / 100).toFixed(2);
  const daily = (dailyCents / 100).toFixed(2);
  const monthly = (monthlyCents / 100).toFixed(2);

  try {
    const updateAccounts = await pool.query(
      `UPDATE accounts
        SET 
      txn_limit_per_transfer =$1,
      daily_transfer_limit = $2,
      monthly_transfer_limit = $3,
      updated_at = NOW()
    WHERE account_id = $4 AND user_id = $5
    RETURNING account_id, txn_limit_per_transfer,daily_transfer_limit, monthly_transfer_limit
    `,
      [perTxn, daily, monthly, account_id, user_id],
    );
    if (updateAccounts.rows.length === 0) {
      return res.status(404).json({ message: "Account not found." });
    }
    res.status(200).json({
      message: "Transfer limits updated successfully.",
      data: updateAccounts.rows[0],
    });
  } catch (error) {
    console.error("Update limits error: ", error.message);
    return res
      .status(500)
      .json({ message: "Could not update transfer limits" });
  }
};
const getAccounts = async (req, res) => {
  try {
    const { rows } = await pool.query(
      `SELECT account_id,account_number,account_type,balance,status,created_at,txn_limit_per_transfer, daily_transfer_limit, monthly_transfer_limit
      FROM accounts
      WHERE user_id =$1 and account_type<>'escrow'
      ORDER BY created_at ASC
      `,
      [req.user.id],
    );
    return res.status(200).json({ accounts: rows });
  } catch (err) {
    console.error("Fetch accounts error:", err.message);
    return res.status(500).json({ message: "Server error fetching accounts." });
  }
};

module.exports = {
  createAccount,
  getAccountOwner,
  getTransactionHistory,
  getAccountDetails,
  updateAccountDetails,
  getAccounts,
};
