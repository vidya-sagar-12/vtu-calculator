const CgpaResult = require("../models/CgpaResult");
const mongoose = require("mongoose");

exports.calculateCGPA = async (req, res) => {
  try {
    const rawUserId = req.user?.id || req.user?._id;

    if (!rawUserId) {
      return res.status(401).json({ message: "Login required" });
    }

    const userId = new mongoose.Types.ObjectId(rawUserId);

    const { cgpa, totalCredits } = req.body;

    if (!cgpa || !totalCredits) {
      return res.status(400).json({ message: "Invalid CGPA data" });
    }

    const entry = await CgpaResult.create({
      user: userId,
      cgpa: Number(cgpa),
      totalCredits: Number(totalCredits)
    });

    return res.json({
      message: "CGPA saved successfully",
      entry
    });

  } catch (error) {
    console.error("CGPA SAVE ERROR:", error);
    return res.status(500).json({ message: "CGPA save failed" });
  }
};
