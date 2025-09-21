// src/TenantApplyProperty.js
import React, { useState } from "react";
import "./TenantApplyProperty.css";

const TenantApplyProperty = ({ onSubmitApplication }) => {
  const [selectedProperty, setSelectedProperty] = useState(null);
  const [form, setForm] = useState({
    landlord: "",
    startDate: "",
    endDate: "",
    notes: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const properties = [
    { id: 1, name: "House", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQtA0EjRAKRHL3et2BsyVPtp1ZziAzcqvmpZg&s" },
    { id: 2, name: "Apartment", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQCB8Az1XVsOtLJ2S6vE9_NEB3QFSyV6PdJyg&s" },
    { id: 3, name: "Villa", img: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c" },
    { id: 4, name: "Land/Plot", img: "https://images.unsplash.com/photo-1506744038136-46273834b3fb" },
    { id: 5, name: "Commercial", img: "https://images.unsplash.com/photo-1570129477492-45c003edd2be" },
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    const application = {
      ...form,
      property: selectedProperty.name,
      status: "Pending",
      id: new Date().getTime(),
    };
    onSubmitApplication(application); // send to App.js
    setSubmitted(true);
  };

  return (
    <div className="tenant-apply-container">
      <h2>Apply for Property</h2>

      {!selectedProperty && (
        <div className="property-cards-container">
          {properties.map((prop) => (
            <div
              key={prop.id}
              className={`property-card ${selectedProperty?.id === prop.id ? "active" : ""}`}
              onClick={() => { setSelectedProperty(prop); setSubmitted(false); }}
            >
              <img src={prop.img + "?w=300&h=200&fit=crop"} alt={prop.name} />
              <h4>{prop.name}</h4>
            </div>
          ))}
        </div>
      )}

      {selectedProperty && !submitted && (
        <form onSubmit={handleSubmit} className="apply-form">
          <h3>Apply for {selectedProperty.name}</h3>
          <input
            type="text"
            placeholder="Tenant Name"
            value={form.landlord}
            onChange={(e) => setForm({ ...form, landlord: e.target.value })}
            required
          />
          <input
            type="date"
            value={form.startDate}
            onChange={(e) => setForm({ ...form, startDate: e.target.value })}
            required
          />
          <input
            type="date"
            value={form.endDate}
            onChange={(e) => setForm({ ...form, endDate: e.target.value })}
            required
          />
          <textarea
            placeholder="Additional Notes (optional)"
            value={form.notes}
            onChange={(e) => setForm({ ...form, notes: e.target.value })}
            rows="4"
          ></textarea>
          <button type="submit">Submit Application</button>
        </form>
      )}

      {submitted && <p className="success-message">✅ Application submitted!</p>}
    </div>
  );
};

export default TenantApplyProperty;
