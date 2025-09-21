// src/Register.js
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Register.css";

const Register = () => {
  const navigate = useNavigate();
  const [role, setRole] = useState("tenant");

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // Tenant fields
  const [tenantAddress, setTenantAddress] = useState("");
  const [tenantPhone, setTenantPhone] = useState("");

  // Owner fields
  const [ownerProperty, setOwnerProperty] = useState("");
  const [ownerPhone, setOwnerPhone] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    // Prepare user object
    const user = { role, name, email, password };
    if (role === "tenant") {
      user.tenantAddress = tenantAddress;
      user.tenantPhone = tenantPhone;
    } else if (role === "owner") {
      user.ownerProperty = ownerProperty;
      user.ownerPhone = ownerPhone;
    }

    // Get existing users from localStorage
    const users = JSON.parse(localStorage.getItem("users") || "[]");

    // Check if email already exists
    const existingUser = users.find(u => u.email === email && u.role === role);
    if (existingUser) {
      alert("User with this email and role already exists!");
      return;
    }

    // Save new user
    users.push(user);
    localStorage.setItem("users", JSON.stringify(users));

    alert("Registered Successfully! Please login.");
    navigate("/login");
  };

  return (
    <div className="auth-container">
      <form className="auth-form" onSubmit={handleSubmit}>
        <h2>Register</h2>
        <input type="text" placeholder="Full Name" value={name} onChange={(e)=>setName(e.target.value)} required />
        <input type="email" placeholder="Email" value={email} onChange={(e)=>setEmail(e.target.value)} required />
        <input type="password" placeholder="Password" value={password} onChange={(e)=>setPassword(e.target.value)} required />
        <label>
          Role:
          <select value={role} onChange={(e)=>setRole(e.target.value)}>
            <option value="tenant">Tenant</option>
            <option value="owner">Owner</option>
          </select>
        </label>

        {role === "tenant" && (
          <>
            <input type="text" placeholder="Address" value={tenantAddress} onChange={(e)=>setTenantAddress(e.target.value)} required />
            <input type="text" placeholder="Phone Number" value={tenantPhone} onChange={(e)=>setTenantPhone(e.target.value)} required />
          </>
        )}

        {role === "owner" && (
          <>
            <input type="text" placeholder="Property Name / Type" value={ownerProperty} onChange={(e)=>setOwnerProperty(e.target.value)} required />
            <input type="text" placeholder="Phone Number" value={ownerPhone} onChange={(e)=>setOwnerPhone(e.target.value)} required />
          </>
        )}

        <button type="submit">Register</button>
      </form>
    </div>
  );
};

export default Register;
