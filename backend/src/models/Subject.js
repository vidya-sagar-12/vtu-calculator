const mongoose = require("mongoose");

const subjectSchema = new mongoose.Schema(
  {
    scheme: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Scheme",
      required: true
    },
    branch: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Branch",
      required: true
    },
    semester: {
      type: Number,
      required: true
    },
    subjectCode: {
      type: String,
      required: true
    },
    subjectName: {
      type: String,
      required: true
    },
    credits: {
      type: Number,
      required: true
    },
    isOptional: {
      type: Boolean,
      default: false
    },
    optionalGroup: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "OptionalGroup",
      default: null
    }

  },
  { timestamps: true }
);

subjectSchema.index(
  { scheme: 1, branch: 1, semester: 1, subjectCode: 1 },
  { unique: true }
);

module.exports = mongoose.model("Subject", subjectSchema);
