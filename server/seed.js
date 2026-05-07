const mongoose = require("mongoose");
require("dotenv").config();

const User = require("./models/User");
const Restaurant = require("./models/Restaurant");
const MenuItem = require("./models/MenuItem");

const seed = async () => {
  await mongoose.connect(process.env.MONGODB_URI);
  console.log("✅ Connected to MongoDB");

  // Verify all users
  await User.updateMany({}, { $set: { isVerified: true } });
  console.log("✅ All users verified");

  // Clear old data + indexes
  await Restaurant.deleteMany({});
  await MenuItem.deleteMany({});
  
  // Drop slug index to avoid conflicts
  try {
    await mongoose.connection.collection("restaurants").dropIndex("slug_1");
    console.log("✅ Old slug index dropped");
  } catch (e) {
    console.log("ℹ️  No slug index to drop");
  }

  const restaurants = await Restaurant.insertMany([
    {
      name: "Burger Barn",
      slug: "burger-barn",
      cuisine: ["Burgers", "Fast Food"],
      rating: 4.5, totalReviews: 320,
      deliveryTime: 25, deliveryFee: 20, minOrder: 150,
      isOpen: true, isActive: true,
      description: "Best burgers in town!",
      address: { street: "MG Road", city: "Bangalore", state: "Karnataka", pincode: "560001" },
      offers: [{ title: "20% OFF above Rs.300", discount: 20, code: "RUSH20" }],
    },
    {
      name: "Pizza Palace",
      slug: "pizza-palace",
      cuisine: ["Pizza", "Italian"],
      rating: 4.3, totalReviews: 210,
      deliveryTime: 35, deliveryFee: 30, minOrder: 200,
      isOpen: true, isActive: true,
      description: "Authentic Italian pizzas.",
      address: { street: "Brigade Road", city: "Bangalore", state: "Karnataka", pincode: "560025" },
    },
    {
      name: "Spice Route",
      slug: "spice-route",
      cuisine: ["Indian", "Biryani"],
      rating: 4.7, totalReviews: 540,
      deliveryTime: 40, deliveryFee: 25, minOrder: 150,
      isOpen: true, isActive: true,
      description: "Authentic Indian flavors.",
      address: { street: "Indiranagar", city: "Bangalore", state: "Karnataka", pincode: "560038" },
    },
    {
      name: "Sushi Stop",
      slug: "sushi-stop",
      cuisine: ["Japanese", "Sushi"],
      rating: 4.6, totalReviews: 180,
      deliveryTime: 45, deliveryFee: 40, minOrder: 300,
      isOpen: false, isActive: true,
      description: "Fresh sushi rolls daily.",
      address: { street: "Koramangala", city: "Bangalore", state: "Karnataka", pincode: "560034" },
    },
    {
      name: "Taco Fiesta",
      slug: "taco-fiesta",
      cuisine: ["Mexican", "Tacos"],
      rating: 4.2, totalReviews: 95,
      deliveryTime: 30, deliveryFee: 20, minOrder: 100,
      isOpen: true, isActive: true,
      description: "Best tacos in the city!",
      address: { street: "Whitefield", city: "Bangalore", state: "Karnataka", pincode: "560066" },
    },
  ]);
  console.log("✅ Restaurants added:", restaurants.length);

  const [burgerBarn, pizzaPalace, spiceRoute] = restaurants;

  await MenuItem.insertMany([
    // Burger Barn
    { restaurant: burgerBarn._id, name: "Classic Smash Burger", description: "Double smash patty, cheddar, secret sauce.", price: 199, discountedPrice: 179, category: "Bestsellers", isVeg: false, isAvailable: true, isBestseller: true, calories: 520, rating: 4.7 },
    { restaurant: burgerBarn._id, name: "Crispy Chicken Burger", description: "Crispy fried chicken, coleslaw, sriracha mayo.", price: 219, category: "Bestsellers", isVeg: false, isAvailable: true, isBestseller: true, calories: 480, rating: 4.6 },
    { restaurant: burgerBarn._id, name: "Paneer Tikka Burger", description: "Spiced paneer tikka, mint chutney.", price: 169, category: "Vegetarian", isVeg: true, isAvailable: true, isBestseller: true, calories: 390, rating: 4.5 },
    { restaurant: burgerBarn._id, name: "Mushroom Swiss Burger", description: "Sauteed mushrooms, Swiss cheese.", price: 179, category: "Vegetarian", isVeg: true, isAvailable: true, calories: 420, rating: 4.4 },
    { restaurant: burgerBarn._id, name: "Loaded Cheese Fries", description: "Crispy fries with nacho cheese sauce.", price: 129, category: "Sides", isVeg: true, isAvailable: true, calories: 380, rating: 4.3 },
    { restaurant: burgerBarn._id, name: "Onion Rings", description: "Golden battered onion rings.", price: 99, category: "Sides", isVeg: true, isAvailable: true, calories: 280, rating: 4.2 },
    { restaurant: burgerBarn._id, name: "Thick Milkshake", description: "Chocolate, vanilla, or strawberry.", price: 149, category: "Drinks", isVeg: true, isAvailable: true, calories: 320, rating: 4.6 },
    { restaurant: burgerBarn._id, name: "Fresh Lemonade", description: "Freshly squeezed with mint.", price: 79, category: "Drinks", isVeg: true, isAvailable: true, calories: 120, rating: 4.4 },

    // Pizza Palace
    { restaurant: pizzaPalace._id, name: "Margherita Pizza", description: "Classic tomato sauce, fresh mozzarella.", price: 299, discountedPrice: 249, category: "Pizzas", isVeg: true, isAvailable: true, isBestseller: true, calories: 620, rating: 4.5 },
    { restaurant: pizzaPalace._id, name: "Pepperoni Pizza", description: "Loaded with pepperoni and cheese.", price: 349, category: "Pizzas", isVeg: false, isAvailable: true, isBestseller: true, calories: 720, rating: 4.7 },
    { restaurant: pizzaPalace._id, name: "BBQ Chicken Pizza", description: "Smoky BBQ sauce, grilled chicken.", price: 379, category: "Pizzas", isVeg: false, isAvailable: true, calories: 680, rating: 4.4 },
    { restaurant: pizzaPalace._id, name: "Garlic Bread", description: "Toasted garlic bread with herb butter.", price: 89, category: "Sides", isVeg: true, isAvailable: true, calories: 220, rating: 4.3 },
    { restaurant: pizzaPalace._id, name: "Pasta Arrabiata", description: "Spicy tomato pasta with fresh herbs.", price: 229, category: "Pasta", isVeg: true, isAvailable: true, calories: 480, rating: 4.2 },

    // Spice Route
    { restaurant: spiceRoute._id, name: "Chicken Biryani", description: "Fragrant basmati rice with tender chicken.", price: 249, category: "Biryani", isVeg: false, isAvailable: true, isBestseller: true, calories: 680, rating: 4.8 },
    { restaurant: spiceRoute._id, name: "Veg Biryani", description: "Aromatic basmati with mixed vegetables.", price: 199, category: "Biryani", isVeg: true, isAvailable: true, calories: 560, rating: 4.5 },
    { restaurant: spiceRoute._id, name: "Butter Chicken", description: "Tender chicken in creamy tomato gravy.", price: 279, category: "Curry", isVeg: false, isAvailable: true, isBestseller: true, calories: 520, rating: 4.7 },
    { restaurant: spiceRoute._id, name: "Dal Makhani", description: "Slow-cooked black lentils in buttery gravy.", price: 179, category: "Curry", isVeg: true, isAvailable: true, calories: 380, rating: 4.6 },
    { restaurant: spiceRoute._id, name: "Garlic Naan", description: "Soft naan with garlic and butter.", price: 49, category: "Breads", isVeg: true, isAvailable: true, calories: 180, rating: 4.4 },
    { restaurant: spiceRoute._id, name: "Mango Lassi", description: "Thick mango yogurt drink.", price: 89, category: "Drinks", isVeg: true, isAvailable: true, calories: 220, rating: 4.7 },
  ]);
  console.log("✅ Menu items added!");

  console.log("\n🎉 Database seeded successfully!");
  console.log("✅ Login ab kaam karega!");
  process.exit(0);
};

seed().catch((err) => {
  console.error("❌ Seed failed:", err.message);
  process.exit(1);
});