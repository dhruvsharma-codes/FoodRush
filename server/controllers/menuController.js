const MenuItem = require("../models/MenuItem");

// @GET /api/menu/restaurant/:restaurantId
exports.getMenuByRestaurant = async (req, res) => {
  const { category, isVeg } = req.query;
  const filter = { restaurant: req.params.restaurantId, isAvailable: true };
  if (category) filter.category = category;
  if (isVeg !== undefined) filter.isVeg = isVeg === "true";

  const items = await MenuItem.find(filter).sort({ isBestseller: -1, createdAt: -1 });
  res.json({ items });
};

// @GET /api/menu/:id
exports.getMenuItemById = async (req, res) => {
  const item = await MenuItem.findById(req.params.id).populate("restaurant", "name");
  if (!item) return res.status(404).json({ message: "Menu item not found." });
  res.json({ item });
};

// @POST /api/menu  (Admin only)
exports.createMenuItem = async (req, res) => {
  const item = await MenuItem.create(req.body);
  res.status(201).json({ item });
};

// @PUT /api/menu/:id  (Admin only)
exports.updateMenuItem = async (req, res) => {
  const item = await MenuItem.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
  if (!item) return res.status(404).json({ message: "Menu item not found." });
  res.json({ item });
};

// @DELETE /api/menu/:id  (Admin only)
exports.deleteMenuItem = async (req, res) => {
  await MenuItem.findByIdAndUpdate(req.params.id, { isAvailable: false });
  res.json({ message: "Menu item removed." });
};

// @GET /api/menu/search?q=burger
exports.searchMenuItems = async (req, res) => {
  const { q } = req.query;
  if (!q) return res.status(400).json({ message: "Search query required." });
  const items = await MenuItem.find({
    isAvailable: true,
    $or: [
      { name: { $regex: q, $options: "i" } },
      { description: { $regex: q, $options: "i" } },
      { category: { $regex: q, $options: "i" } },
    ],
  }).populate("restaurant", "name slug");
  res.json({ items });
};