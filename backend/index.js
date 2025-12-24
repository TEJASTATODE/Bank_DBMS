
const express = require("express");
const mysql = require("mysql2");

const app = express();
app.use(express.json()); 

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "Tejas@2005",
  database: "bank_management_system",
});

db.connect((err) => {
  if (err) {
    console.error("❌ DB connection failed:", err.message);
  } else {
    console.log("✅ Connected to MySQL database");
  }
});


app.get("/dashboard/:customerId", (req, res) => {
  const customerId = req.params.customerId;

  db.query(
    "SELECT * FROM customer_account_summary WHERE customer_id = ?",
    [customerId],
    (err, result) => {
      if (err) return res.status(500).json(err);
      res.json(result);
    }
  );
});


app.get("/statement/:accountId", (req, res) => {
  const accountId = req.params.accountId;

  db.query(
    `SELECT * FROM account_statement
     WHERE account_id = ?
     ORDER BY transaction_time DESC`,
    [accountId],
    (err, result) => {
      if (err) return res.status(500).json(err);
      res.json(result);
    }
  );
});


app.post("/deposit", (req, res) => {
  const { accountId, amount } = req.body;

  db.query(
    "CALL deposit_money(?, ?)",
    [accountId, amount],
    (err) => {
      if (err) return res.status(400).json(err);
      res.json({ message: "Deposit successful" });
    }
  );
});


app.post("/withdraw", (req, res) => {
  const { accountId, amount } = req.body;

  db.query(
    "CALL withdraw_money(?, ?)",
    [accountId, amount],
    (err) => {
      if (err) return res.status(400).json(err);
      res.json({ message: "Withdrawal successful" });
    }
  );
});

app.post("/transfer", (req, res) => {
  const { fromAccount, toAccount, amount } = req.body;

  db.query(
    "CALL transfer_money(?, ?, ?)",
    [fromAccount, toAccount, amount],
    (err) => {
      if (err) return res.status(400).json(err);
      res.json({ message: "Transfer successful" });
    }
  );
});


app.listen(5000, () => {
  console.log("🚀 Bank backend running on http://localhost:5000");
});
