// const express = require("express");
// const router = express.Router();
// const { protect } = require("../middlewares/authMiddleware");

// // Mock payment verify (replace with real Razorpay/Stripe later)
// router.post("/verify", protect, async (req, res) => {
//   const Order = require("../models/Order");
//   const { orderId, transactionId } = req.body;
//   const order = await Order.findByIdAndUpdate(
//     orderId,
//     { "payment.status": "paid", "payment.transactionId": transactionId },
//     { new: true }
//   );
//   res.json({ success: true, order });
// });

// module.exports = router;







const express = require("express");
const router = express.Router();
const {
  createPaymentOrder,
  verifyPayment,
  initiateRefund,
  getPaymentStatus,
} = require("../controllers/paymentController");
const { protect } = require("../middlewares/authMiddleware");
const { authorize } = require("../middlewares/roleMiddleware");

router.use(protect); // All payment routes need auth

router.post("/create-order", createPaymentOrder);
router.post("/verify", verifyPayment);
router.get("/status/:orderId", getPaymentStatus);
router.post("/refund", authorize("admin"), initiateRefund);

module.exports = router;