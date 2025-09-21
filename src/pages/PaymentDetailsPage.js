import React from "react";
import PaymentForm from "../PaymentForm";
import "../Appl.css";

const PaymentDetailsPage = () => {
  return (
    <div className="form-container">
      <PaymentForm onSuccess={() => window.location.reload()} />
    </div>
  );
};

export default PaymentDetailsPage;