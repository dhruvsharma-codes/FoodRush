const User = require("../models/User");
const Order = require("../models/Order");
const Restaurant = require("../models/Restaurant");
const Coupon = require("../models/Coupon");

exports.getDashboardStats = async (req, res) => {
  const [totalUsers, totalOrders, totalRestaurants, revenueData] = await Promise.all([
    User.countDocuments({ role: "customer" }),
    Order.countDocuments(),
    Restaurant.countDocuments({ isActive: true }),
    Order.aggregate([
      { $match: { "payment.status": "paid" } },
      { $group: { _id: null, totalRevenue: { $sum: "$pricing.total" } } },
    ]),
  ]);

  // Orders per day (last 7 days)
  const last7Days = await Order.aggregate([
    { $match: { createdAt: { $gte: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000) } } },
    { $group: { _id: { $dateToString: { format: "%Y-%m-%d", date: "$createdAt" } }, count: { $sum: 1 }, revenue: { $sum: "$pricing.total" } } },
    { $sort: { _id: 1 } },
  ]);

  res.json({
    stats: {
      totalUsers,
      totalOrders,
      totalRestaurants,
      totalRevenue: revenueData[0]?.totalRevenue || 0,
    },
    last7Days,
  });
};

exports.getAllUsers = async (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 20;
  const users = await User.find().select("-password").skip((page - 1) * limit).limit(limit).sort("-createdAt");
  const total = await User.countDocuments();
  res.json({ users, total, page, pages: Math.ceil(total / limit) });
};

exports.getAllOrders = async (req, res) => {
  const { status, page = 1, limit = 20 } = req.query;
  const filter = status ? { status } : {};
  const orders = await Order.find(filter)
    .populate("customer", "name email")
    .populate("restaurant", "name")
    .sort("-createdAt")
    .skip((page - 1) * limit)
    .limit(parseInt(limit));
  res.json({ orders });
};

exports.deleteUser = async (req, res) => {
  await User.findByIdAndDelete(req.params.id);
  res.json({ message: "User deleted." });
};

exports.manageCoupon = async (req, res) => {
  const coupon = await Coupon.create(req.body);
  res.status(201).json({ coupon });
};