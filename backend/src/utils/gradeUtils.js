// src/utils/gradeUtils.js

const getGradeFromMarks = (marks) => {
  if (marks >= 90) return "O";
  if (marks >= 80) return "A+";
  if (marks >= 70) return "A";
  if (marks >= 60) return "B+";
  if (marks >= 50) return "B";
  if (marks >= 45) return "C";
  if (marks >= 40) return "P";
  return "F";
};

const getGradePoint = (grade) => {
  const gradeMap = {
    "O": 10,
    "A+": 9,
    "A": 8,
    "B+": 7,
    "B": 6,
    "C": 5,
    "P": 4,
    "F": 0
  };

  return gradeMap[grade] ?? 0;
};

module.exports = {
  getGradeFromMarks,
  getGradePoint
};
