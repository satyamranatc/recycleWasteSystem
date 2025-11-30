import React, { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import "./AdminDashboard.css";

const AdminDashboard = () => {
  const [requests, setRequests] = useState([]);
  const [companies, setCompanies] = useState([]);
  const [selectedCompany, setSelectedCompany] = useState({});
  const [message, setMessage] = useState("");


  useEffect(() => {
    fetch("http://localhost:5000/api/requests/admin/all")
      .then(res => res.json())
      .then(data => setRequests(data));

    fetch("http://localhost:5000/api/company/all")
      .then(res => res.json())
      .then(data => setCompanies(data));
  }, []);

  const assignCompany = (id) => {
    const companyName = selectedCompany[id];
    if (!companyName) return alert("Please select a company first!");

    fetch(`http://localhost:5000/api/company/assign/${id}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ company_name: companyName })
    })
      .then(res => res.json())
      .then(data => {
        setMessage(`✅ Assigned to ${companyName}`);
        setRequests(prev =>
          prev.map(r => r.id === id ? { ...r, status: "accepted", company_name: companyName } : r)
        );
      });
  };



  const rejectRequest = (id) => {
    fetch(`http://localhost:5000/api/company/reject/${id}`, { method: "POST" })
      .then(() => window.location.reload());
  };

  const markComplete = (id) => {
    fetch(`http://localhost:5000/api/company/complete/${id}`, { method: "POST" })
      .then(() => window.location.reload());
  };


  return (
    <>
      <Navbar />
      <div className="admin-dashboard">
        <h1>Admin Dashboard</h1>

        {message && <p className="message">{message}</p>}

        {requests.map(req => (
          <div key={req.id} className="item-row">
            <p>
              <b>{req.user_name}</b> → {req.item_type} ({req.quantity}) 
              <br />
              Address: <b>{req.address}</b>
              <br />
              Status: <b>{req.status}</b>
            </p>

            {req.status === "pending" && (
                <>
                  <select
                    value={selectedCompany[req.id] || ""}
                    onChange={(e) =>
                      setSelectedCompany(prev => ({ ...prev, [req.id]: e.target.value }))
                    }
                  >
                    <option value="">Select Company</option>
                    {companies.map(c => (
                      <option key={c.id} value={c.name}>{c.name}</option>
                    ))}
                  </select>

                  <button
                    className="assign-btn"
                    onClick={() => assignCompany(req.id)}
                  >
                    Assign
                  </button>

                  <button className="reject-btn" onClick={() => rejectRequest(req.id)}>
                    Reject
                  </button>
                </>
              )}


            {req.status === "accepted" && (
              <>
                <p>Assigned to <b>{req.company_name}</b></p>
                <button onClick={() => markComplete(req.id)} className="complete-btn">
                  Mark Completed
                </button>
                <button onClick={() => rejectRequest(req.id)} className="reject-btn">
                  Company Rejected
                </button>
              </>
            )}

            {req.status === "completed" && <p>✅ Completed & Visible to User</p>}
          </div>
        ))}
      </div>
    </>
  );
}

export default AdminDashboard;
