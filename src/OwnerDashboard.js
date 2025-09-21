// src/OwnerDashboard.js
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import OwnerOverview from "./OwnerOverview";
import OwnerPropertyManagement from "./OwnerPropertyManagement";
import OwnerTenantManagement from "./OwnerTenantManagement";

import OwnerMaintenance from "./OwnerMaintenance";

import TenantDashboards from "./TenantDashboards.js";
import OwnerPropertydetails from "./OwnerPropertydetails";
import "./Dashboard.css";

const OwnerDashboard = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("overview");

  const handleLogout = () => {
    localStorage.removeItem("user"); // clear login info
    navigate("/login"); // redirect to login page
  };

  const renderContent = () => {
    switch (activeTab) {
      case "overview":
        return <OwnerOverview />;
      case "property":
        return <OwnerPropertyManagement />;
      case "Addproperty":
        return <OwnerPropertydetails />;
      case "tenant":
        return <OwnerTenantManagement />;
        case "tenantdetails":
        return <TenantDashboards />;
      
      case "maintenance":
        return <OwnerMaintenance />;
      
      default:
        return null;
    }
  };

  return (
    <div className="dashboard-container">
      <div className="sidebar">
        <h3>Owner Menu</h3>
        <ul>
          <li onClick={() => setActiveTab("overview")}>Dashboard Overview</li>
          <li onClick={() => setActiveTab("property")}>Property Management</li>
          <li onClick={() => setActiveTab("Addproperty")}>Property Listing</li>

          <li onClick={() => setActiveTab("tenant")}>Tenant Management</li>
          <li onClick={() => setActiveTab("tenantdetails")}>Tenant Listing</li>
          
          <li onClick={() => setActiveTab("maintenance")}>Maintenance Requests</li>
          
        </ul>
        <button className="logout-btn" onClick={handleLogout}>
          Logout
        </button>
      </div>

      <div className="content">
        {renderContent()}
      </div>
    </div>
  );
};

export default OwnerDashboard;
