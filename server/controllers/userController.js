const User = require("../models/User");

// @GET /api/users/profile
exports.getProfile = async (req, res) => {
  res.json({ user: req.user });
};

// @PUT /api/users/profile
exports.updateProfile = async (req, res) => {
  const allowed = ["name", "phone", "avatar"];
  const updates = {};
  allowed.forEach((key) => { if (req.body[key] !== undefined) updates[key] = req.body[key]; });

  const user = await User.findByIdAndUpdate(req.user._id, updates, { new: true, runValidators: true });
  res.json({ user });
};

// @PUT /api/users/change-password
exports.changePassword = async (req, res) => {
  const { currentPassword, newPassword } = req.body;
  const user = await User.findById(req.user._id).select("+password");

  const isMatch = await user.comparePassword(currentPassword);
  if (!isMatch) return res.status(400).json({ message: "Current password is incorrect." });

  user.password = newPassword;
  await user.save();
  res.json({ message: "Password changed successfully." });
};

// @POST /api/users/addresses
exports.addAddress = async (req, res) => {
  const user = await User.findById(req.user._id);
  user.addresses.push(req.body);
  await user.save();
  res.status(201).json({ addresses: user.addresses });
};

// @PUT /api/users/addresses/:addressId
exports.updateAddress = async (req, res) => {
  const user = await User.findById(req.user._id);
  const addr = user.addresses.id(req.params.addressId);
  if (!addr) return res.status(404).json({ message: "Address not found." });
  Object.assign(addr, req.body);
  await user.save();
  res.json({ addresses: user.addresses });
};

// @DELETE /api/users/addresses/:addressId
exports.deleteAddress = async (req, res) => {
  const user = await User.findById(req.user._id);
  user.addresses = user.addresses.filter((a) => a._id.toString() !== req.params.addressId);
  await user.save();
  res.json({ addresses: user.addresses });
};

// @POST /api/users/favorites/:restaurantId
exports.toggleFavorite = async (req, res) => {
  const user = await User.findById(req.user._id);
  const rid = req.params.restaurantId;
  const isFav = user.favorites.map(String).includes(rid);

  if (isFav) {
    user.favorites = user.favorites.filter((f) => f.toString() !== rid);
  } else {
    user.favorites.push(rid);
  }
  await user.save();
  res.json({ favorites: user.favorites, added: !isFav });
};

// @GET /api/users/favorites
exports.getFavorites = async (req, res) => {
  const user = await User.findById(req.user._id).populate("favorites", "name image cuisine rating deliveryTime");
  res.json({ favorites: user.favorites });
};