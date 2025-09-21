import React from "react";
import PaymentList from "../PaymentList";

import "../Appl.css";

const PaymentHistoryPage = () => {
  return (
    <div className="Appl">
      <div className="form-container">
        <h2>Payment History</h2>
        {/* Show all payments with history buttons */}
        <PaymentList showHistoryOnly={true} />
      </div>
    </div>
  );
};

export default PaymentHistoryPage;