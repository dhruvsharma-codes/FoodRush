const Restaurant = require("../models/Restaurant");
const slugify = require("slugify");

// @GET /api/restaurants
exports.getAllRestaurants = async (req, res) => {
  const { cuisine, rating, search, sort } = req.query;

  const filter = { isActive: true };
  if (cuisine) filter.cuisine = { $in: [cuisine] };
  if (rating) filter.rating = { $gte: parseFloat(rating) };
  if (search) filter.name = { $regex: search, $options: "i" };

  const sortOption =
    sort === "rating" ? { rating: -1 }
    : sort === "delivery" ? { deliveryTime: 1 }
    : { createdAt: -1 };

  const restaurants = await Restaurant.find(filter).sort(sortOption);
  res.json({ restaurants });
};

// @GET /api/restaurants/:id
exports.getRestaurantById = async (req, res) => {
  const restaurant = await Restaurant.findById(req.params.id);
  if (!restaurant) return res.status(404).json({ message: "Restaurant not found." });
  res.json({ restaurant });
};

// @POST /api/restaurants  (Admin only)
exports.createRestaurant = async (req, res) => {
  const { name } = req.body;
  const slug = slugify(name, { lower: true, strict: true });
  const restaurant = await Restaurant.create({ ...req.body, slug });
  res.status(201).json({ restaurant });
};

// @PUT /api/restaurants/:id  (Admin only)
exports.updateRestaurant = async (req, res) => {
  const restaurant = await Restaurant.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true, runValidators: true }
  );
  if (!restaurant) return res.status(404).json({ message: "Restaurant not found." });
  res.json({ restaurant });
};

// @DELETE /api/restaurants/:id  (Admin only)
exports.deleteRestaurant = async (req, res) => {
  await Restaurant.findByIdAndUpdate(req.params.id, { isActive: false });
  res.json({ message: "Restaurant deactivated." });
};

// @PUT /api/restaurants/:id/toggle  (Admin only)
exports.toggleRestaurantStatus = async (req, res) => {
  const restaurant = await Restaurant.findById(req.params.id);
  if (!restaurant) return res.status(404).json({ message: "Restaurant not found." });
  restaurant.isOpen = !restaurant.isOpen;
  await restaurant.save();
  res.json({ message: `Restaurant is now ${restaurant.isOpen ? "open" : "closed"}.`, restaurant });
};