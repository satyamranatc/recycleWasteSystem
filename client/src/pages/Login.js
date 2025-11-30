import React, { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import "./Login.css";

export default function Login() {
  const navigate = useNavigate();
  const location = useLocation();

  // ✅ Detect role from URL
  const role = new URLSearchParams(location.search).get("role") || "user";

  const [name, setName] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async () => {
    if (!name || !password) {
      alert("⚠️ Please fill all fields");
      return;
    }

    // ✅ ADMIN LOGIN (database-based)
    if (role === "admin") {
      const res = await fetch("http://localhost:5000/api/auth/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username: name, password })
      });

      const data = await res.json();
      if (data.error) return alert("❌ " + data.error);

      // ✅ Check if user data exists
      if (data.user) {
        localStorage.setItem("user", JSON.stringify(data.user));
        localStorage.setItem("role", data.user.role);
      } else {
        localStorage.setItem("role", "admin");
      }
      navigate("/admin-dashboard");
      return;
    }

    // ✅ USER + COMPANY LOGIN
    const res = await fetch("http://localhost:5000/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, password, role }) // ✅ SEND ROLE
    });

    const data = await res.json();
    if (data.error) return alert("❌ " + data.error);

    // ✅ Check if user data exists
    if (!data.user || !data.user.role) {
      return alert("❌ Login failed: Invalid response from server");
    }

    // ✅ Store login session
    localStorage.setItem("user", JSON.stringify(data.user));
    localStorage.setItem("role", data.user.role);

    // ✅ Redirect based on role
    if (data.user.role === "company") navigate("/company-dashboard");
    else navigate("/user-dashboard");
  };

  return (
    <div className="login-wrapper">
      <div className="login-card">
        <h1>Login as {role}</h1>

      <input
        type="text"
        placeholder="Enter Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <input
        type="password"
        placeholder="Enter Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      <button onClick={handleLogin}>Login</button>

      {role !== "admin" && (
        <p className="switch" onClick={() => navigate(`/register?role=${role}`)}>
          Create new account →
        </p>
      )}

      <p className="switch" onClick={() => navigate("/select-role")}>
        ← Back
        </p>
      </div>
    </div>
  );
}
