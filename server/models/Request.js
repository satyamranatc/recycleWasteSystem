const mongoose = require("mongoose");

const RequestSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  itemTypes: [String], // list of waste types
  photos: [String], // file paths or cloud URLs
  pickupDate: Date,
  pickupTime: String,
  location: {
    city: String,
    state: String,
    country: { type: String, default: "India" },
    fullAddress: String,
    nearby: String
  },
  status: { type: String, enum: ['pending','verified','sent-to-company','assigned','completed','rejected'], default: 'pending' },
  expectedPrice: Number,
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Request", RequestSchema);
