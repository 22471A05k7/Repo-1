import React from "react";
import { Routes, Route, NavLink } from "react-router-dom";
import PaymentDetailsPage from "./pages/PaymentDetailsPage";
import PaymentHistoryPage from "./pages/PaymentHistoryPage";
import "./Appl.css";

function Appl() {
  return (
    <div className="app-container">
      {/* Whole card (tabs + form) */}
      <div className="form-box">

        {/* Tabs inside the card */}
        <nav className="nav-bar">
          <NavLink
            to="/"
            className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}
            end
          >
            Payment Details
          </NavLink>
          <NavLink
            to="/history"
            className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}
          >
            Payment History
          </NavLink>
        </nav>

        {/* Form content */}
        <div className="form-wrapper">
          <Routes>
            <Route path="/" element={<PaymentDetailsPage />} />
            <Route path="/history" element={<PaymentHistoryPage />} />
          </Routes>
        </div>

      </div>
    </div>
  );
}

export default Appl;
