import React from "react";
import { useNavigate } from "react-router-dom";
import "./Home.css";

const Home = () => {
  const navigate = useNavigate();

  return (
    <div className="home-container">
      {/* Left Side Image */}
      <div className="home-image">
        <img
          src="https://img.freepik.com/free-vector/real-estate-agent-offering-house-young-family-couple-wife-husband-choosing-new-suburb-home-living_575670-754.jpg?semt=ais_hybrid&w=740&q=80"
          alt="Rental Home"
        />
      </div>

      {/* Right Side Content */}
      <div className="home-content">
        <h1>Welcome 🏠</h1>
        <h4>“Find your dream property, one click at a time 💻.”</h4>
        <h4>“Explore, apply, and move in 🏡—all online 🌐.”</h4><br></br>
        
        <button onClick={() => navigate("/login")}>Login</button>
      </div>
    </div>
  );
};

export default Home;
