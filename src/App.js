import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./Navbar";
import Home from "./Home";
import Login from "./Login";
import Register from "./Register";
import OwnerDashboard from "./OwnerDashboard";
import TenantDashboard from "./TenantDashboard";
import "./App.css";

const App = () => {
  const [applications, setApplications] = useState([]);

  // Load saved applications from localStorage on mount
  useEffect(() => {
    const savedApps = JSON.parse(localStorage.getItem("applications")) || [];
    setApplications(savedApps);
  }, []);

  // Add new application handler
  const handleApplicationSubmit = (application) => {
    setApplications((prevApps) => {
      const updatedApps = [...prevApps, application];
      localStorage.setItem("applications", JSON.stringify(updatedApps));
      return updatedApps;
    });
  };

  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/owner-dashboard" element={<OwnerDashboard />} />
        <Route
          path="/tenant-dashboard"
          element={
            <TenantDashboard
              onSubmitApplication={handleApplicationSubmit}
              applications={applications}
            />
          }
        />
      </Routes>
    </Router>
  );
};

export default App;
