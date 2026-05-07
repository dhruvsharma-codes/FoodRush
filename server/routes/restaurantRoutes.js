// const express = require("express");
// const router = express.Router();
// const Restaurant = require("../models/Restaurant");

// // Get all restaurants
// router.get("/", async (req, res) => {
//   const restaurants = await Restaurant.find({ isActive: true });
//   res.json({ restaurants });
// });

// // Get single restaurant
// router.get("/:id", async (req, res) => {
//   const restaurant = await Restaurant.findById(req.params.id);
//   if (!restaurant) return res.status(404).json({ message: "Restaurant not found." });
//   res.json({ restaurant });
// });

// module.exports = router;







const express = require("express");
const router = express.Router();
const {
  getAllRestaurants,
  getRestaurantById,
  createRestaurant,
  updateRestaurant,
  deleteRestaurant,
  toggleRestaurantStatus,
} = require("../controllers/restaurantController");
const { protect } = require("../middlewares/authMiddleware");
const { authorize } = require("../middlewares/roleMiddleware");

// Public routes
router.get("/", getAllRestaurants);
router.get("/:id", getRestaurantById);

// Admin only routes
router.post("/", protect, authorize("admin"), createRestaurant);
router.put("/:id", protect, authorize("admin"), updateRestaurant);
router.delete("/:id", protect, authorize("admin"), deleteRestaurant);
router.put("/:id/toggle", protect, authorize("admin"), toggleRestaurantStatus);

module.exports = router;