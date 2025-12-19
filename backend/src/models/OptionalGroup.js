const mongoose = require("mongoose");

const optionalGroupSchema = new mongoose.Schema(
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
    groupCode: {
      type: String,
      required: true
    },
    groupName: {
      type: String,
      required: true
    },
    subjects: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Subject"
      }
    ]
  },
  { timestamps: true }
);

optionalGroupSchema.index(
  { scheme: 1, branch: 1, semester: 1, groupCode: 1 },
  { unique: true }
);

module.exports = mongoose.model("OptionalGroup", optionalGroupSchema);
