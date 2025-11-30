import React from "react";
import "./SelectRole.css";
import { useNavigate } from "react-router-dom";
import { User, Building2, ShieldCheck } from "lucide-react";

export default function SelectRole() {
  const navigate = useNavigate();

  return (
    <div className="role-wrapper">
      <div className="role-container">
        <h2>Choose Your Login Type</h2>
        <p className="role-subtitle">Select how you want to access the platform</p>

        <div className="role-box">
        <button onClick={() => navigate("/login?role=user")}>
          <User size={20} /> <span>User</span>
        </button>

        <button onClick={() => navigate("/login?role=company")}>
          <Building2 size={20} /> <span>Company</span>
        </button>

        <button onClick={() => navigate("/login?role=admin")}>
          <ShieldCheck size={20} /> <span>Admin</span>
        </button>
        </div>
      </div>
    </div>
  );
}
