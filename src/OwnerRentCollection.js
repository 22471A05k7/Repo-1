import React, { useState, useEffect } from "react";

const OwnerRentCollection = () => {
  const [tenants, setTenants] = useState([]);

  useEffect(() => {
    setTenants(JSON.parse(localStorage.getItem("tenants")) || []);
  }, []);

  const togglePayment = (idx) => {
    const updated = [...tenants];
    updated[idx].paymentStatus = updated[idx].paymentStatus === "Paid" ? "Unpaid" : "Paid";
    setTenants(updated);
    localStorage.setItem("tenants", JSON.stringify(updated));
  };

  return (
    <div className="dashboard-section">
      <h2>Rent Collection</h2>
      {tenants.length === 0 ? <p>No tenants yet.</p> : (
        <div className="table">
          {tenants.map((t, idx)=>(
            <div key={idx} className="table-row">
              {t.tenantName} | {t.rentAmount} | {t.paymentStatus} 
              <button onClick={()=>togglePayment(idx)}>Toggle Payment</button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default OwnerRentCollection;
