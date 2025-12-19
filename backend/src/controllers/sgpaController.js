const SgpaResult = require("../models/SgpaResult");
const mongoose = require("mongoose");
const Subject = require("../models/Subject");
const { getGradeFromMarks, getGradePoint } = require("../utils/gradeUtils");

exports.calculateSGPA = async (req, res) => {
  try {
    const { schemeId, branch, semester, subjects } = req.body;

    if (!schemeId || !branch || !semester || !Array.isArray(subjects)) {
      return res.status(400).json({ message: "Invalid data" });
    }

    let totalCredits = 0;
    let weightedSum = 0;
    let subjectDetails = [];

    for (const item of subjects) {
      if (!mongoose.Types.ObjectId.isValid(item.subjectId)) {
        return res.status(400).json({ message: "Invalid subjectId" });
      }

      const subject = await Subject.findOne({
        _id: item.subjectId,
        scheme: schemeId,
        branch,
        semester
      });

      if (!subject) {
        return res.status(404).json({ message: "Subject not found" });
      }

      const grade = getGradeFromMarks(item.marks);
      const gradePoint = getGradePoint(grade);

      totalCredits += subject.credits;
      weightedSum += subject.credits * gradePoint;

      subjectDetails.push({
        subjectCode: subject.subjectCode,
        subjectName: subject.subjectName,
        credits: subject.credits,
        marks: item.marks,
        grade,
        gradePoint
      });
    }

    const sgpa =
      totalCredits === 0
        ? 0
        : parseFloat((weightedSum / totalCredits).toFixed(2));

    const userId = req.user?.id || req.user?._id;

    if (userId) {
      await SgpaResult.create({
        user: userId,
        scheme: schemeId,
        branch,
        semester,
        sgpa,
        totalCredits,
        subjects: subjectDetails
      });
    }

    res.json({ sgpa, totalCredits });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "SGPA calculation failed" });
  }
};
