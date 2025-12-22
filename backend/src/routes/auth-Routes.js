const express = require("express");
const { login, verifyEmailOTP,
    resendEmailOTP, resetPasswordWithOTP, sendResetPasswordOTP, requestOtp
} = require("../controllers/auth-controller");

const router = express.Router();

router.post("/request-otp", requestOtp);
router.post("/login", login);
router.post("/verify-email-otp", verifyEmailOTP);
router.post("/resend-email-otp", resendEmailOTP);
router.post("/reset-password-otp", sendResetPasswordOTP);
router.post("/reset-password", resetPasswordWithOTP);


module.exports = router;
