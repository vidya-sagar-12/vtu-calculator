const Scheme = require("../models/Scheme");
const Subject = require("../models/Subject");
const OptionalGroup = require("../models/OptionalGroup");
const Branch = require("../models/Branch");
const mongoose = require("mongoose");


// 1️⃣ Get all active schemes
exports.getSchemes = async (req, res) => {
  try {
    const schemes = await Scheme.find({ isActive: true }).sort({ year: -1 });
    res.json(schemes);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// 2️⃣ Get branches by scheme
exports.getBranches = async (req, res) => {
  try {
    const { schemeId } = req.query;

    if (!schemeId) {
      return res.status(400).json({ message: "schemeId is required" });
    }

    // get distinct branch values from subjects
    const branchValues = await Subject.distinct("branch", {
      scheme: schemeId
    });

    // Case 1: branch stored as ObjectId
    const objectIdBranches = branchValues.filter(v =>
      mongoose.Types.ObjectId.isValid(v)
    );

    // Case 2: branch stored as string (CSE, ECE...)
    const stringBranches = branchValues.filter(v =>
      typeof v === "string"
    );

    let branches = [];

    if (objectIdBranches.length) {
      const fromIds = await Branch.find({
        _id: { $in: objectIdBranches }
      });
      branches = branches.concat(fromIds);
    }

    if (stringBranches.length) {
      const fromCodes = await Branch.find({
        code: { $in: stringBranches }
      });
      branches = branches.concat(fromCodes);
    }

    res.json(branches);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: error.message });
  }
};


// 3️⃣ Get semesters by scheme + branch
exports.getSemesters = async (req, res) => {
  try {
    const { schemeId, branch } = req.query;

    if (!schemeId || !branch) {
      return res
        .status(400)
        .json({ message: "schemeId and branch are required" });
    }

    const semesters = await Subject.distinct("semester", {
      scheme: schemeId,
      branch
    });

    res.json(semesters.sort());
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// 4️⃣ Get subjects (core + optional)
exports.getSubjects = async (req, res) => {
  try {
    const { schemeId, branch, semester } = req.query;

    if (!schemeId || !branch || !semester) {
      return res.status(400).json({
        message: "schemeId, branch and semester are required"
      });
    }

    // 1. Core subjects
    const coreSubjects = await Subject.find({
      scheme: schemeId,
      branch,
      semester: Number(semester),
      isOptional: false
    });

    // 2. Optional groups
    const optionalGroups = await OptionalGroup.find({
      scheme: schemeId,
      branch,
      semester: Number(semester)
    });

    // 3. Attach optional subjects to each group
    const populatedOptionalGroups = await Promise.all(
      optionalGroups.map(async (group) => {
        const subjects = await Subject.find({
          optionalGroup: group._id,
          isOptional: true
        });

        return {
          ...group.toObject(),
          subjects
        };
      })
    );

    // 4. Send response
    res.json({
      coreSubjects,
      optionalGroups: populatedOptionalGroups
    });

  } catch (error) {
    console.error("Get subjects error:", error);
    res.status(500).json({ message: error.message });
  }
};

