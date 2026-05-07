const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

const addressSchema = new mongoose.Schema({
  label: { type: String, default: "Home" },
  street: String,
  city: String,
  state: String,
  pincode: String,
  coordinates: { lat: Number, lng: Number },
});

const userSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  email: { type: String, required: true, unique: true, lowercase: true },
  password: { type: String, select: false },
  phone: { type: String },
  avatar: { type: String, default: "" },
  role: { type: String, enum: ["customer", "admin", "delivery"], default: "customer" },
  isVerified: { type: Boolean, default: false },
  googleId: { type: String },
  addresses: [addressSchema],
  favorites: [{ type: mongoose.Schema.Types.ObjectId, ref: "Restaurant" }],
  loyaltyPoints: { type: Number, default: 0 },
  refreshToken: { type: String, select: false },
  resetPasswordToken: String,
  resetPasswordExpire: Date,
  emailVerificationToken: String,
  emailVerificationExpire: Date,
}, { timestamps: true });

// ✅ No next() — works with Mongoose 7+
userSchema.pre("save", async function () {
  if (!this.isModified("password")) return;
  this.password = await bcrypt.hash(this.password, 12);
});

userSchema.methods.comparePassword = async function (entered) {
  return await bcrypt.compare(entered, this.password);
};

module.exports = mongoose.model("User", userSchema);