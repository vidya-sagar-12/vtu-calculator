const express = require("express");
const router = express.Router();

const {
  getSgpaHistory,
  getCgpaHistory,
  deleteSgpa,
  deleteCgpa,
} = require("../controllers/historyController");

const authMiddleware = require("../middlewares/auth-Middleware");

// 🔐 LOGIN REQUIRED
router.get("/sgpa", authMiddleware, getSgpaHistory);
router.get("/cgpa", authMiddleware, getCgpaHistory);

// delete single
router.delete("/sgpa/:id", authMiddleware, deleteSgpa);
router.delete("/cgpa/:id", authMiddleware, deleteCgpa);

//delete-multiple
// router.post(
//   "/sgpa/delete-multiple",
//   authMiddleware,
//   deleteMultipleSgpa
// );

// router.post(
//   "/cgpa/delete-multiple",
//   authMiddleware,
//   deleteMultipleCgpa
// );

module.exports = router;
