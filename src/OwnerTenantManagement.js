import React, { useState } from "react";
import axios from "axios";
import './OwnerTenantManagement.css';

function OwnerTenantManagement({ onAddTenant }) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    startTime: "",
    endTime: "",
    rentAmount: "",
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
      .post("http://localhost:8083/api/tenants", payload)
      .then((response) => {
        onAddTenant(response.data); // Update parent with new tenant
        setForm({
          name: "",
          email: "",
          phone: "",
          startTime: "",
          endTime: "",
          rentAmount: "",
        });
      })
      .catch((error) => {
        console.error("Failed to add tenant:", error);
      });
  };

  return (
    <form onSubmit={handleSubmit} style={{ maxWidth: 400, margin: "auto" }}>
      <h3>Add Tenant</h3>

      <input
        name="name"
        placeholder="Tenant Name"
        value={form.name}
        onChange={handleChange}
        required
      />

      <input
        name="email"
        type="email"
        placeholder="Email"
        value={form.email}
        onChange={handleChange}
        required
      />

      <input
        name="phone"
        placeholder="Phone Number"
        value={form.phone}
        onChange={handleChange}
        required
      />

      <input
        name="startTime"
        type="date"
        value={form.startTime}
        onChange={handleChange}
        required
      />

      <input
        name="endTime"
        type="date"
        value={form.endTime}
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

      <button type="submit" style={{ marginTop: 10 }}>
        Add Tenant
      </button>
    </form>
  );
}

export default OwnerTenantManagement;
