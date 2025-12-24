import { useEffect, useState } from "react";
import api from "../services/api";

function Dashboard() {
  const [accounts, setAccounts] = useState([]);
  const [amount, setAmount] = useState("");

  const loadDashboard = () => {
    api.get("/dashboard/1")
      .then(res => setAccounts(res.data))
      .catch(err => console.error(err));
  };

  useEffect(() => {
    loadDashboard();
  }, []);

  const deposit = (accountId) => {
    api.post("/deposit", { accountId, amount })
      .then(() => {
        alert("Deposit successful");
        setAmount("");
        loadDashboard();
      })
      .catch(err => alert(err.response?.data?.error || "Error"));
  };

  const withdraw = (accountId) => {
    api.post("/withdraw", { accountId, amount })
      .then(() => {
        alert("Withdrawal successful");
        setAmount("");
        loadDashboard();
      })
      .catch(err => alert(err.response?.data?.error || "Error"));
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>🏦 Customer Dashboard</h2>

      <input
        type="number"
        placeholder="Enter amount"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
        style={{ padding: "8px", marginBottom: "20px" }}
      />

      {accounts.map(acc => (
        <div key={acc.account_id} className="card">
          <p><b>Name:</b> {acc.full_name}</p>
          <p><b>Account ID:</b> {acc.account_id}</p>
          <p><b>Type:</b> {acc.account_type}</p>
          <p><b>Balance:</b> ₹{acc.balance}</p>
          <p><b>Status:</b> {acc.status}</p>

          <button onClick={() => deposit(acc.account_id)}>Deposit</button>
          <button onClick={() => withdraw(acc.account_id)}>Withdraw</button>
        </div>
      ))}
    </div>
  );
}

export default Dashboard;
