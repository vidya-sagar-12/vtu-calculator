const Scheme = require("../models/Scheme");
const Subject = require("../models/Subject");
const OptionalGroup = require("../models/OptionalGroup");
const Branch = require("../models/Branch");

/* =====================
   SCHEME CRUD
   ===================== */

// Add scheme (already known)
exports.addScheme = async (req, res) => {
  try {
    const scheme = await Scheme.create(req.body);
    res.status(201).json(scheme);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// List schemes
exports.getSchemes = async (req, res) => {
  try {
    const schemes = await Scheme.find().sort({ year: -1 });
    res.json(schemes);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Update scheme
exports.updateScheme = async (req, res) => {
  try {
    const scheme = await Scheme.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    res.json(scheme);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Delete scheme
exports.deleteScheme = async (req, res) => {
  try {
    await Scheme.findByIdAndDelete(req.params.id);
    res.json({ message: "Scheme deleted" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/* =====================
   SUBJECT CRUD
   ===================== */

exports.addSubject = async (req, res) => {
  try {
    const subject = await Subject.create(req.body);

    if (subject.isOptional && req.body.optionalGroup) {
      await OptionalGroup.findByIdAndUpdate(
        req.body.optionalGroup,
        { $push: { subjects: subject._id } }
      );
    }

    res.status(201).json(subject);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// List subjects
exports.getSubjects = async (req, res) => {
  try {
    const subjects = await Subject.find()
      .populate("scheme", "name year")
      .sort({ semester: 1 });
    res.json(subjects);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Update subject
exports.updateSubject = async (req, res) => {
  try {
    const subject = await Subject.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    res.json(subject);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Delete subject
exports.deleteSubject = async (req, res) => {
  try {
    await Subject.findByIdAndDelete(req.params.id);
    res.json({ message: "Subject deleted" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/* =====================
   OPTIONAL GROUP CRUD
   ===================== */

exports.addOptionalGroup = async (req, res) => {
  try {
    const group = await OptionalGroup.create(req.body);
    res.status(201).json(group);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// List optional groups
exports.getOptionalGroups = async (req, res) => {
  try {
    const groups = await OptionalGroup.find()
      .populate("scheme", "name year")
      .populate("branch", "code name")
      .populate({
        path: "subjects",
        select: "subjectName subjectCode credits"
      })
      .sort({ semester: 1 });
    res.json(groups);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Update optional group
exports.updateOptionalGroup = async (req, res) => {
  try {
    const group = await OptionalGroup.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    res.json(group);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Delete optional group
exports.deleteOptionalGroup = async (req, res) => {
  try {
    await OptionalGroup.findByIdAndDelete(req.params.id);
    res.json({ message: "Optional group deleted" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/* Branch CRUD */
exports.addBranch = async (req, res) => {
  const branch = await Branch.create(req.body);
  res.status(201).json(branch);
};

exports.getBranches = async (req, res) => {
  const branches = await Branch.find().sort({ name: 1 });
  res.json(branches);
};

exports.updateBranch = async (req, res) => {
  const branch = await Branch.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );
  res.json(branch);
};

exports.deleteBranch = async (req, res) => {
  await Branch.findByIdAndDelete(req.params.id);
  res.json({ message: "Branch deleted" });
};

exports.getFilteredSubjects = async (req, res) => {
  const { schemeId, branchId, semester } = req.query;

  const subjects = await Subject.find({
    scheme: schemeId,
    branch: branchId,
    semester
  })
    .populate("branch")
    .populate("scheme", "name");

  res.json(subjects);
};

