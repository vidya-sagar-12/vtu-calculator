const express = require("express");
const {
  getSchemes,
  getBranches,
  getSemesters,
  getSubjects
} = require("../controllers/publicController");

const ClickCounter = require("../models/ClickCounter");

const router = express.Router();

// Existing routes
router.get("/schemes", getSchemes);
router.get("/branches", getBranches);
router.get("/semesters", getSemesters);
router.get("/subjects", getSubjects);

// ✅ NEW: Get initial click count
router.get("/stats/click-count", async (req, res) => {
  try {
    const counter = await ClickCounter.findOne({ name: "home_button" });
    res.json({ count: counter?.count || 0 });
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch click count" });
  }
});

module.exports = router;
