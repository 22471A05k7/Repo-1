import React, { useState, useEffect } from "react";
import axios from "axios";
import './OwnerPropertydetails.css';

function OwnerPropertydetails() {
  const [properties, setProperties] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:8083/api/properties") // match backend URL & port
      .then((response) => setProperties(response.data))
      .catch((error) => console.error("Error fetching properties:", error));
  }, []);

  return (
    <div>
      <h2>Properties List</h2>
      <ul className="cards-list">
  {properties.map((property) => (
    <li key={property.id}>
      <h3>{property.propertyName}</h3>
      <p><strong>Address:</strong> {property.address}</p>
      <p><strong>Type:</strong> {property.type}</p>
      <p><strong>Rent:</strong> ${property.rentAmount}</p>
      <p><strong>Status:</strong> {property.description}</p>
    </li>
  ))}
</ul>

    </div>
  );
}

export default OwnerPropertydetails;
