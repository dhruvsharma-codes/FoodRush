const User = require("../models/User");
const crypto = require("crypto");
const { generateAccessToken, generateRefreshToken } = require("../utils/generateToken");
const { sendVerificationEmail, sendResetPasswordEmail } = require("../services/emailService");

// @POST /api/auth/register
exports.register = async (req, res) => {
  const { name, email, password, phone } = req.body;

  const exists = await User.findOne({ email });
  if (exists) return res.status(400).json({ message: "Email already registered." });

  const verifyToken = crypto.randomBytes(32).toString("hex");
  const user = await User.create({
    name, email, password, phone,
      isVerified: process.env.NODE_ENV === "development" ? true : false,
    emailVerificationToken: crypto.createHash("sha256").update(verifyToken).digest("hex"),
    emailVerificationExpire: Date.now() + 24 * 60 * 60 * 1000,
  });

  await sendVerificationEmail(user.email, verifyToken);

  res.status(201).json({ message: "Registration successful! Please verify your email." });
};

// @POST /api/auth/verify-email
exports.verifyEmail = async (req, res) => {
  const hashed = crypto.createHash("sha256").update(req.params.token).digest("hex");
  const user = await User.findOne({
    emailVerificationToken: hashed,
    emailVerificationExpire: { $gt: Date.now() },
  });

  if (!user) return res.status(400).json({ message: "Invalid or expired token." });

  user.isVerified = true;
  user.emailVerificationToken = undefined;
  user.emailVerificationExpire = undefined;
  await user.save();

  res.json({ message: "Email verified! You can now login." });
};

// @POST /api/auth/login
exports.login = async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email }).select("+password +refreshToken");
  if (!user || !(await user.comparePassword(password)))
    return res.status(401).json({ message: "Invalid email or password." });

  if (!user.isVerified)
    return res.status(401).json({ message: "Please verify your email first." });

  const accessToken = generateAccessToken(user._id, user.role);
  const refreshToken = generateRefreshToken(user._id);

  user.refreshToken = refreshToken;
  await user.save();

  res.cookie("refreshToken", refreshToken, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    maxAge: 7 * 24 * 60 * 60 * 1000,
  });

  const { password: _, refreshToken: __, ...userData } = user.toObject();
  res.json({ accessToken, user: userData });
};

// @POST /api/auth/refresh
exports.refreshToken = async (req, res) => {
  const { refreshToken } = req.cookies;
  if (!refreshToken) return res.status(401).json({ message: "No refresh token." });

  const jwt = require("jsonwebtoken");
  const decoded = jwt.verify(refreshToken, process.env.JWT_REFRESH_SECRET);
  const user = await User.findById(decoded.id).select("+refreshToken");

  if (!user || user.refreshToken !== refreshToken)
    return res.status(401).json({ message: "Invalid refresh token." });

  const accessToken = generateAccessToken(user._id, user.role);
  res.json({ accessToken });
};

// @POST /api/auth/logout
exports.logout = async (req, res) => {
  const { refreshToken } = req.cookies;
  if (refreshToken) {
    const user = await User.findOne({ refreshToken }).select("+refreshToken");
    if (user) { user.refreshToken = undefined; await user.save(); }
  }
  res.clearCookie("refreshToken");
  res.json({ message: "Logged out successfully." });
};

// @POST /api/auth/forgot-password
exports.forgotPassword = async (req, res) => {
  const user = await User.findOne({ email: req.body.email });
  if (!user) return res.status(404).json({ message: "User not found." });

  const resetToken = crypto.randomBytes(32).toString("hex");
  user.resetPasswordToken = crypto.createHash("sha256").update(resetToken).digest("hex");
  user.resetPasswordExpire = Date.now() + 60 * 60 * 1000; // 1 hour
  await user.save();

  await sendResetPasswordEmail(user.email, resetToken);
  res.json({ message: "Password reset email sent." });
};

// @PUT /api/auth/reset-password/:token
exports.resetPassword = async (req, res) => {
  const hashed = crypto.createHash("sha256").update(req.params.token).digest("hex");
  const user = await User.findOne({
    resetPasswordToken: hashed,
    resetPasswordExpire: { $gt: Date.now() },
  });

  if (!user) return res.status(400).json({ message: "Invalid or expired token." });

  user.password = req.body.password;
  user.resetPasswordToken = undefined;
  user.resetPasswordExpire = undefined;
  await user.save();

  res.json({ message: "Password reset successful!" });
};