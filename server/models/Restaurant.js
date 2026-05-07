const mongoose = require("mongoose");

const restaurantSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  slug: { type: String, unique: true, sparse: true },
  owner: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  description: String,
  cuisine: [String],
  image: String,
  coverImage: String,
  address: {
    street: String,
    city: String,
    state: String,
    pincode: String,
    coordinates: { lat: Number, lng: Number },
  },
  phone: String,
  email: String,
  openingHours: {
    open: { type: String, default: "09:00" },
    close: { type: String, default: "23:00" },
  },
  isOpen: { type: Boolean, default: true },
  rating: { type: Number, default: 0, min: 0, max: 5 },
  totalReviews: { type: Number, default: 0 },
  deliveryTime: { type: Number, default: 30 }, // minutes
  minOrder: { type: Number, default: 100 },
  deliveryFee: { type: Number, default: 30 },
  offers: [{ title: String, discount: Number, code: String }],
  isActive: { type: Boolean, default: true },
}, { timestamps: true });

module.exports = mongoose.model("Restaurant", restaurantSchema);