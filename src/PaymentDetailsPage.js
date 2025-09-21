import React from "react";
import PaymentForm from "../components/PaymentForm";
import "../App.css";

const PaymentDetailsPage = () => {
  return (
    <div className="form-container">
      <PaymentForm onSuccess={() => window.location.reload()} />
    </div>
    
  );
};

export default PaymentDetailsPage;