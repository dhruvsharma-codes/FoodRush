// const mongoose = require("mongoose");

// const orderItemSchema = new mongoose.Schema({
//   menuItem: { type: mongoose.Schema.Types.ObjectId, ref: "MenuItem" },
//   name: String,
//   price: Number,
//   quantity: Number,
//   addons: [{ label: String, price: Number }],
// });

// const orderSchema = new mongoose.Schema({
//   orderId: { type: String, unique: true },
//   customer: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
//   restaurant: { type: mongoose.Schema.Types.ObjectId, ref: "Restaurant", required: true },
//   deliveryPartner: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
//   items: [orderItemSchema],
//   status: {
//     type: String,
//     enum: ["placed", "confirmed", "preparing", "out_for_delivery", "delivered", "cancelled"],
//     default: "placed",
//   },
//   deliveryAddress: {
//     street: String,
//     city: String,
//     state: String,
//     pincode: String,
//     coordinates: { lat: Number, lng: Number },
//   },
//   pricing: {
//     subtotal: Number,
//     deliveryFee: Number,
//     tax: Number,
//     discount: Number,
//     total: Number,
//   },
//   payment: {
//     method: { type: String, enum: ["online", "cod"], default: "online" },
//     status: { type: String, enum: ["pending", "paid", "failed", "refunded"], default: "pending" },
//     transactionId: String,
//   },
//   coupon: { code: String, discount: Number },
//   estimatedDelivery: Date,
//   deliveredAt: Date,
//   rating: Number,
//   review: String,
//   invoiceUrl: String,
//   cancellationReason: String,
// }, { timestamps: true });

// // Auto-generate orderId
// orderSchema.pre("save", function (next) {
//   if (!this.orderId) {
//     this.orderId = "ORD-" + Date.now() + "-" + Math.random().toString(36).substr(2, 5).toUpperCase();
//   }
//   next();
// });

// module.exports = mongoose.model("Order", orderSchema);






const mongoose = require("mongoose");

const orderItemSchema = new mongoose.Schema({
  menuItem: { type: mongoose.Schema.Types.ObjectId, ref: "MenuItem" },
  name: String,
  price: Number,
  quantity: Number,
  addons: [{ label: String, price: Number }],
});

const orderSchema = new mongoose.Schema(
  {
    orderId: { type: String, unique: true },

    customer: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    restaurant: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Restaurant",
      required: true,
    },

    deliveryPartner: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },

    items: [orderItemSchema],

    status: {
      type: String,
      enum: [
        "placed",
        "confirmed",
        "preparing",
        "out_for_delivery",
        "delivered",
        "cancelled",
      ],
      default: "placed",
    },

    deliveryAddress: {
      street: String,
      city: String,
      state: String,
      pincode: String,
      coordinates: { lat: Number, lng: Number },
    },

    pricing: {
      subtotal: Number,
      deliveryFee: Number,
      tax: Number,
      discount: Number,
      total: Number,
    },

    payment: {
      method: {
        type: String,
        enum: ["online", "cod"],
        default: "online",
      },
      status: {
        type: String,
        enum: ["pending", "paid", "failed", "refunded"],
        default: "pending",
      },
      transactionId: String,
    },

    coupon: { code: String, discount: Number },

    estimatedDelivery: Date,
    deliveredAt: Date,

    rating: Number,
    review: String,

    invoiceUrl: String,
    cancellationReason: String,
  },
  { timestamps: true }
);


// ✅ FIXED MIDDLEWARE (NO next())
orderSchema.pre("save", function () {
  if (!this.orderId) {
    const random = Math.random().toString(36).slice(2, 7).toUpperCase();
    this.orderId = `ORD-${Date.now()}-${random}`;
  }
});

module.exports = mongoose.model("Order", orderSchema);