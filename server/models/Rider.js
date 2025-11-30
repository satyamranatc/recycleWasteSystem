const mongoose = require("mongoose");

const RiderSchema = new mongoose.Schema({
  name: String,
  phone: String,
  company: { type: mongoose.Schema.Types.ObjectId, ref: "Company" },
  currentLocation: {
    lat: Number,
    lng: Number,
    updatedAt: Date
  },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Rider", RiderSchema);

