// src/Navbar.js
import React from "react";
import { Link } from "react-router-dom";
import "./Navbar.css";

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="logo">🏡 Rental System</div>
      
      
      {/* Marquee added here */}
      <div className="marquee-container">
        <marquee behavior="scroll" direction="left" scrollamount="5">
          Welcome to Rental Management System! Check out new properties and offers.
        </marquee>
      </div>


      <ul className="nav-links">
        <li><Link to="/">Home</Link></li>
        <li><Link to="/login">Login</Link></li>
      </ul>

    </nav>
  );
};

export default Navbar;
