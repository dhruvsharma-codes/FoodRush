



// const Order = require("../models/Order");
// const MenuItem = require("../models/MenuItem");
// const Coupon = require("../models/Coupon");
// const User = require("../models/User");
// const path = require("path");
// const { sendOrderConfirmation } = require("../services/emailService");
// const { emitOrderUpdate } = require("../services/socketService");
// const { generateInvoice } = require("../utils/generateInvoice");

// // @POST /api/orders
// exports.placeOrder = async (req, res) => {
//   const { restaurantId, items, deliveryAddress, paymentMethod, couponCode } = req.body;

//   let subtotal = 0;
//   const orderItems = [];

//   for (const item of items) {
//     const menuItem = await MenuItem.findById(item.menuItemId);
//     if (!menuItem) return res.status(404).json({ message: `Item not found: ${item.menuItemId}` });
//     const price = menuItem.discountedPrice || menuItem.price;
//     subtotal += price * item.quantity;
//     orderItems.push({
//       menuItem: menuItem._id,
//       name: menuItem.name,
//       price,
//       quantity: item.quantity,
//     });
//   }

//   const deliveryFee = 30;
//   const tax = Math.round(subtotal * 0.05);
//   let discount = 0;

//   if (couponCode) {
//     const coupon = await Coupon.findOne({
//       code: couponCode.toUpperCase(),
//       isActive: true,
//       validTill: { $gte: new Date() },
//     });
//     if (coupon && subtotal >= coupon.minOrderValue) {
//       discount = coupon.discountType === "percentage"
//         ? Math.min((subtotal * coupon.discountValue) / 100, coupon.maxDiscount || Infinity)
//         : coupon.discountValue;
//       coupon.usedCount++;
//       await coupon.save();
//     }
//   }

//   const total = subtotal + deliveryFee + tax - discount;

//   const order = await Order.create({
//     customer: req.user._id,
//     restaurant: restaurantId,
//     items: orderItems,
//     deliveryAddress,
//     payment: { method: paymentMethod || "online" },
//     pricing: { subtotal, deliveryFee, tax, discount, total },
//     estimatedDelivery: new Date(Date.now() + 40 * 60 * 1000),
//     coupon: couponCode ? { code: couponCode.toUpperCase(), discount } : undefined,
//   });

//   // Add loyalty points (1 point per ₹10 spent)
//   await User.findByIdAndUpdate(req.user._id, {
//     $inc: { loyaltyPoints: Math.floor(total / 10) },
//   });

//   await sendOrderConfirmation(req.user.email, order);
//   emitOrderUpdate(order._id.toString(), { status: "placed", order });

//   res.status(201).json({ success: true, order });
// };

// // @GET /api/orders/my
// exports.getMyOrders = async (req, res) => {
//   const { status, page = 1, limit = 10 } = req.query;
//   const filter = { customer: req.user._id };
//   if (status) filter.status = status;

//   const orders = await Order.find(filter)
//     .populate("restaurant", "name image")
//     .sort("-createdAt")
//     .skip((page - 1) * limit)
//     .limit(parseInt(limit));

//   const total = await Order.countDocuments(filter);
//   res.json({ orders, total, page: parseInt(page), pages: Math.ceil(total / limit) });
// };

// // @GET /api/orders/:id
// exports.getOrderById = async (req, res) => {
//   const order = await Order.findById(req.params.id)
//     .populate("restaurant", "name image phone address")
//     .populate("customer", "name email phone")
//     .populate("deliveryPartner", "name phone");

//   if (!order) return res.status(404).json({ message: "Order not found." });

//   // Only customer, admin, or assigned delivery partner can view
//   const isOwner = order.customer._id.toString() === req.user._id.toString();
//   const isAdmin = req.user.role === "admin";
//   const isDelivery = order.deliveryPartner?.toString() === req.user._id.toString();

//   if (!isOwner && !isAdmin && !isDelivery)
//     return res.status(403).json({ message: "Not authorized." });

//   res.json({ order });
// };

// // @PUT /api/orders/:id/status  (Admin / Delivery)
// exports.updateOrderStatus = async (req, res) => {
//   const { status } = req.body;
//   const validStatuses = ["confirmed", "preparing", "out_for_delivery", "delivered", "cancelled"];
//   if (!validStatuses.includes(status))
//     return res.status(400).json({ message: "Invalid status." });

//   const order = await Order.findByIdAndUpdate(
//     req.params.id,
//     {
//       status,
//       ...(status === "delivered" ? { deliveredAt: new Date() } : {}),
//     },
//     { new: true }
//   ).populate("customer", "name email");

//   emitOrderUpdate(order._id.toString(), { status, order });
//   res.json({ success: true, order });
// };

// // @PUT /api/orders/:id/cancel
// exports.cancelOrder = async (req, res) => {
//   const order = await Order.findById(req.params.id);
//   if (!order) return res.status(404).json({ message: "Order not found." });

//   const isOwner = order.customer.toString() === req.user._id.toString();
//   if (!isOwner && req.user.role !== "admin")
//     return res.status(403).json({ message: "Not authorized." });

//   if (!["placed", "confirmed"].includes(order.status))
//     return res.status(400).json({ message: "Order cannot be cancelled at this stage." });

//   order.status = "cancelled";
//   order.cancellationReason = req.body.reason || "Customer request";
//   await order.save();

//   emitOrderUpdate(order._id.toString(), { status: "cancelled" });
//   res.json({ success: true, order });
// };

// // @GET /api/orders/:id/invoice
// exports.downloadInvoice = async (req, res) => {
//   const order = await Order.findById(req.params.id)
//     .populate("customer", "name email")
//     .populate("restaurant", "name");

//   if (!order) return res.status(404).json({ message: "Order not found." });

//   const isOwner = order.customer._id.toString() === req.user._id.toString();
//   if (!isOwner && req.user.role !== "admin")
//     return res.status(403).json({ message: "Not authorized." });

//   const { fileName, filePath } = await generateInvoice(order);

//   res.download(filePath, fileName, (err) => {
//     if (err) res.status(500).json({ message: "Invoice generation failed." });
//   });
// };

// // @POST /api/orders/:id/review
// exports.addReview = async (req, res) => {
//   const { rating, review } = req.body;
//   const order = await Order.findById(req.params.id);

//   if (!order) return res.status(404).json({ message: "Order not found." });
//   if (order.customer.toString() !== req.user._id.toString())
//     return res.status(403).json({ message: "Not authorized." });
//   if (order.status !== "delivered")
//     return res.status(400).json({ message: "Can only review delivered orders." });

//   order.rating = rating;
//   order.review = review;
//   await order.save();

//   res.json({ success: true, message: "Review submitted." });
// };

















const Order = require("../models/Order");
const MenuItem = require("../models/MenuItem");
const Coupon = require("../models/Coupon");
const User = require("../models/User");
const { sendOrderConfirmation } = require("../services/emailService");
const { emitOrderUpdate } = require("../services/socketService");
const { generateInvoice } = require("../utils/generateInvoice");

// @POST /api/orders
exports.placeOrder = async (req, res) => {
  const { restaurantId, items, deliveryAddress, paymentMethod, couponCode } = req.body;

  let subtotal = 0;
  const orderItems = [];

  for (const item of items) {
    const menuItem = await MenuItem.findById(item.menuItemId);
    if (!menuItem) return res.status(404).json({ message: `Item not found: ${item.menuItemId}` });
    const price = menuItem.discountedPrice || menuItem.price;
    subtotal += price * item.quantity;
    orderItems.push({
      menuItem: menuItem._id,
      name:     menuItem.name,
      price,
      quantity: item.quantity,
    });
  }

  const deliveryFee = 30;
  const tax         = Math.round(subtotal * 0.05);
  let   discount    = 0;

  // Apply coupon
  if (couponCode) {
    const coupon = await Coupon.findOne({
      code:     couponCode.toUpperCase(),
      isActive: true,
      validTill: { $gte: new Date() },
    });
    if (coupon && subtotal >= coupon.minOrderValue) {
      discount = coupon.discountType === "percentage"
        ? Math.min((subtotal * coupon.discountValue) / 100, coupon.maxDiscount || Infinity)
        : coupon.discountValue;
      coupon.usedCount++;
      await coupon.save();
    }
  }

  const total = subtotal + deliveryFee + tax - discount;

  // Create order
  const order = await Order.create({
    customer:         req.user._id,
    restaurant:       restaurantId,
    items:            orderItems,
    deliveryAddress,
    payment:          { method: paymentMethod || "online" },
    pricing:          { subtotal, deliveryFee, tax, discount, total },
    estimatedDelivery: new Date(Date.now() + 40 * 60 * 1000),
    coupon:           couponCode ? { code: couponCode.toUpperCase(), discount } : undefined,
  });

  // Populate restaurant name for email
  await order.populate("restaurant", "name");

  // Add loyalty points (1 point per ₹10)
  await User.findByIdAndUpdate(req.user._id, {
    $inc: { loyaltyPoints: Math.floor(total / 10) },
  });

  // Emit socket event
  emitOrderUpdate(order._id.toString(), { status: "placed", order });

  // Send confirmation email with invoice PDF (async — don't block response)
  sendOrderConfirmation(req.user.email, order).catch((err) =>
    console.error("Email send failed:", err.message)
  );

  res.status(201).json({ success: true, order });
};

// @GET /api/orders/my
exports.getMyOrders = async (req, res) => {
  const { status, page = 1, limit = 10 } = req.query;
  const filter = { customer: req.user._id };
  if (status) filter.status = status;

  const orders = await Order.find(filter)
    .populate("restaurant", "name image")
    .sort("-createdAt")
    .skip((page - 1) * limit)
    .limit(parseInt(limit));

  const total = await Order.countDocuments(filter);
  res.json({ orders, total, page: parseInt(page), pages: Math.ceil(total / limit) });
};

// @GET /api/orders/:id
exports.getOrderById = async (req, res) => {
  const order = await Order.findById(req.params.id)
    .populate("restaurant",      "name image phone address")
    .populate("customer",        "name email phone")
    .populate("deliveryPartner", "name phone");

  if (!order) return res.status(404).json({ message: "Order not found." });

  const isOwner   = order.customer._id.toString() === req.user._id.toString();
  const isAdmin   = req.user.role === "admin";
  const isDelivery = order.deliveryPartner?.toString() === req.user._id.toString();

  if (!isOwner && !isAdmin && !isDelivery)
    return res.status(403).json({ message: "Not authorized." });

  res.json({ order });
};

// @PUT /api/orders/:id/status  (Admin / Delivery)
exports.updateOrderStatus = async (req, res) => {
  const { status } = req.body;
  const validStatuses = ["confirmed", "preparing", "out_for_delivery", "delivered", "cancelled"];
  if (!validStatuses.includes(status))
    return res.status(400).json({ message: "Invalid status." });

  const order = await Order.findByIdAndUpdate(
    req.params.id,
    {
      status,
      ...(status === "delivered" ? { deliveredAt: new Date() } : {}),
    },
    { new: true }
  ).populate("customer", "name email");

  emitOrderUpdate(order._id.toString(), { status, order });
  res.json({ success: true, order });
};

// @PUT /api/orders/:id/cancel
exports.cancelOrder = async (req, res) => {
  const order = await Order.findById(req.params.id);
  if (!order) return res.status(404).json({ message: "Order not found." });

  const isOwner = order.customer.toString() === req.user._id.toString();
  if (!isOwner && req.user.role !== "admin")
    return res.status(403).json({ message: "Not authorized." });

  if (!["placed", "confirmed"].includes(order.status))
    return res.status(400).json({ message: "Order cannot be cancelled at this stage." });

  order.status             = "cancelled";
  order.cancellationReason = req.body.reason || "Customer request";
  await order.save();

  emitOrderUpdate(order._id.toString(), { status: "cancelled" });
  res.json({ success: true, order });
};

// @GET /api/orders/:id/invoice
exports.downloadInvoice = async (req, res) => {
  const order = await Order.findById(req.params.id)
    .populate("customer",   "name email")
    .populate("restaurant", "name");

  if (!order) return res.status(404).json({ message: "Order not found." });

  const isOwner = order.customer._id.toString() === req.user._id.toString();
  if (!isOwner && req.user.role !== "admin")
    return res.status(403).json({ message: "Not authorized." });

  try {
    const { fileName, filePath } = await generateInvoice(order);
    res.download(filePath, fileName, (err) => {
      if (err) res.status(500).json({ message: "Invoice download failed." });
    });
  } catch (err) {
    res.status(500).json({ message: "Invoice generation failed.", error: err.message });
  }
};

// @POST /api/orders/:id/review
exports.addReview = async (req, res) => {
  const { rating, review } = req.body;
  const order = await Order.findById(req.params.id);

  if (!order) return res.status(404).json({ message: "Order not found." });
  if (order.customer.toString() !== req.user._id.toString())
    return res.status(403).json({ message: "Not authorized." });
  if (order.status !== "delivered")
    return res.status(400).json({ message: "Can only review delivered orders." });

  order.rating = rating;
  order.review = review;
  await order.save();

  res.json({ success: true, message: "Review submitted." });
};