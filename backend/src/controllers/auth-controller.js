const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const crypto = require("crypto");
const { isDisposableEmail, hasMXRecord } = require("../utils/emailUtils");
const { sendVerificationEmail, sendOTPEmail } = require("../utils/sendEmail");

/* Generate JWT */
const generateToken = (user) => {
  return jwt.sign(
    {
      id: user._id,
      role: user.role
    },
    process.env.JWT_SECRET,
    { expiresIn: "7d" }
  );
};

/* REGISTER */
exports.register = async (req, res) => {
  const { name, usn, email, password, branch } = req.body;

  // validations already added earlier 👌
  const strongPassword =
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/;

  const hashedPassword = await bcrypt.hash(password, 10);

  // 🔢 Generate 6-digit OTP
  const otp = Math.floor(100000 + Math.random() * 900000).toString();

  const user = await User.create({
    name,
    usn,
    email,
    password: hashedPassword,
    branch,
    emailOTP: otp,
    emailOTPExpiry: Date.now() + 10 * 60 * 1000, // 10 mins
  });

  if (!strongPassword.test(password)) {
    return res.status(400).json({
      message:
        "Password must be at least 8 characters long and include uppercase, lowercase, number, and special character",
    });
  }

  await sendOTPEmail(email, otp);

  res.status(201).json({
    message: "OTP sent to email. Please verify to continue.",
    userId: user._id, // important for OTP verify
  });
};

exports.verifyEmailOTP = async (req, res) => {
  const { userId, otp } = req.body;

  const user = await User.findOne({
    _id: userId,
    emailOTP: otp,
    emailOTPExpiry: { $gt: Date.now() },
  });

  if (!user) {
    return res.status(400).json({
      message: "Invalid or expired OTP",
    });
  }

  user.isEmailVerified = true;
  user.emailOTP = undefined;
  user.emailOTPExpiry = undefined;
  await user.save();


  const token = generateToken(user);

  res.json({
    message: "Email verified successfully",
    token,
    user: {
      id: user._id,
      name: user.name,
      usn: user.usn,
      email: user.email,
      branch: user.branch,
      role: user.role,
    },
  });

  if (user.otpAttempts >= 5) {
    return res.status(403).json({
      message: "Too many invalid OTP attempts. Please resend OTP.",
    });
  }

  if (user.emailOTP !== otp) {
    user.otpAttempts += 1;
    await user.save();
    return res.status(400).json({ message: "Invalid OTP" });
  }

};

exports.resendEmailOTP = async (req, res) => {
  const { userId } = req.body;

  const user = await User.findById(userId);

  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }

  if (user.isEmailVerified) {
    return res.status(400).json({ message: "Email already verified" });
  }

  const otp = Math.floor(100000 + Math.random() * 900000).toString();

  user.emailOTP = otp;
  user.emailOTPExpiry = Date.now() + 10 * 60 * 1000;
  user.otpAttempts = 0;

  await user.save();
  await sendOTPEmail(user.email, otp);

  res.json({ message: "OTP resent successfully" });
};


exports.verifyEmail = async (req, res) => {
  const { token } = req.query;

  const user = await User.findOne({
    emailVerificationToken: token,
    emailVerificationExpiry: { $gt: Date.now() },
  });

  if (!user) {
    return res.status(400).json({ message: "Invalid or expired token" });
  }

  user.isEmailVerified = true;
  user.emailVerificationToken = undefined;
  user.emailVerificationExpiry = undefined;

  await user.save();

  res.redirect(`${process.env.FRONTEND_URL}/login?verified=true`);
};

exports.sendResetPasswordOTP = async (req, res) => {
  const { email } = req.body;

  const user = await User.findOne({ email: email.toLowerCase() });
  if (!user) {
    return res.status(404).json({
      message: "No account found with this email",
    });
  }

  const otp = Math.floor(100000 + Math.random() * 900000).toString();

  user.resetPasswordOTP = otp;
  user.resetPasswordExpiry = Date.now() + 10 * 60 * 1000;
  user.resetPasswordAttempts = 0;
  await user.save();

  await sendOTPEmail(email, otp);

  res.json({ message: "OTP sent to email" });
};

exports.resetPasswordWithOTP = async (req, res) => {
  const { email, otp, newPassword } = req.body;

  const user = await User.findOne({
    email: email.toLowerCase(),
    resetPasswordOTP: otp,
    resetPasswordExpiry: { $gt: Date.now() },
  });

  if (!user) {
    return res.status(400).json({
      message: "Invalid or expired OTP",
    });
  }

  // 🔐 Strong password check
  const strongPassword =
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/;

  if (!strongPassword.test(newPassword)) {
    return res.status(400).json({
      message:
        "Password must be at least 8 characters with uppercase, lowercase, number & special character",
    });
  }

  user.password = await bcrypt.hash(newPassword, 10);
  user.resetPasswordOTP = undefined;
  user.resetPasswordExpiry = undefined;
  user.resetPasswordAttempts = 0;
  await user.save();

  res.json({ message: "Password updated successfully" });
};


/* LOGIN (email OR usn) */
exports.login = async (req, res) => {
  try {
    const { identifier, password } = req.body;

    // 1️⃣ Required fields check
    if (!identifier || !password) {
      return res.status(400).json({
        message: "Identifier and password are required",
      });
    }

    // 2️⃣ Find user by email OR USN
    const user = await User.findOne({
      $or: [
        { email: identifier.toLowerCase() },
        { usn: identifier.toUpperCase() },
      ],
    });

    if (!user) {
      return res.status(400).json({
        message: "Invalid credentials",
      });
    }

    // 3️⃣ Block login if email not verified

    // 4️⃣ Password match
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({
        message: "Invalid credentials",
      });
    }

    // 5️⃣ Success response
    res.json({
      message: "Login successful",
      token: generateToken(user),
      user: {
        id: user._id,
        name: user.name,
        usn: user.usn,
        email: user.email,
        branch: user.branch,
        role: user.role,
      },
    });
  } catch (error) {
    console.error("Login error:", error);
    res.status(500).json({
      message: "Server error during login",
    });
  }
};
