// const express = require("express");
// const router = express.Router();
// const { protect } = require("../middlewares/authMiddleware");
// const { authorize } = require("../middlewares/roleMiddleware");
// const {
//   placeOrder, getMyOrders, getOrderById,
//   updateOrderStatus, cancelOrder
// } = require("../controllers/orderController");

// router.use(protect); // All order routes are protected

// router.post("/", placeOrder);
// router.get("/my", getMyOrders);
// router.get("/:id", getOrderById);
// router.put("/:id/status", authorize("admin", "delivery"), updateOrderStatus);
// router.put("/:id/cancel", cancelOrder);

// module.exports = router;







const express = require("express");
const router = express.Router();
const {
  placeOrder,
  getMyOrders,
  getOrderById,
  updateOrderStatus,
  cancelOrder,
  downloadInvoice,
  addReview,
} = require("../controllers/orderController");
const { protect } = require("../middlewares/authMiddleware");
const { authorize } = require("../middlewares/roleMiddleware");

router.use(protect); // All order routes protected

router.post("/", placeOrder);
router.get("/my", getMyOrders);
router.get("/:id", getOrderById);
router.put("/:id/status", authorize("admin", "delivery"), updateOrderStatus);
router.put("/:id/cancel", cancelOrder);
router.get("/:id/invoice", downloadInvoice);
router.post("/:id/review", addReview);

module.exports = router;