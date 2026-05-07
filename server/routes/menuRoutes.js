// const express = require("express");
// const router = express.Router();
// const MenuItem = require("../models/MenuItem");

// // Get menu by restaurant
// router.get("/restaurant/:restaurantId", async (req, res) => {
//   const items = await MenuItem.find({ restaurant: req.params.restaurantId, isAvailable: true });
//   res.json({ items });
// });

// module.exports = router;






const express = require("express");
const router = express.Router();
const {
  getMenuByRestaurant,
  getMenuItemById,
  createMenuItem,
  updateMenuItem,
  deleteMenuItem,
  searchMenuItems,
} = require("../controllers/menuController");
const { protect } = require("../middlewares/authMiddleware");
const { authorize } = require("../middlewares/roleMiddleware");

// Public routes
router.get("/search", searchMenuItems);
router.get("/restaurant/:restaurantId", getMenuByRestaurant);
router.get("/:id", getMenuItemById);

// Admin only
router.post("/", protect, authorize("admin"), createMenuItem);
router.put("/:id", protect, authorize("admin"), updateMenuItem);
router.delete("/:id", protect, authorize("admin"), deleteMenuItem);

module.exports = router;