import React, { useState, useEffect } from "react";
import { FaWrench, FaBolt, FaTint, FaWifi, FaHome } from "react-icons/fa";
import "./Dashboard.css";

const TenantMaintenance = () => {
  const [form, setForm] = useState({
    issueType: "",
    description: "",
    urgency: "Normal"
  });
  const [requests, setRequests] = useState([]);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("maintenanceRequests")) || [];
    setRequests(saved);
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    const newRequest = {
      ...form,
      date: new Date().toLocaleString(),
      status: "Pending"
    };

    const updatedRequests = [...requests, newRequest];
    setRequests(updatedRequests);
    localStorage.setItem("maintenanceRequests", JSON.stringify(updatedRequests));

    setForm({ issueType: "", description: "", urgency: "Normal" });
  };

  return (
    <div className="dashboard-section">
      <h2>🛠 Maintenance Requests</h2>
      <p className="subtitle">Report issues in your property and track their status.</p>

      {/* Form */}
      <form className="maintenance-form" onSubmit={handleSubmit}>
        <label>Issue Type</label>
        <select
          value={form.issueType}
          onChange={(e) => setForm({ ...form, issueType: e.target.value })}
          required
        >
          <option value="">-- Select Issue --</option>
          <option value="Plumbing">🚰 Plumbing</option>
          <option value="Electricity">⚡ Electricity</option>
          <option value="Internet">📡 Internet</option>
          <option value="Cleaning">🧹 Cleaning</option>
          <option value="General">🏠 General</option>
        </select>

        <label>Description</label>
        <input
          placeholder="Describe the issue..."
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
          rows="1"
          required
        ></input>

        <label>Urgency</label>
        <select
          value={form.urgency}
          onChange={(e) => setForm({ ...form, urgency: e.target.value })}
        >
          <option>Normal</option>
          <option>High</option>
          <option>Urgent</option>
        </select>

        <button type="submit">Submit Request</button>
      </form>

      {/* Requests List */}
      <div className="requests-list">
        <h3>📋 Your Requests</h3>
        {requests.length === 0 ? (
          <p>No maintenance requests submitted yet.</p>
        ) : (
          requests.map((req, idx) => (
            <div key={idx} className="request-card">
              <div className="icon">
                {req.issueType === "Plumbing" && <FaTint />}
                {req.issueType === "Electricity" && <FaBolt />}
                {req.issueType === "Internet" && <FaWifi />}
                {req.issueType === "Cleaning" && <FaWrench />}
                {req.issueType === "General" && <FaHome />}
              </div>
              <div className="details">
                <h4>{req.issueType}</h4>
                <p>{req.description}</p>
                <p><strong>Urgency:</strong> {req.urgency}</p>
                <p><strong>Date:</strong> {req.date}</p>
                <p className={`status ${req.status.toLowerCase()}`}>
                  Status: {req.status}
                </p>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default TenantMaintenance;
