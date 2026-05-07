const mongoose = require("mongoose");
require("dotenv").config();
const User = require("./models/User");

const createAdmin = async () => {
  await mongoose.connect(process.env.MONGODB_URI);
  console.log("✅ Connected");

  // Pehle check karo admin exist karta hai kya
  const existing = await User.findOne({ email: "admin@foodrush.com" });
  if (existing) {
    console.log("⚠️  Admin already exists! Updating role...");
    existing.role = "admin";
    existing.isVerified = true;
    await existing.save();
    console.log("✅ Role updated to admin");
    process.exit(0);
  }

  const admin = await User.create({
    name: "Super Admin",
    email: "admin@foodrush.com",
    password: "Admin@123",
    role: "admin",
    isVerified: true,
    phone: "9999999999",
  });

  console.log("✅ Admin created!");
  console.log("📧 Email:", admin.email);
  console.log("🔑 Password: Admin@123");
  process.exit(0);
};

createAdmin().catch((err) => {
  console.error("❌ Failed:", err.message);
  process.exit(1);
});