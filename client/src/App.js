import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Login from "./pages/Login";
import RecyclingForm from "./pages/RecyclingForm";
import OrderSuccess from "./pages/OrderSuccess";
import SelectRole from "./pages/SelectRole";
import AdminDashboard from "./pages/AdminDashboard";
import CompanyDashboard from "./pages/CompanyDashboard";
import UserDashboard from "./pages/UserDashboard";
import Register from "./pages/Register";
import Chatbot from "./components/Chatbot";


function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* ✅ First page should be Home */}
        <Route path="/" element={<Home />} />

        {/* ✅ User chooses role here */}
        <Route path="/select-role" element={<SelectRole />} />

        {/* ✅ Login Page */}
        <Route path="/login" element={<Login />} />

        {/* ✅ User Recycle Form */}
        <Route path="/recycle" element={<RecyclingForm />} />
        {/* ✅ Register Page */}
        <Route path="/register" element={<Register />} />

        {/* ✅ Dashboards */}
        <Route path="/admin-dashboard" element={<AdminDashboard />} />
        <Route path="/company-dashboard" element={<CompanyDashboard />} />
        <Route path="/user-dashboard" element={<UserDashboard />} />

        {/* ✅ Success Page */}
        <Route path="/order-success" element={<OrderSuccess />} />

      </Routes>

      {/* ♻️ Global Chatbot - Available on all pages */}
      <Chatbot />
    </BrowserRouter>
  );
}

export default App;
