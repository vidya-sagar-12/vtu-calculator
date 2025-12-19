const mongoose = require("mongoose");

const cgpaResultSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },
    cgpa: Number,
    totalCredits: Number,
    semesters: Array
  },
  { timestamps: true }
);

module.exports = mongoose.model("CgpaResult", cgpaResultSchema);
