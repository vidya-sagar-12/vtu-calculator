const SgpaResult = require("../models/SgpaResult");
const CgpaResult = require("../models/CgpaResult");
const mongoose = require("mongoose");

/* ===============================
   GET SGPA HISTORY (LOGGED-IN)
   =============================== */
exports.getSgpaHistory = async (req, res) => {
  try {
    const userId = req.user?.id;

    if (!userId) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    const results = await SgpaResult.find({
      user: new mongoose.Types.ObjectId(userId)
    })
      .sort({ createdAt: -1 })
      .populate("scheme", "name year");

    res.status(200).json(results);
  } catch (error) {
    console.error("SGPA history error:", error);
    res.status(500).json({ message: "Failed to fetch SGPA history" });
  }
};

/* ===============================
   DELETE SINGLE SGPA
   =============================== */
exports.deleteSgpa = async (req, res) => {
  try {
    const userId = req.user?.id;
    const { id } = req.params;

    await SgpaResult.deleteOne({
      _id: id,
      user: new mongoose.Types.ObjectId(userId)
    });

    res.json({ message: "SGPA deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Failed to delete SGPA" });
  }
};

/* ===============================
   GET CGPA HISTORY (LOGGED-IN)
   =============================== */
exports.getCgpaHistory = async (req, res) => {
  try {
    const userId = req.user?.id;

    if (!userId) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    const history = await CgpaResult.find({
      user: new mongoose.Types.ObjectId(userId)
    }).sort({ createdAt: -1 });

    res.json(history);
  } catch (error) {
    console.error("CGPA history error:", error);
    res.status(500).json({ message: "Failed to fetch CGPA history" });
  }
};

/* ===============================
   DELETE SINGLE CGPA
   =============================== */
exports.deleteCgpa = async (req, res) => {
  try {
    const userId = req.user?.id;
    const { id } = req.params;

    await CgpaResult.deleteOne({
      _id: id,
      user: new mongoose.Types.ObjectId(userId)
    });

    res.json({ message: "CGPA entry deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Failed to delete CGPA" });
  }
};
