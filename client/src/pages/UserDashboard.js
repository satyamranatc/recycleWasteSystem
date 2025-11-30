import React, { useEffect, useState } from "react";
import "./UserDashboard.css";
import Navbar from "../components/Navbar";
import { useNavigate } from "react-router-dom";

export default function UserDashboard() {
  const navigate = useNavigate();
  const [requests, setRequests] = useState([]);

  const getUser = () => {
    try {
      const userStr = localStorage.getItem("user");
      if (!userStr || userStr === "undefined" || userStr === "null") return null;
      return JSON.parse(userStr);
    } catch (e) {
      return null;
    }
  };
  const user = getUser();

  useEffect(() => {
    if (!user) return;
    fetch(`http://localhost:5000/api/requests/user/${user.id}`)
      .then(res => res.json())
      .then(data => setRequests(data));
  }, [user]);


  const downloadInvoice = (id) => {
    window.open(`http://localhost:5000/api/invoice/generate/${id}`, "_blank");
  };

  return (
    <>
      <Navbar />

      <div className="user-dashboard">
        <h1>Welcome {user?.name?.split(" ")[0]} 👋</h1>
        <p className="subtitle">Track your recycling pickup requests</p>

        <button className="add-item-btn" onClick={() => navigate("/recycle")}>
          + Add New Item
        </button>

        <div className="items-list">
          {requests.length === 0 ? (
            <p>No requests yet. Start recycling! 🌱</p>
          ) : (
            requests.map((item) => (
              <div key={item.id} className="item-card">
                <div>
                  <h3>{item.item_type?.charAt(0).toUpperCase() + item.item_type?.slice(1)}</h3>
                  <p>Quantity: {item.quantity || "N/A"}</p>
                  <p>Address: {item.address || "N/A"}</p>
                  {item.pickup_date && <p>Pickup Date: {new Date(item.pickup_date).toLocaleDateString()}</p>}
                </div>

                <div className="item-card-actions">
                  <span className={`status ${item.status?.replace(" ", "-").toLowerCase() || "pending"}`}>
                    {item.status || "pending"}
                  </span>

                  {item.status === "completed" && (
                    <button className="btn-invoice" onClick={() => downloadInvoice(item.id)}>
                      Download Invoice
                    </button>
                  )}
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </>
  );
}
