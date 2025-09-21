import React, { useState, useEffect } from "react";
import { FaHome, FaUserFriends, FaDollarSign, FaTools } from "react-icons/fa";
import axios from "axios";
import "./Dashboard.css";

const OwnerOverview = () => {
  const [tenants, setTenants] = useState([]);
  const [properties] = useState(8);
  const [paymentsPending] = useState(3);
  const [maintenanceRequests] = useState(5);

  useEffect(() => {
    axios.get("http://localhost:8083/api/tenants")
      .then(response => setTenants(response.data))
      .catch(error => console.error("Failed to fetch tenants", error));
  }, []);

  // Example handler to add new tenant, to link with tenant form component
  const handleAddTenant = (newTenant) => {
    setTenants(prev => [...prev, newTenant]);
  };

  const overviewData = [
    {
      title: "Total Tenants",
      value: tenants.length,
      icon: <FaUserFriends />,
      gradient: "linear-gradient(135deg, #6a11cb 0%, #2575fc 100%)",
    },
    {
      title: "Properties",
      value: properties,
      icon: <FaHome />,
      gradient: "linear-gradient(135deg, #43cea2 0%, #185a9d 100%)"
    },
    {
      title: "Payments Pending",
      value: paymentsPending,
      icon: <FaDollarSign />,
      gradient: "linear-gradient(135deg, #ff512f 0%, #dd2476 100%)"
    },
    {
      title: "Maintenance Requests",
      value: maintenanceRequests,
      icon: <FaTools />,
      gradient: "linear-gradient(135deg, #f7971e 0%, #ffd200 100%)"
    },
  ];

  return (
    <div className="overview-container">
      <h2 className="overview-title">Welcome Back, Owner!</h2>
      <p className="overview-subtitle">Here's a quick glance at your account.</p>

      <div className="overview-cards">
        {overviewData.map((item, index) => (
          <div
            className="overview-card gradient-card"
            key={index}
            style={{ background: item.gradient }}
          >
            <div className="card-icon">{item.icon}</div>
            <div className="card-content">
              <h3>{item.value}</h3>
              <p>{item.title}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="recent-activity">
        <h3>Recent Activity</h3>
        <ul>
          <li>Tenant John Doe submitted a maintenance request.</li>
          <li>Property "Sunshine Villa" rent collected successfully.</li>
          <li>Tenant Jane Smith applied for a new property.</li>
        </ul>
      </div>
    </div>
  );
};

export default OwnerOverview;
