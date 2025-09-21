import React, { useState, useEffect } from "react";

const OwnerMaintenance = () => {
  const [requests, setRequests] = useState([]);

  useEffect(() => {
    setRequests(JSON.parse(localStorage.getItem("maintenanceRequests")) || []);
  }, []);

  const toggleStatus = (idx) => {
    const updated = [...requests];
    updated[idx].status = updated[idx].status === "Pending" ? "Completed" : "Pending";
    setRequests(updated);
    localStorage.setItem("maintenanceRequests", JSON.stringify(updated));
  };

  return (
    <div className="dashboard-section">
      <h2>Maintenance Requests</h2>
      {requests.length === 0 ? <p>No requests yet.</p> : (
        <div className="table">
          {requests.map((r, idx)=>(
            <div key={idx} className="table-row">
              {r.issueType} | {r.description} | {r.urgency} | {r.date} | {r.status} 
              <button onClick={()=>toggleStatus(idx)}>Toggle Status</button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default OwnerMaintenance;
