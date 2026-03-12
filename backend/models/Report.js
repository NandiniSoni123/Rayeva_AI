const mongoose = require("mongoose");

const reportSchema = new mongoose.Schema({
  plasticSaved: Number,
  carbonAvoided: Number,
  description: String,
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model("Report", reportSchema);