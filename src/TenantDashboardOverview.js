import React, { useEffect, useState } from "react";
import "./TenantDashboardOverview.css";

const TenantDashboardOverview = () => {
  const [applications, setApplications] = useState([]);
  const [rentals, setRentals] = useState([]);
  const [maintenance, setMaintenance] = useState([]);
  const [payments, setPayments] = useState([]);

  useEffect(() => {
    const apps = JSON.parse(localStorage.getItem("applications")) || [];
    const rents = JSON.parse(localStorage.getItem("myRentals")) || [];
    const maint = JSON.parse(localStorage.getItem("maintenanceRequests")) || [];
    const pays = JSON.parse(localStorage.getItem("payments")) || [];
    setApplications(apps);
    setRentals(rents);
    setMaintenance(maint);
    setPayments(pays.filter(p => !p.paid)); // pending payments
  }, []);

  return (
    <div className="dashboard-section overview">
      <h2>👋 Welcome, Tenant!</h2>
      <p>Here is a quick summary of your account:</p>

      <div className="cards-container">
        <div className="card">
          <h3>Total Properties Applied</h3>
          <p>{applications.length}</p>
        </div>
        <div className="card">
          <h3>Current Rentals</h3>
          <p>{rentals.length}</p>
        </div>
        <div className="card">
          <h3>Pending Payments</h3>
          <p>{payments.length}</p>
        </div>
        <div className="card">
          <h3>Maintenance Requests</h3>
          <p>{maintenance.length}</p>
        </div>
      </div>

      <div className="recent-activity">
        <h3>📋 Recent Activity</h3>
        {applications.length === 0 ? (
          <p>No recent applications.</p>
        ) : (
          <ul>
            {applications.slice(-5).reverse().map((app, idx) => (
              <li key={idx}>
                Applied for <strong>{app.propertyName}</strong> on {app.date}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};

export default TenantDashboardOverview;
