import React, { useEffect, useState } from "react";
import { getAllPayments, deletePayment, getPaymentHistory, updatePayment } from "./api/PaymentApi";
import PaymentHistory from "./PaymentHistory";

const PaymentList = () => {
  const [payments, setPayments] = useState([]);
  const [history, setHistory] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [newStatus, setNewStatus] = useState("");

  // Fetch all payments
  const fetchPayments = async () => {
    const res = await getAllPayments();
    setPayments(res.data);
  };

  // Delete payment
  const handleDelete = async (id) => {
    await deletePayment(id);
    fetchPayments();
  };

  // Fetch payment history
  const handleHistory = async (id) => {
    const res = await getPaymentHistory(id);
    setHistory(res.data);
  };

  // Start editing payment status
  const handleEdit = (payment) => {
    setEditingId(payment.id);
    setNewStatus(payment.status);
  };

  // Update payment status
  const handleUpdate = async (id) => {
    const payment = payments.find((p) => p.id === id);
    if (!payment) return;

    await updatePayment(id, { ...payment, status: newStatus });
    setEditingId(null);
    setNewStatus("");
    fetchPayments(); // refresh list
  };

  useEffect(() => {
    fetchPayments();
  }, []);

  return (
    <div>
      <h2>Payments</h2>
      <ul>
        {payments.map((p) => (
          <li key={p.id}>
            <span>
              {p.payerName} - {p.amount} -{" "}
              {editingId === p.id ? (
                <>
                  <select
                    value={newStatus}
                    onChange={(e) => setNewStatus(e.target.value)}
                  >
                    <option value="PENDING">PENDING</option>
                    <option value="SUCCESS">SUCCESS</option>
                    <option value="FAILED">FAILED</option>
                  </select>
                  <button onClick={() => handleUpdate(p.id)}>Save</button>
                  <button onClick={() => setEditingId(null)}>Cancel</button>
                </>
              ) : (
                p.status
              )}
            </span>
            {editingId !== p.id && (
              <>
                <button onClick={() => handleEdit(p)}>Update</button>
                <button onClick={() => handleHistory(p.id)}>History</button>
                <button onClick={() => handleDelete(p.id)}>Delete</button>
              </>
            )}
          </li>
        ))}
      </ul>
      {history.length > 0 && <PaymentHistory history={history} />}
    </div>
  );
};

export default PaymentList;