const mongoose = require("mongoose");

const CompanySchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: String,
  phone: String,
  address: String,
  verified: { type: Boolean, default: false },
  riders: [{ type: mongoose.Schema.Types.ObjectId, ref: "Rider" }],
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Company", CompanySchema);
