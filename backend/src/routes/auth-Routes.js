const express = require("express");
const { login, verifyEmailOTP,
    resendEmailOTP, resetPasswordWithOTP, sendResetPasswordOTP, requestOtp,
    updateProfile
} = require("../controllers/auth-controller");
const authMiddleware = require("../middlewares/auth-Middleware");

const router = express.Router();

router.post("/request-otp", requestOtp);
router.post("/login", login);
router.post("/verify-email-otp", verifyEmailOTP);
router.post("/resend-email-otp", resendEmailOTP);
router.post("/reset-password-otp", sendResetPasswordOTP);
router.post("/reset-password", resetPasswordWithOTP);
router.put("/update-profile", authMiddleware, updateProfile);


module.exports = router;
