const express = require("express");
const router = express.Router();

const { calculateSGPA } = require("../controllers/sgpaController");
const { calculateCGPA } = require("../controllers/cgpaController");
const authOptional = require("../middlewares/authOptional");

router.post("/sgpa", authOptional, calculateSGPA);
router.post("/cgpa", authOptional, calculateCGPA);

module.exports = router;
