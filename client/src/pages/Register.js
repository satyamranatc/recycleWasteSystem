import React, { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import "./Register.css";

export default function Register() {
  console.log("🚀 Register Page Loaded");

  const navigate = useNavigate();
  const location = useLocation();
  const selectedRole =
    new URLSearchParams(location.search).get("role") || "user";

  // Block admin registration - redirect to login
  useEffect(() => {
    if (selectedRole === "admin") {
      alert("❌ Admin accounts cannot be created. Please contact system administrator.");
      navigate("/login?role=admin");
    }
  }, [selectedRole, navigate]);

  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState(selectedRole === "admin" ? "user" : selectedRole);

  const register = async () => {
    if (!name || !password) {
      alert("⚠️ Please fill all fields");
      return;
    }

    try {
      const res = await fetch("http://localhost:5000/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, password, role }), // ✅ phone removed
      });

      const data = await res.json();
      if (data.error) {
        alert("❌ " + data.error);
        return;
      }

      alert("✅ Account Created! Now Login");
      navigate(`/login?role=${role}`);
    } catch (err) {
      console.error(err);
      alert("Server Error ❌");
    }
  };

  return (
    <div className="register-wrapper">
      <div className="register-card">
        <h1>Create {role} Account</h1>

        <input
          placeholder="Full Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          type="password"
          placeholder="Create Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button onClick={register}>Register</button>

        <p className="switch" onClick={() => navigate(`/login?role=${role}`)}>
          Already have an account? Login →
        </p>

        <p className="switch" onClick={() => navigate("/select-role")}>
          ← Back
        </p>
      </div>
    </div>
  );
}
