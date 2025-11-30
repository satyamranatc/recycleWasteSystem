const express = require("express");
const router = express.Router();
const db = require("../config/db");
const PDFDocument = require("pdfkit");
const fs = require("fs");

router.get("/generate/:request_id", (req, res) => {
  const request_id = req.params.request_id;

  const query = `
    SELECT requests.*, users.name AS user_name, users.phone, riders.name AS rider_name
    FROM requests
    LEFT JOIN users ON requests.user_id = users.id
    LEFT JOIN riders ON requests.rider_id = riders.id
    WHERE requests.id = ?`;

  db.query(query, [request_id], (err, result) => {
    if (err) return res.status(500).json(err);
    if (result.length === 0) return res.status(404).json({ error: "Not found" });

    const data = result[0];

    // Create PDF
    const filePath = `invoices/invoice_${request_id}.pdf`;
    const doc = new PDFDocument();
    doc.pipe(fs.createWriteStream(filePath));

    doc.fontSize(20).text("♻ Recycle Pickup Invoice", { align: "center" });
    doc.moveDown();

    doc.fontSize(12).text(`Invoice #${request_id}`);
    doc.text(`Pickup Date: ${data.pickup_date}`);
    doc.text(`Customer: ${data.user_name}`);
    doc.text(`Phone: ${data.phone}`);
    doc.text(`Address: ${data.address}`);
    doc.moveDown();

    doc.text(`Waste Type: ${data.item_type}`);
    doc.text(`Quantity: ${data.quantity}`);
    doc.text(`Notes: ${data.notes || "None"}`);
    doc.text(`Assigned Rider: ${data.rider_name || "Not Assigned"}`);
    doc.moveDown();

    doc.text("Status: COMPLETED ✅");

    doc.end();

    res.json({ success: true, file: filePath });
  });
});

module.exports = router;
