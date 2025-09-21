import React from "react";
import "./PaymentHistory.css";
const PaymentHistory = ({ history }) => {
  return (
    <div>
      <h3>Payment History</h3>
      <ul>
        {history.map((h) => (
          <li key={h.id}>
            {h.action} - {h.amount} - {h.status} - {new Date(h.actionDate).toLocaleString()}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default PaymentHistory;