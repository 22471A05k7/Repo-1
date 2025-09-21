import React, { useState } from "react";
import "./TenantPayments.css";

const TenantPayments = () => {
  const [amount, setAmount] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("qr");
  const [isPaid, setIsPaid] = useState(false);
  const [transaction, setTransaction] = useState(null);

  const handlePayment = () => {
    if (!amount || isNaN(amount) || Number(amount) <= 0) {
      alert("Enter a valid amount!");
      return;
    }

    // Ask for confirmation before success
    const confirmPay = window.confirm(
      `Do you want to pay ₹${amount} using ${paymentMethod.toUpperCase()}?`
    );

    if (!confirmPay) {
      alert("Payment cancelled ❌");
      return;
    }

    const txn = {
      id: "TXN" + Math.floor(Math.random() * 1000000),
      amount,
      method: paymentMethod,
      date: new Date().toLocaleString(),
    };

    setTransaction(txn);
    setIsPaid(true);
  };

  const handleDownloadReceipt = () => {
    const element = document.createElement("a");
    const file = new Blob(
      [
        `Payment Receipt\n\nTransaction ID: ${transaction.id}\nAmount: ₹${transaction.amount}\nPayment Method: ${transaction.method}\nDate: ${transaction.date}`
      ],
      { type: "text/plain" }
    );
    element.href = URL.createObjectURL(file);
    element.download = `Payment_Receipt_${transaction.id}.txt`;
    document.body.appendChild(element);
    element.click();
  };

  return (
    <div className="payment-container">
      <h2>Payments</h2>
      {!isPaid ? (
        <div className="payment-form">
          <input
            type="number"
            placeholder="Enter Amount"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
          />
          <select
            value={paymentMethod}
            onChange={(e) => setPaymentMethod(e.target.value)}
          >
            <option value="qr">UPI QR Code</option>
            <option value="upi">UPI ID</option>
            <option value="card">Credit/Debit Card</option>
          </select>

          {paymentMethod === "qr" && (
            <div className="qr-code">
              {/* Example QR (replace with your PhonePe QR) */}
              <img
                src="my-qr.jpg"
                alt="PhonePe QR"
                className="phonepe-qr"
              />
              <p>Scan this QR with PhonePe to pay ₹{amount}</p>
            </div>
          )}

          {paymentMethod === "upi" && (
            <div className="upi-payment">
              <input type="text" placeholder="Enter UPI ID" />
            </div>
          )}

          {paymentMethod === "card" && (
            <div className="card-payment">
              <input type="text" placeholder="Card Number" />
              <input type="text" placeholder="Expiry MM/YY" />
              <input type="text" placeholder="CVV" />
              <input type="text" placeholder="Cardholder Name" />
            </div>
          )}

          <button onClick={handlePayment}>Pay ₹{amount}</button>
        </div>
      ) : (
        <div className="receipt">
          <h3>Payment Successful ✅</h3>
          <p>
            <strong>Transaction ID:</strong> {transaction.id}
          </p>
          <p>
            <strong>Amount Paid:</strong> ₹{transaction.amount}
          </p>
          <p>
            <strong>Payment Method:</strong> {transaction.method}
          </p>
          <p>
            <strong>Date:</strong> {transaction.date}
          </p>
          <button onClick={handleDownloadReceipt}>Download Receipt</button>
          <button
            onClick={() => {
              setIsPaid(false);
              setAmount("");
            }}
          >
            Make Another Payment
          </button>
        </div>
      )}
    </div>
  );
};

export default TenantPayments;
