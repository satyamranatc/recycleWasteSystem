const express = require("express");
const router = express.Router();
const db = require("../config/db");
const multer = require("multer");
const path = require("path");

// ✅ Store uploaded images in /server/uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, path.join(__dirname, "../uploads")); // ✅ Correct absolute path
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname);
  }
});


const upload = multer({ storage });

// ✅ Create Request
router.post("/create", upload.single("image"), (req, res) => {
  console.log("📩 Body:", req.body);
  console.log("📸 File:", req.file);
  
  const { user_id, item_type, quantity, address, pickup_date, notes } = req.body;
  const image_path = req.file ? req.file.filename : null;

  const query = `
    INSERT INTO requests (user_id, item_type, quantity, address, pickup_date, notes, image_path)
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `;

  db.query(query, [user_id, item_type, quantity, address, pickup_date, notes, image_path], (err) => {
    if (err) {
      console.log("❌ SQL ERROR:", err);
      return res.status(500).json({ error: err.message });
    }
    res.json({ success: true });
  });
});


// Get user's own requests
router.get("/user/:user_id", (req, res) => {
  const { user_id } = req.params;
  db.query("SELECT * FROM requests WHERE user_id = ?", [user_id], (err, results) => {
    if (err) return res.status(500).json(err);
    res.json(results);
  });
});

router.get("/company/pending", (req, res) => {
  const query = `
    SELECT requests.*, users.name 
    FROM requests
    JOIN users ON requests.user_id = users.id
    WHERE status='pending'
    ORDER BY requests.created_at DESC
  `;

  db.query(query, (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
});



router.post("/company/accept/:id", (req, res) => {
  db.query("UPDATE requests SET status='accepted' WHERE id = ?", [req.params.id], (err) => {
    if (err) return res.status(500).json(err);
    res.json({ success: true });
  });
});

router.post("/company/reject/:id", (req, res) => {
  db.query("UPDATE requests SET status='rejected' WHERE id=?", [req.params.id], err => {
    if (err) return res.status(500).json(err);
    res.json({ success: true });
  });
});

// Assign Rider
router.post("/company/assign-rider/:id", (req, res) => {
  const { rider } = req.body;
  db.query("UPDATE requests SET status='rider_assigned', rider_name=? WHERE id=?", 
    [rider, req.params.id], 
    (err) => {
      if (err) return res.status(500).json(err);
      res.json({ success: true });
  });
});



router.post("/company/complete/:id", (req, res) => {
  db.query("UPDATE requests SET status='completed' WHERE id=?", [req.params.id], err => {
    if (err) return res.status(500).json(err);
    res.json({ success: true });
  });
});

router.get("/admin/all", (req, res) => {
  const query = `
    SELECT requests.*, users.name AS user_name
    FROM requests
    JOIN users ON requests.user_id = users.id
    ORDER BY requests.created_at DESC
  `;

  db.query(query, (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
});


// Get completed requests for a specific user
router.get("/completed/:user_id", (req, res) => {
  const { user_id } = req.params;

  const query = `
    SELECT requests.*, riders.name AS rider_name
    FROM requests
    LEFT JOIN riders ON requests.rider_id = riders.id
    WHERE requests.user_id = ? AND requests.status = 'completed'
  `;

  db.query(query, [user_id], (err, results) => {
    if (err) return res.status(500).json(err);
    res.json(results);
  });
});


module.exports = router;
