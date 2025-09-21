import React, { useState, useEffect } from "react";
import axios from "axios";
import { FaUserFriends } from "react-icons/fa";

import './TenantDash.css';

function TenantDashboards() {
  const [tenants, setTenants] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:8083/api/tenants")
      .then((response) => setTenants(response.data))
      .catch((error) => console.error("Error fetching tenants:", error));
  }, []);
  // Dynamically derive total tenant count
  const totalTenants = tenants.length;

  // Dashboard card object dynamically updated
  const totalTenantsCard = {
    title: "Total Tenants",
    value: totalTenants,
    icon: <FaUserFriends />,
    gradient: "linear-gradient(135deg, #6a11cb 0%, #2575fc 100%)"
  };

  return (
    <div>
      <h2>Tenants List</h2>
      <ul className="cards-list">
        {tenants.map((tenant) => (
          <li key={tenant.id}>
            <h3>{tenant.name}</h3>
            <p><strong>Email:</strong> {tenant.email}</p>
            <p><strong>Phone:</strong> {tenant.phone}</p>
            <p><strong>Rental Period:</strong> {tenant.startTime} to {tenant.endTime}</p>
            <p><strong>Rent Amount:</strong> ${tenant.rentAmount}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default TenantDashboards;
