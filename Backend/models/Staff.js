const mongoose = require("mongoose");

const staffSchema = new mongoose.Schema({
  staff_id: Number,
  full_name: String,
  role: String,
  contact_no: String,
  email: String,
  shift_timing: String
});

module.exports = mongoose.model("Staff", staffSchema);
