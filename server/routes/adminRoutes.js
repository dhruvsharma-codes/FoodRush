const express = require("express");
const router = express.Router();
const { protect } = require("../middlewares/authMiddleware");
const { authorize } = require("../middlewares/roleMiddleware");
const {
  getDashboardStats, getAllUsers, getAllOrders,
  manageCoupon, deleteUser
} = require("../controllers/adminController");

router.use(protect, authorize("admin")); // Admin only

router.get("/stats", getDashboardStats);
router.get("/users", getAllUsers);
router.get("/orders", getAllOrders);
router.delete("/users/:id", deleteUser);
router.post("/coupons", manageCoupon);

module.exports = router;