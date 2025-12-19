const express = require("express");
const router = express.Router();

const authMiddleware = require("../middlewares/auth-Middleware");
const adminMiddleware = require("../middlewares/adminMiddleware");

const admin = require("../controllers/adminController");

// 🔐 All admin routes
router.use(authMiddleware, adminMiddleware);

/* Scheme */
router.post("/scheme", admin.addScheme);
router.get("/schemes", admin.getSchemes);
router.put("/scheme/:id", admin.updateScheme);
router.delete("/scheme/:id", admin.deleteScheme);

/* Subject */
router.post("/subject", admin.addSubject);
router.get("/subjects", admin.getSubjects);
router.put("/subject/:id", admin.updateSubject);
router.delete("/subject/:id", admin.deleteSubject);

/* Optional Group */
router.post("/optional-group", admin.addOptionalGroup);
router.get("/optional-groups", admin.getOptionalGroups);
router.put("/optional-group/:id", admin.updateOptionalGroup);
router.delete("/optional-group/:id", admin.deleteOptionalGroup);

router.post("/branch", admin.addBranch);
router.get("/branches", admin.getBranches);
router.put("/branch/:id", admin.updateBranch);
router.delete("/branch/:id", admin.deleteBranch);

router.get("/subjects/filter", admin.getFilteredSubjects);

module.exports = router;
