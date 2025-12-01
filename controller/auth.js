const express = require("express");
const router = express.Router();
const userModel = require("../model/user_model");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const generateOTP = require("../utils/generateOTP");
const sendEmail = require("../utils/sendEmail");
const { otpEmailTemplate } = require("../utils/emailTemplate");
const { authMiddleware, requireRole } = require("../middleware/auth");
const { generateAccessToken, generateRefreshToken } = require("../utils/token");

router.get("/me", authMiddleware, async (req, res) => {
  const user = await userModel.findById(req.user.id).select("-hashedPassword");
  res.json({ user });
});

// =============================
// REGISTER

router.post("/register", async (req, res) => {
  try {
    const { name, email, password, address, profileImg } = req.body;

    if (!name || !email || !password)
      return res.status(400).json({ message: "All fields are required" });

    const existingUser = await userModel.findOne({ email: email.toLowerCase() });
    if (existingUser)
      return res.status(409).json({ message: "Email already registered" });

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = new userModel({
      name,
      email: email.toLowerCase(),
      hashedPassword,
      address,
      profileImg,
    });

    await newUser.save();

    res.status(201).json({
      message: "User registered successfully",
      user: {
        id: newUser._id,
        name,
        email,
      },
    });
  } catch (error) {
    res.status(500).json({ message: "Registration failed", error: error.message });
  }
});

// ===================================================
// LOGIN
// ===================================================
router.post("/login", async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password)
    return res.status(400).json({ message: "Email and password required" });

  const user = await userModel.findOne({ email: email.toLowerCase() });

  if (!user)
    return res.status(404).json({ message: "User not found" });

  const isMatch = await bcrypt.compare(password, user.hashedPassword);
  if (!isMatch)
    return res.status(401).json({ message: "Invalid credentials" });

  const token = jwt.sign(
    { id: user._id },
    process.env.JWT_SECRET,
    { expiresIn: "1h" }
  );

  return res.status(200).json({
    message: "Login successful",
    token,
    user: {
      id: user._id,
      name: user.name,
      email: user.email,
    },
  });
});

// ===================================================
// FORGOT PASSWORD → SEND OTP
// ===================================================
router.post("/forgot-password", async (req, res) => {
  try {
    const { email } = req.body;

    const user = await userModel.findOne({ email: email.toLowerCase() });
    if (!user)
      return res.status(404).json({ message: "User not found" });

    const otp = generateOTP();
    user.resetOTP = otp;
    user.resetOTPExpires = Date.now() + 10 * 60 * 1000;
    await user.save();

    const html = otpEmailTemplate(user.name, otp);

    await sendEmail(
      user.email,
      "Your Password Reset OTP",
      `Your OTP is: ${otp}`,
      html
    );

    res.json({ message: "OTP sent to your email" });
  } catch (error) {
    res.status(500).json({ message: "Failed to send OTP", error: error.message });
  }
});

// ===================================================
// VERIFY OTP
// ===================================================
router.post("/verify-otp", async (req, res) => {
  const { email, otp } = req.body;

  const user = await userModel.findOne({ email: email.toLowerCase() });
  if (!user)
    return res.status(404).json({ message: "User not found" });

  if (user.resetOTP !== otp)
    return res.status(400).json({ message: "Invalid OTP" });

  if (user.resetOTPExpires < Date.now())
    return res.status(400).json({ message: "OTP expired" });

  res.json({ message: "OTP verified" });
});

// ===================================================
// RESET PASSWORD
// ===================================================
router.post("/reset-password", async (req, res) => {
  const { email, otp, newPassword } = req.body;

  const user = await userModel.findOne({ email: email.toLowerCase() });
  if (!user)
    return res.status(404).json({ message: "User not found" });

  if (user.resetOTP !== otp)
    return res.status(400).json({ message: "Invalid OTP" });

  if (user.resetOTPExpires < Date.now())
    return res.status(400).json({ message: "OTP expired" });

  user.hashedPassword = await bcrypt.hash(newPassword, 10);
  user.resetOTP = undefined;
  user.resetOTPExpires = undefined;

  await user.save();

  res.json({ message: "Password reset successfully" });
});

module.exports = router;
