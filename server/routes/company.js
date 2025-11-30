const express = require("express");
const router = express.Router();
const db = require("../config/db");

// ✅ Get all companies (Admin use)
router.get("/all", (req, res) => {
  db.query("SELECT id, name FROM users WHERE role='company'", (err, results) => {
    if (err) return res.status(500).json(err);
    res.json(results);
  });
});

// ✅ Assign company to a request
router.post("/assign/:id", (req, res) => {
  const { company_name } = req.body;
  const { id } = req.params;

  const sql = "UPDATE requests SET status='accepted', company_name=? WHERE id=?";
  db.query(sql, [company_name, id], (err) => {
    if (err) return res.status(500).json(err);
    res.json({ success: true, message: `Assigned to ${company_name}` });
  });
});


// ✅ Company rejects request → send back to Admin as PENDING
router.post("/reject/:id", (req, res) => {
  const query = `
    UPDATE requests 
    SET company_name=NULL, company_status='rejected', status='pending'
    WHERE id=?
  `;

  db.query(query, [req.params.id], (err) => {
    if (err) return res.status(500).json(err);
    res.json({ success: true, message: "❌ Company rejected — request returned to admin" });
  });
});

// ✅ Company marks request as completed
router.post("/complete/:id", (req, res) => {
  const query = `
    UPDATE requests 
    SET company_status='completed', status='completed'
    WHERE id=?
  `;

  db.query(query, [req.params.id], (err) => {
    if (err) return res.status(500).json(err);
    res.json({ success: true, message: "✅ Request completed & User notified" });
  });
});

module.exports = router;
