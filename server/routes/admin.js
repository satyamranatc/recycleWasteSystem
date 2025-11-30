const express = require("express");
const router = express.Router();
const Request = require("../models/Request");
const Company = require("../models/Company");

// GET /api/admin/requests
router.get("/requests", async (req, res) => {
  try {
    const all = await Request.find().populate("user").sort({ createdAt: -1 });
    res.json({ ok: true, requests: all });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

// POST /api/admin/verify/:id  body: { action: 'approve'|'reject' }
router.post("/verify/:id", async (req, res) => {
  try {
    const id = req.params.id;
    const { action } = req.body;
    const reqDoc = await Request.findById(id);
    if (!reqDoc) return res.status(404).json({ message: "Not found" });

    if (action === "approve") reqDoc.status = "verified";
    else reqDoc.status = "rejected";

    await reqDoc.save();
    res.json({ ok: true, request: reqDoc });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

// POST /api/admin/send-to-company  body: { requestId, companyId }
router.post("/send-to-company", async (req, res) => {
  try {
    const { requestId, companyId } = req.body;
    const reqDoc = await Request.findById(requestId);
    if (!reqDoc) return res.status(404).json({ message: "Request not found" });

    reqDoc.status = "sent-to-company";
    await reqDoc.save();

    // optionally notify the company (left as TODO)
    res.json({ ok: true, message: "Sent to company", request: reqDoc });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;
