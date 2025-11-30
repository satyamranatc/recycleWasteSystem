const express = require("express");
const router = express.Router();
const db = require("../config/db");
const bcrypt = require("bcryptjs");
require("dotenv").config();

/**
 * ================================
 * USER / COMPANY REGISTER
 * ================================
 */
router.post("/register", async (req, res) => {
  try {
    const { name, password, role } = req.body;

    if (!name || !password || !role) {
      return res.status(400).json({ error: "All fields are required" });
    }

    // Block admin registration - admin accounts must be created by system administrator
    if (role === "admin") {
      return res.status(403).json({ error: "Admin accounts cannot be created through registration. Please contact system administrator." });
    }

    // Check if user already exists
    db.query("SELECT * FROM users WHERE name = ? AND role = ?", [name, role], async (err, result) => {
      if (err) {
        console.error("Database error in register (check user):", err);
        return res.status(500).json({ error: "Database error. Please try again." });
      }

      if (result && result.length > 0) {
        return res.status(400).json({ error: "User already exists" });
      }

      try {
        const hash = await bcrypt.hash(password, 10);

        db.query(
          "INSERT INTO users (name, password, role) VALUES (?, ?, ?)",
          [name, hash, role],
          (err) => {
            if (err) {
              console.error("Database error in register (insert):", err);
              return res.status(500).json({ error: "Failed to create account. Please try again." });
            }
            res.json({ success: true, message: "Account Created Successfully" });
          }
        );
      } catch (hashError) {
        console.error("Bcrypt error:", hashError);
        return res.status(500).json({ error: "Failed to process password. Please try again." });
      }
    });
  } catch (error) {
    console.error("Register route error:", error);
    return res.status(500).json({ error: "Server error. Please try again." });
  }
});

/**
 * ================================
 * USER / COMPANY LOGIN
 * ================================
 */
router.post("/login", (req, res) => {
  try {
    const { name, password, role } = req.body;

    if (!name || !password || !role) {
      return res.status(400).json({ error: "All fields are required" });
    }

    db.query("SELECT * FROM users WHERE name = ? AND role = ?", [name, role], async (err, results) => {
      if (err) {
        console.error("Database error in login:", err);
        return res.status(500).json({ error: "Database error. Please try again." });
      }
      
      if (results.length === 0) {
        return res.status(404).json({ error: "User not found" });
      }

      const user = results[0];
      
      // Check if user has a password (in case password column doesn't exist or is null)
      if (!user.password) {
        console.error("User has no password set:", user);
        return res.status(500).json({ error: "Account setup incomplete. Please contact support." });
      }

      try {
        const match = await bcrypt.compare(password, user.password);

        if (!match) {
          return res.status(401).json({ error: "Incorrect password" });
        }

        return res.json({
          success: true,
          user: { id: user.id, name: user.name, role: user.role }
        });
      } catch (compareError) {
        console.error("Bcrypt compare error:", compareError);
        return res.status(500).json({ error: "Failed to verify password. Please try again." });
      }
    });
  } catch (error) {
    console.error("Login route error:", error);
    return res.status(500).json({ error: "Server error. Please try again." });
  }
});

/**
 * ================================
 * ADMIN LOGIN (Database-based)
 * ================================
 */
router.post("/admin/login", async (req, res) => {
  try {
    const { username, password } = req.body;

    if (!username || !password) {
      return res.status(400).json({ error: "Username and password are required" });
    }

    // Check database for admin user
    db.query("SELECT * FROM users WHERE name = ? AND role = 'admin'", [username], async (err, results) => {
      if (err) {
        console.error("Database error in admin login:", err);
        return res.status(500).json({ error: "Database error. Please try again." });
      }

      if (results.length === 0) {
        return res.status(404).json({ error: "Admin user not found" });
      }

      const admin = results[0];

      // Check if admin has a password
      if (!admin.password) {
        console.error("Admin has no password set:", admin);
        return res.status(500).json({ error: "Admin account setup incomplete. Please contact support." });
      }

      try {
        const match = await bcrypt.compare(password, admin.password);

        if (!match) {
          return res.status(401).json({ error: "Incorrect password" });
        }

        return res.json({
          success: true,
          message: "Admin Login Successful",
          user: { id: admin.id, name: admin.name, role: admin.role }
        });
      } catch (compareError) {
        console.error("Bcrypt compare error:", compareError);
        return res.status(500).json({ error: "Failed to verify password. Please try again." });
      }
    });
  } catch (error) {
    console.error("Admin login route error:", error);
    return res.status(500).json({ error: "Server error. Please try again." });
  }
});

module.exports = router;
