import React, { useState, useEffect } from "react";
import "./CompanyDashboard.css";
import Navbar from "../components/Navbar";

export default function CompanyDashboard() {
  const [requests, setRequests] = useState([]);
  const [riders, setRiders] = useState([]);
  const getCompany = () => {
    try {
      const userStr = localStorage.getItem("user");
      if (!userStr || userStr === "undefined" || userStr === "null") return null;
      return JSON.parse(userStr);
    } catch (e) {
      return null;
    }
  };
  const company = getCompany();

  // ✅ Load Riders
  useEffect(() => {
    if (!company) return;

    fetch(`http://localhost:5000/api/riders/${company.id}`)
      .then((res) => res.json())
      .then((data) => setRiders(Array.isArray(data) ? data : []));
  }, [company]);

  // ✅ Load Requests
  const loadRequests = () => {
    fetch("http://localhost:5000/api/requests/company/pending")
      .then((res) => res.json())
      .then((data) => {
        console.log("REQUEST DATA:", data);
        setRequests(Array.isArray(data) ? data : []);
      });
  };

  useEffect(() => {
    loadRequests();
  }, []);

  const handleAccept = (id) => {
    fetch(`http://localhost:5000/api/requests/company/accept/${id}`, { method: "POST" })
      .then(() => loadRequests());
  };

  const handleReject = (id) => {
    fetch(`http://localhost:5000/api/requests/company/reject/${id}`, { method: "POST" })
      .then(() => loadRequests());
  };

  const handleAssignRider = (reqId, riderId) => {
    fetch("http://localhost:5000/api/riders/assign", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ rider_id: riderId, request_id: reqId }),
    }).then(() => loadRequests());
  };

  const handleCompletePickup = (id) => {
    fetch(`http://localhost:5000/api/requests/company/complete/${id}`, { method: "POST" })
      .then(() => loadRequests());
  };

  const downloadInvoice = (id) => {
    window.open(`http://localhost:5000/api/invoice/generate/${id}`, "_blank");
  };

  return (
    <>
      <Navbar />

      <div className="company-dashboard">
        <h2 className="dash-title">Company Dashboard</h2>

        <div className="dash-card">
          <h3>Pending / Active Requests</h3>

          {requests.length === 0 && <p>No active requests found.</p>}

          {requests.map((req) => (
            <div className="req-item" key={req.id}>
              <p><b>Request ID:</b> {req.id}</p>
              <p><b>Type:</b> {req.item_type}</p>
              <p><b>Quantity:</b> {req.quantity}</p>
              <p><b>Pickup Address:</b> {req.address}</p>
              <p><b>User:</b> {req.name} ({req.phone})</p>
              <p><b>Status:</b> {req.status}</p>

              {/* Buttons Logic */}
              {req.status === "pending" && (
                <>
                  <button onClick={() => handleAccept(req.id)} className="btn-accept">Accept</button>
                  <button onClick={() => handleReject(req.id)} className="btn-reject">Reject</button>
                </>
              )}

              {req.status === "accepted" && (
                <div>
                  <select
                    onChange={(e) => handleAssignRider(req.id, e.target.value)}
                    defaultValue=""
                    className="rider-select"
                  >
                    <option value="" disabled>Select Rider</option>
                    {riders.map((r) => (
                      <option key={r.id} value={r.id}>{r.name}</option>
                    ))}
                  </select>
                </div>
              )}

              {req.status === "rider_assigned" && (
                <button onClick={() => handleCompletePickup(req.id)} className="btn-green">
                  Mark as Completed
                </button>
              )}

              {req.status === "completed" && (
                <button onClick={() => downloadInvoice(req.id)} className="btn-invoice">
                  Download Invoice PDF
                </button>
              )}
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
