// server/routes/recycle.js
const express = require("express");
const router = express.Router();

// example validation helper
function validate(body) {
  if (!body.name || !body.phone || !body.address) {
    return "name, phone and address are required";
  }
  return null;
}

router.post("/submit", async (req, res) => {
  try {
    const error = validate(req.body);
    if (error) return res.status(400).json({ message: error });

    // Example: store to DB or process
    // If using MongoDB with mongoose:
    // const pickup = new PickupModel(req.body);
    // await pickup.save();

    // For now, simulate success:
    console.log("Pickup request received:", req.body);

    return res.status(201).json({ message: "Pickup request created" });
  } catch (err) {
    console.error("POST /api/recycle/submit error:", err);
    return res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;
