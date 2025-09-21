import React, { useState, useEffect } from "react";
import "./Dashboard.css";

const TenantSearchProperties = () => {
  const [filters, setFilters] = useState({
    location: "",
    type: "",
    minRent: "",
    maxRent: "",
    status: "Available"
  });

  const [properties, setProperties] = useState([]);
  const [results, setResults] = useState([]);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("properties")) || [];
    setProperties(saved);
  }, []);

  const handleSearch = () => {
    let filtered = properties.filter((p) => {
      return (
        (filters.location === "" ||
          p.address.toLowerCase().includes(filters.location.toLowerCase())) &&
        (filters.type === "" ||
          p.type.toLowerCase().includes(filters.type.toLowerCase())) &&
        (filters.minRent === "" || p.rentAmount >= parseInt(filters.minRent)) &&
        (filters.maxRent === "" || p.rentAmount <= parseInt(filters.maxRent)) &&
        (filters.status === "" ||
          p.status.toLowerCase() === filters.status.toLowerCase())
      );
    });
    setResults(filtered);
  };

  const handleApply = (property) => {
    const saved = JSON.parse(localStorage.getItem("rentals")) || [];
    saved.push(property);
    localStorage.setItem("rentals", JSON.stringify(saved));
    alert("Applied successfully! Check My Rentals.");
  };

  return (
    <div className="dashboard-section">
      <h2>Search Properties</h2>
      <div className="form search-form">
        <input
          placeholder="Location"
          value={filters.location}
          onChange={(e) => setFilters({ ...filters, location: e.target.value })}
        />
        <select
          value={filters.type}
          onChange={(e) => setFilters({ ...filters, type: e.target.value })}
        >
          <option value="">--Property Type--</option>
          <option value="House">House</option>
          <option value="Apartment">Apartment</option>
          <option value="Villa">Villa</option>
          <option value="Land">Land / Plot</option>
          <option value="Commercial">Commercial Property</option>
          <option value="Townhouse">Townhouse</option>
        </select>
        <input
          type="number"
          placeholder="Min Rent"
          value={filters.minRent}
          onChange={(e) => setFilters({ ...filters, minRent: e.target.value })}
        />
        <input
          type="number"
          placeholder="Max Rent"
          value={filters.maxRent}
          onChange={(e) => setFilters({ ...filters, maxRent: e.target.value })}
        />
        <button onClick={handleSearch}>Search</button>
      </div>

      <div className="results">
        {results.length === 0 ? (
          <p>No results yet. Please search.</p>
        ) : (
          results.map((p, idx) => (
            <div key={idx} className="property-card">
              {p.photos && <img src={p.photos} alt={p.propertyName} />}
              <h3>{p.propertyName}</h3>
              <p><b>Type:</b> {p.type}</p>
              <p><b>Location:</b> {p.address}</p>
              <p><b>Rent:</b> ₹{p.rentAmount}</p>
              <p><b>Status:</b> {p.status}</p>
              <p>{p.description}</p>
              <button onClick={() => handleApply(p)}>Apply Now</button>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default TenantSearchProperties;