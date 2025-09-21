import React, { useState } from "react";
import axios from "axios";
import './OwnerPropertyManagement.css'

function OwnerPropertyManagement({ onAddProperty }) {
  const [form, setForm] = useState({
    propertyName: "",
    address: "",
    type: "",
    rentAmount: "",
    description: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const payload = {
      ...form,
      rentAmount: parseFloat(form.rentAmount),
    };
    axios
      .post("http://localhost:8083/api/properties", payload)
      .then((response) => {
        onAddProperty(response.data); // Update parent with new property
        setForm({
          propertyName: "",
          address: "",
          type: "",
          rentAmount: "",
          description: "",
        });
      })
      .catch((error) => {
        console.error("Failed to add property:", error);
      });
  };

  return (
    <form onSubmit={handleSubmit} style={{ maxWidth: 400, margin: "auto" }}>
      <h3>Add Property</h3>

      <input
        name="propertyName"
        placeholder="Property Name"
        value={form.propertyName}
        onChange={handleChange}
        required
      />

      <input
        name="address"
        placeholder="Address"
        value={form.address}
        onChange={handleChange}
        required
      />

      <input
        name="type"
        placeholder="Type (e.g., Apartment)"
        value={form.type}
        onChange={handleChange}
        required
      />

      <input
        name="rentAmount"
        type="number"
        placeholder="Rent Amount"
        value={form.rentAmount}
        onChange={handleChange}
        required
      />

      <select
        name="description"
        value={form.description}
        onChange={handleChange}
        required
      >
        <option value="">Select Status</option>
        <option value="Available">Available</option>
        <option value="Rented">Rented</option>
      </select>

      <button type="submit" style={{ marginTop: 10 }}>
        Add Property
      </button>
    </form>
  );
}

export default OwnerPropertyManagement;
