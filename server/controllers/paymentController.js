const Order = require("../models/Order");
const crypto = require("crypto");

// ── Razorpay (load only if keys exist) ────────────────────────────────────
let razorpay = null;
if (process.env.RAZORPAY_KEY_ID && process.env.RAZORPAY_KEY_SECRET) {
  const Razorpay = require("razorpay");
  razorpay = new Razorpay({
    key_id: process.env.RAZORPAY_KEY_ID,
    key_secret: process.env.RAZORPAY_KEY_SECRET,
  });
}

// @POST /api/payments/create-order
// Creates a Razorpay order (or mock if keys not set)
exports.createPaymentOrder = async (req, res) => {
  const { orderId } = req.body;

  const order = await Order.findById(orderId);
  if (!order) return res.status(404).json({ message: "Order not found." });
  if (order.customer.toString() !== req.user._id.toString())
    return res.status(403).json({ message: "Not authorized." });

  // If Razorpay keys exist — create real order
  if (razorpay) {
    const rzpOrder = await razorpay.orders.create({
      amount: Math.round(order.pricing.total * 100), // paise
      currency: "INR",
      receipt: order.orderId,
      notes: { orderId: order._id.toString() },
    });
    return res.json({
      rzpOrderId: rzpOrder.id,
      amount: rzpOrder.amount,
      currency: rzpOrder.currency,
      keyId: process.env.RAZORPAY_KEY_ID,
      orderDetails: order,
    });
  }

  // Mock response for development
  res.json({
    rzpOrderId: `mock_${Date.now()}`,
    amount: order.pricing.total * 100,
    currency: "INR",
    keyId: "mock_key",
    mock: true,
    orderDetails: order,
  });
};

// @POST /api/payments/verify
// Verifies Razorpay payment signature & marks order as paid
exports.verifyPayment = async (req, res) => {
  const { orderId, rzpOrderId, rzpPaymentId, rzpSignature, mock } = req.body;

  // Mock verification for development
  if (mock || !process.env.RAZORPAY_KEY_SECRET) {
    const order = await Order.findByIdAndUpdate(
      orderId,
      {
        "payment.status": "paid",
        "payment.transactionId": rzpPaymentId || `mock_txn_${Date.now()}`,
        status: "confirmed",
      },
      { new: true }
    );
    return res.json({ success: true, order });
  }

  // Real signature verification
  const body = rzpOrderId + "|" + rzpPaymentId;
  const expectedSignature = crypto
    .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET)
    .update(body)
    .digest("hex");

  if (expectedSignature !== rzpSignature)
    return res.status(400).json({ success: false, message: "Invalid payment signature." });

  const order = await Order.findByIdAndUpdate(
    orderId,
    {
      "payment.status": "paid",
      "payment.transactionId": rzpPaymentId,
      status: "confirmed",
    },
    { new: true }
  );

  res.json({ success: true, order });
};

// @POST /api/payments/refund
// Initiates refund for cancelled order (Admin only)
exports.initiateRefund = async (req, res) => {
  const { orderId } = req.body;

  const order = await Order.findById(orderId);
  if (!order) return res.status(404).json({ message: "Order not found." });
  if (order.status !== "cancelled")
    return res.status(400).json({ message: "Only cancelled orders can be refunded." });

  if (razorpay && order.payment.transactionId && !order.payment.transactionId.startsWith("mock")) {
    await razorpay.payments.refund(order.payment.transactionId, {
      amount: Math.round(order.pricing.total * 100),
    });
  }

  order.payment.status = "refunded";
  await order.save();

  res.json({ success: true, message: "Refund initiated.", order });
};

// @GET /api/payments/status/:orderId
exports.getPaymentStatus = async (req, res) => {
  const order = await Order.findById(req.params.orderId).select("payment pricing orderId");
  if (!order) return res.status(404).json({ message: "Order not found." });
  res.json({ payment: order.payment, total: order.pricing.total, orderId: order.orderId });
};