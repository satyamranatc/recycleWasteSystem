require("dotenv").config();
const express = require("express");
const cors = require("cors");
const path = require("path");

// Create express app
const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve uploaded images
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// Routes
const authRoutes = require("./routes/auth");
const requestsRoutes = require("./routes/requests");
const companyRoutes = require("./routes/company");
const ridersRoutes = require("./routes/riders");
const invoiceRoutes = require("./routes/invoice");

// Mount Routes
app.use("/api/auth", authRoutes);        // Register + Login (User + Company + Admin)
app.use("/api/requests", requestsRoutes); // User & Company request workflow
app.use("/api/company", companyRoutes);   // Company features
app.use("/api/riders", ridersRoutes);     // Rider management
app.use("/api/invoice", invoiceRoutes);   // Invoice download

// Start Server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`✅ Server running on port ${PORT}`));

const fs = require("fs");
if (!fs.existsSync(path.join(__dirname, "uploads"))) {
  fs.mkdirSync(path.join(__dirname, "uploads"));
  console.log("📁 uploads folder created automatically");
}
