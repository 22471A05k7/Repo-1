import React, { useState } from "react";
import { createPayment, updatePayment } from "./api/PaymentApi";
import "./PaymentForm.css";

const PaymentForm = ({ selectedPayment, onSuccess }) => {
  const [payment, setPayment] = useState(
    selectedPayment || { payerName: "", method: "UPI", amount: "", status: "PENDING" }
  );

  const handleChange = (e) => {
    setPayment({ ...payment, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (payment.id) {
        await updatePayment(payment.id, payment);
      } else {
        await createPayment(payment);
      }
      onSuccess();
      setPayment({ payerName: "", method: "UPI", amount: "", status: "PENDING" });
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        name="payerName"
        value={payment.payerName}
        onChange={handleChange}
        placeholder="Payer Name"
        required
      />

      {/* Dropdown with real-life payment methods */}
      <select
        name="method"
        value={payment.method}
        onChange={handleChange}
        required
      >
        <option value="UPI">UPI</option>
        <option value="Credit Card">Credit Card</option>
        <option value="Debit Card">Debit Card</option>
        <option value="Net Banking">Net Banking</option>
        <option value="Wallet">Wallet (Paytm, PhonePe, etc.)</option>
        <option value="Cash">Cash</option>
        <option value="Cheque">Cheque</option>
      </select>

      <input
        name="amount"
        type="number"
        value={payment.amount}
        onChange={handleChange}
        placeholder="Amount"
        required
      />

      <select
        name="status"
        value={payment.status}
        onChange={handleChange}
      >
        <option value="PENDING">PENDING</option>
        <option value="SUCCESS">SUCCESS</option>
        <option value="FAILED">FAILED</option>
      </select>

      <button type="submit">
        {payment.id ? "Update" : "Add"} Payment
      </button>
    </form>
  );
};

export default PaymentForm;