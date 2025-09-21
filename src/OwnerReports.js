import React, { useEffect, useState } from "react";

const OwnerReports = () => {
  const [properties, setProperties] = useState([]);
  const [tenants, setTenants] = useState([]);

  useEffect(() => {
    setProperties(JSON.parse(localStorage.getItem("properties")) || []);
    setTenants(JSON.parse(localStorage.getItem("tenants")) || []);
  }, []);

  const rented = properties.filter(p=>p.status==="Rented").length;
  const available = properties.filter(p=>p.status==="Available").length;

  return (
    <div className="dashboard-section">
      <h2>Reports</h2>
      <p>Total Properties: {properties.length}</p>
      <p>Rented Properties: {rented}</p>
      <p>Available Properties: {available}</p>
      <p>Total Tenants: {tenants.length}</p>
    </div>
  );
};

export default OwnerReports;
