const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const { sendOTPEmail } = require("../utils/sendEmail");
const OtpVerification = require("../models/OtpVerification");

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
exports.requestOtp = async (req, res) => {
  try {
    const { name, usn, email, password, branch } = req.body;

    // Check existing user
    const exists = await User.findOne({ email });
    if (exists) {
      return res.status(400).json({ message: "User already registered" });
    }

    // Strong password validation
    const strongPassword =
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/;

    if (!strongPassword.test(password)) {
      return res.status(400).json({
        message:
          "Password must be at least 8 characters long and include uppercase, lowercase, number & special character",
      });
    }

    const otp = Math.floor(100000 + Math.random() * 900000).toString();

    await OtpVerification.findOneAndUpdate(
      { email },
      {
        email,
        otp,
        payload: { name, usn, email, password, branch },
        expiresAt: Date.now() + 10 * 60 * 1000,
        attempts: 0
      },
      { upsert: true }
    );

    // ✅ Send OTP mail WITH NAME
    await sendOTPEmail(email, name, otp);

    res.json({ message: "OTP sent to email" });

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};


exports.verifyEmailOTP = async (req, res) => {
  try {
    const { email, otp } = req.body;

    const record = await OtpVerification.findOne({ email });

    if (!record || record.expiresAt < Date.now()) {
      return res.status(400).json({ message: "OTP expired or not found" });
    }

    if (record.attempts >= 5) {
      return res.status(403).json({
        message: "Too many invalid OTP attempts. Please resend OTP."
      });
    }

    if (record.otp !== otp) {
      record.attempts += 1;
      await record.save();
      return res.status(400).json({ message: "Invalid OTP" });
    }

    // 🔐 Hash password
    const hashedPassword = await bcrypt.hash(
      record.payload.password,
      10
    );

    // 👤 CREATE USER (ONLY HERE)
    const user = await User.create({
      ...record.payload,
      password: hashedPassword,
      isEmailVerified: true
    });

    await OtpVerification.deleteOne({ email });

    const token = generateToken(user);

    res.json({
      message: "Registration successful",
      token,
      user: {
        id: user._id,
        name: user.name,
        usn: user.usn,
        email: user.email,
        branch: user.branch,
        role: user.role
      }
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

exports.resendEmailOTP = async (req, res) => {
  try {
    const { email } = req.body;

    if (!email) {
      return res.status(400).json({
        message: "Email is required",
      });
    }

    // 🔍 Find OTP request (NOT User)
    const record = await OtpVerification.findOne({ email });

    if (!record) {
      return res.status(404).json({
        message: "OTP request not found. Please register again.",
      });
    }

    // 🔢 Generate new OTP
    const otp = Math.floor(100000 + Math.random() * 900000).toString();

    // ♻ Update OTP record
    record.otp = otp;
    record.expiresAt = Date.now() + 10 * 60 * 1000; // 10 mins
    record.attempts = 0;

    await record.save();

    // 📧 Send OTP mail with NAME
    await sendOTPEmail(
      email,
      record.payload.name, // user's name
      otp
    );

    res.json({
      message: "OTP resent successfully",
    });

  } catch (error) {
    console.error("Resend OTP error:", error);
    res.status(500).json({
      message: "Server error while resending OTP",
    });
  }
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

  await sendOTPEmail(email, user.name, otp);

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

//Update Profile
exports.updateProfile = async (req, res) => {
  try {
    const { name, branch } = req.body;

    // Validation
    if (!name || !branch) {
      return res.status(400).json({
        message: "Name and branch are required"
      });
    }

    // Update only allowed fields
    const updatedUser = await User.findByIdAndUpdate(
      req.user.id,
      { name, branch },
      { new: true }
    ).select("-password");

    if (!updatedUser) {
      return res.status(404).json({
        message: "User not found"
      });
    }

    res.status(200).json({
      message: "Profile updated successfully",
      user: updatedUser
    });

  } catch (error) {
    console.error("Update profile error:", error);
    res.status(500).json({
      message: "Server error"
    });
  }
};
