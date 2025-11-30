const mongoose = require("mongoose");

const UserSchema = new mongoose.Schema({
  firebaseUid: { type: String, required: true, unique: true },
  phone: { type: String, required: true },
  name: { type: String },
  address: {
    city: String,
    state: String,
    country: { type: String, default: "India" },
    fullAddress: String,
    nearby: String
  },
  verified: { type: Boolean, default: false },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("User", UserSchema);
