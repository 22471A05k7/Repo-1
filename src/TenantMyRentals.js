import React, { useState, useEffect } from "react";
import "./Dashboard.css";

const TenantMyRentals = () => {
  const [rentals, setRentals] = useState([]);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("rentals")) || [];
    setRentals(saved);
  }, []);

  return (
    <div className="dashboard-section">
      <h2>My Rentals</h2>
      {rentals.length === 0 ? (
        <p>No rentals yet. Apply for a property first.</p>
      ) : (
        rentals.map((r, idx) => (
          <div key={idx} className="property-card">
            {r.photos && <img src={r.photos} alt={r.propertyName} />}
            <h3>{r.propertyName}</h3>
            <p><b>Type:</b> {r.type}</p>
            <p><b>Location:</b> {r.address}</p>
            <p><b>Rent:</b> ₹{r.rentAmount}</p>
            <p><b>Status:</b> {r.status}</p>
          </div>
        ))
      )}
    </div>
  );
};

export default TenantMyRentals;
