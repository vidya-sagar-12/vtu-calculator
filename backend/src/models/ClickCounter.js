const mongoose = require("mongoose");

const clickCounterSchema = new mongoose.Schema({
  name: { type: String, unique: true },
  count: { type: Number, default: 0 },
});

module.exports = mongoose.model("ClickCounter", clickCounterSchema);
