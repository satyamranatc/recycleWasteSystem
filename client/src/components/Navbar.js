import React from "react";
import { useNavigate } from "react-router-dom";
import "./Navbar.css";

export default function Navbar() {
  const navigate = useNavigate();

  // ✅ Safely get user and role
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
  const role = localStorage.getItem("role");

  const handleHomeClick = () => {
    navigate("/"); // Home page
  };

  const handleAuth = () => {
    if (user) {
      // ✅ Logout
      localStorage.clear();
      navigate("/select-role"); 
    } else {
      // ✅ Not logged in → select role screen
      navigate("/select-role");
    }
  };

  // ✅ Redirect Dashboard Button (Optional Improvement)
  const goDashboard = () => {
    if (role === "admin") navigate("/admin-dashboard");
    else if (role === "company") navigate("/company-dashboard");
    else if (role === "user") navigate("/user-dashboard");
  };

  return (
    <nav className="navbar">
      <h2 className="brand" onClick={handleHomeClick}>Recycle Waste</h2>

      <div className="nav-right">
        {user && <button className="dash-btn" onClick={goDashboard}>Dashboard</button>}

        <button className="auth-btn" onClick={handleAuth}>
          {user ? "Logout" : "Login"}
        </button>
      </div>
    </nav>
  );
}
