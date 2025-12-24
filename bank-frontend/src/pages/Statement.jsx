import { useEffect, useState } from "react";
import api from "../services/api";

function Statement() {
  const [transactions, setTransactions] = useState([]);

  useEffect(() => {
    api.get("/statement/1") 
      .then(res => setTransactions(res.data))
      .catch(err => console.error(err));
  }, []);

  return (
    <div>
      <h2>Account Statement</h2>

      <table border="1">
        <thead>
          <tr>
            <th>Type</th>
            <th>Amount</th>
            <th>Related Account</th>
            <th>Time</th>
          </tr>
        </thead>
        <tbody>
          {transactions.map(tx => (
            <tr key={tx.transaction_id}>
              <td>{tx.transaction_type}</td>
              <td>₹{tx.amount}</td>
              <td>{tx.related_account_id || "-"}</td>
              <td>{tx.transaction_time}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Statement;
