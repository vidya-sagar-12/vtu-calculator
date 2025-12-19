const express = require("express");
const { register, login, verifyEmail, verifyEmailOTP,
    resendEmailOTP, resetPasswordWithOTP, sendResetPasswordOTP
} = require("../controllers/auth-controller");

const router = express.Router();

router.post("/register", register);
router.post("/login", login);
router.get("/verify-email", verifyEmail);
router.post("/verify-email-otp", verifyEmailOTP);
router.post("/resend-email-otp", resendEmailOTP);
router.post("/reset-password-otp", sendResetPasswordOTP);
router.post("/reset-password", resetPasswordWithOTP);


module.exports = router;
