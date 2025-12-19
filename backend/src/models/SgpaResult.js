const mongoose = require("mongoose");

const sgpaResultSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },
    scheme: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Scheme"
    },
    branch: String,
    semester: Number,
    sgpa: Number,
    totalCredits: Number,
    subjects: Array
  },
  { timestamps: true }
);

module.exports = mongoose.model("SgpaResult", sgpaResultSchema);
