// const express = require("express");
// const router = express.Router();
// const { protect } = require("../middlewares/authMiddleware");

// // Get my profile
// router.get("/profile", protect, async (req, res) => {
//   res.json({ user: req.user });
// });

// // Update my profile
// router.put("/profile", protect, async (req, res) => {
//   const User = require("../models/User");
//   const updated = await User.findByIdAndUpdate(req.user._id, req.body, { new: true, runValidators: true });
//   res.json({ user: updated });
// });

// module.exports = router;





const express = require("express");
const router = express.Router();
const {
  getProfile,
  updateProfile,
  changePassword,
  addAddress,
  updateAddress,
  deleteAddress,
  toggleFavorite,
  getFavorites,
} = require("../controllers/userController");
const { protect } = require("../middlewares/authMiddleware");

router.use(protect); // All user routes need auth

router.get("/profile", getProfile);
router.put("/profile", updateProfile);
router.put("/change-password", changePassword);

router.get("/addresses", (req, res) => res.json({ addresses: req.user.addresses }));
router.post("/addresses", addAddress);
router.put("/addresses/:addressId", updateAddress);
router.delete("/addresses/:addressId", deleteAddress);

router.get("/favorites", getFavorites);
router.post("/favorites/:restaurantId", toggleFavorite);

module.exports = router;