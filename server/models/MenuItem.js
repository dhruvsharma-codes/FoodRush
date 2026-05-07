const mongoose = require("mongoose");

const menuItemSchema = new mongoose.Schema({
  restaurant: { type: mongoose.Schema.Types.ObjectId, ref: "Restaurant", required: true },
  name: { type: String, required: true },
  description: String,
  price: { type: Number, required: true },
  discountedPrice: Number,
  category: { type: String, required: true },
  image: String,
  isVeg: { type: Boolean, default: true },
  isAvailable: { type: Boolean, default: true },
  ingredients: [String],
  allergens: [String],
  calories: Number,
  rating: { type: Number, default: 0 },
  isBestseller: { type: Boolean, default: false },
  addons: [{
    name: String,
    options: [{ label: String, price: Number }],
  }],
}, { timestamps: true });

module.exports = mongoose.model("MenuItem", menuItemSchema);