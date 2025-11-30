const express = require("express");
const router = express.Router();
const db = require("../config/db");

// Get all riders for a company
router.get("/:company_id", (req, res) => {
  db.query("SELECT * FROM riders WHERE company_id = ?", [req.params.company_id], (err, results) => {
    if (err) return res.status(500).json(err);
    res.json(results);
  });
});

// Add new rider
router.post("/add", (req, res) => {
  const { company_id, name, phone, vehicle_no } = req.body;
  db.query(
    "INSERT INTO riders (company_id, name, phone, vehicle_no) VALUES (?, ?, ?, ?)",
    [company_id, name, phone, vehicle_no],
    (err) => {
      if (err) return res.status(500).json(err);
      res.json({ success: true });
    }
  );
});

// Assign rider to a request
router.post("/assign", (req, res) => {
  const { rider_id, request_id } = req.body;
  db.query("UPDATE requests SET rider_id = ?, status='rider_assigned' WHERE id = ?", [rider_id, request_id], (err) => {
    if (err) return res.status(500).json(err);
    res.json({ success: true });
  });
});

// Get all riders (for Admin Dashboard)
router.get("/all", (req, res) => {
  db.query("SELECT * FROM riders", (err, results) => {
    if (err) return res.status(500).json(err);
    res.json(results);
  });
});


module.exports = router;
