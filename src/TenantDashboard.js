import React, { useState } from "react";
import TenantDashboardOverview from "./TenantDashboardOverview";
import TenantSearchProperties from "./TenantSearchProperties";
import TenantApplyProperty from "./TenantApplyProperty";
import TenantMyRentals from "./TenantMyRentals";
import TenantPayments from "./TenantPayments";
import TenantMaintenance from "./TenantMaintenance";
import Appl from './Appl';
import "./Dashboard.css";

const TenantDashboard = ({ onSubmitApplication, applications }) => {
  const [activeTab, setActiveTab] = useState("overview");

  const handleLogout = () => {
    localStorage.removeItem("userType");
    localStorage.removeItem("isLoggedIn");
    window.location.href = "/login";
  };

  const renderContent = () => {
    switch (activeTab) {
      case "overview":
        return <TenantDashboardOverview />;
      case "search":
        return <TenantSearchProperties />;
      case "apply":
        return <TenantApplyProperty onSubmitApplication={onSubmitApplication} />;
      case "rentals":
        return <TenantMyRentals applications={applications} />;
      case "payment":
        return <Appl applications={applications} />;
      case "payments":
        return <TenantPayments applications={applications} />;
      case "maintenance":
        return <TenantMaintenance onSubmitMaintenance={onSubmitApplication} />;
      default:
        return null;
    }
  };

  return (
    <div className="dashboard-container">
      <div className="sidebar">
        <h3>Tenant Menu</h3>
        <ul>
          <li onClick={() => setActiveTab("overview")}>Dashboard Overview</li>
          <li onClick={() => setActiveTab("search")}>Search Properties</li>
          <li onClick={() => setActiveTab("apply")}>Apply for Property</li>
          <li onClick={() => setActiveTab("rentals")}>My Rentals</li>
          <li onClick={() => setActiveTab("payment")}>Payment Listing</li>
          <li onClick={() => setActiveTab("payments")}>Payments</li>
          <li onClick={() => setActiveTab("maintenance")}>Maintenance Requests</li>
        </ul>
        <button onClick={handleLogout} className="logout-btn">
          Logout
        </button>
      </div>

      <div className="content">{renderContent()}</div>
    </div>
  );
};

export default TenantDashboard;
