import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import "./Login.css";

const Login = () => {
  const navigate = useNavigate();
  const [role, setRole] = useState("tenant");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    // Get users from localStorage
    const users = JSON.parse(localStorage.getItem("users") || "[]");

    // Check if user exists with matching email, password, role
    const user = users.find(u => u.email === email && u.password === password && u.role === role);

    if (!user) {
      setError("Invalid credentials! Please check your email, password, or role.");
      return;
    }

    // Successful login
    setError("");
    if (role === "tenant") {
      navigate("/tenant-dashboard");
    } else if (role === "owner") {
      navigate("/owner-dashboard");
    }
  };

  return (
    <div className="auth-container">
      <form className="auth-form" onSubmit={handleSubmit}>
        <h2>Login</h2>
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <label>
          Role:
          <select value={role} onChange={(e) => setRole(e.target.value)}>
            <option value="tenant">Tenant</option>
            <option value="owner">Owner</option>
          </select>
        </label>
        <button type="submit">Login</button>
        {error && <p style={{ color: "red", marginTop: "10px" }}>{error}</p>}
        <p className="bottom-msg">
          Don't have an account? <Link to="/register">Register</Link>
        </p>
      </form>
    </div>
  );
};

export default Login;
