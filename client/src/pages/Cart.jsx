// import { useSelector, useDispatch } from "react-redux";
// import { motion, AnimatePresence } from "framer-motion";
// import { Link, useNavigate } from "react-router-dom";
// import toast from "react-hot-toast";
// import { FiTrash2, FiPlus, FiMinus, FiArrowRight } from "react-icons/fi";
// import { addToCart, removeFromCart, clearCart } from "../store/slices/cartSlice";
// import api from "../api/axios";

// export default function Cart() {
//   const { items, restaurantId } = useSelector((s) => s.cart);
//   const { user } = useSelector((s) => s.auth);
//   const dispatch = useDispatch();
//   const navigate = useNavigate();

//   const subtotal = items.reduce((a, i) => a + i.price * i.quantity, 0);
//   const deliveryFee = 30;
//   const tax = Math.round(subtotal * 0.05);
//   const total = subtotal + deliveryFee + tax;

//   const handleCheckout = async () => {
//     if (!user) { toast.error("Please login first!"); navigate("/login"); return; }
//     try {
//       const { data } = await api.post("/orders", {
//         restaurantId,
//         items: items.map((i) => ({ menuItemId: i._id, quantity: i.quantity })),
//         deliveryAddress: user.addresses?.[0] || { street: "Default Address", city: "City", state: "State", pincode: "000000" },
//         paymentMethod: "online",
//       });
//       dispatch(clearCart());
//       toast.success("Order placed successfully! 🎉");
//       navigate("/orders");
//     } catch (err) {
//       toast.error(err.response?.data?.message || "Order failed.");
//     }
//   };

//   if (items.length === 0) return (
//     <div style={{
//       minHeight: "100vh", display: "flex", flexDirection: "column",
//       alignItems: "center", justifyContent: "center", gap: 16,
//       paddingTop: "var(--nav-height)",
//     }}>
//       <div style={{ fontSize: 80 }}>🛒</div>
//       <h2 style={{ fontSize: 28, fontWeight: 700 }}>Your cart is empty</h2>
//       <p style={{ color: "var(--text-secondary)" }}>Add items from a restaurant to get started</p>
//       <Link to="/restaurants">
//         <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }}
//           style={{
//             padding: "14px 28px", borderRadius: 14, background: "var(--accent)",
//             color: "#fff", border: "none", fontWeight: 700, fontSize: 15,
//             fontFamily: "var(--font-body)", marginTop: 8,
//           }}>
//           Browse Restaurants
//         </motion.button>
//       </Link>
//     </div>
//   );

//   return (
//     <div style={{ paddingTop: "calc(var(--nav-height) + 32px)", padding: "0 5% 80px" }}>
//       <div style={{ maxWidth: 1100, margin: "0 auto", paddingTop: "calc(var(--nav-height) + 32px)" }}>
//         <h1 style={{ fontSize: 36, fontWeight: 800, letterSpacing: "-1px", marginBottom: 32 }}>
//           Your Cart
//         </h1>

//         <div style={{ display: "grid", gridTemplateColumns: "1fr 360px", gap: 24, alignItems: "start" }}>
//           {/* Items */}
//           <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
//             <AnimatePresence>
//               {items.map((item) => (
//                 <motion.div key={item._id}
//                   layout
//                   initial={{ opacity: 0, x: -20 }}
//                   animate={{ opacity: 1, x: 0 }}
//                   exit={{ opacity: 0, x: -20, height: 0 }}
//                   style={{
//                     background: "var(--bg-card)", borderRadius: 16,
//                     border: "1px solid var(--border)", padding: "18px 20px",
//                     display: "flex", gap: 16, alignItems: "center",
//                   }}>
//                   <div style={{
//                     width: 64, height: 64, borderRadius: 12,
//                     background: "var(--bg-secondary)",
//                     display: "flex", alignItems: "center", justifyContent: "center",
//                     fontSize: 28, flexShrink: 0,
//                   }}>
//                     {item.image ? <img src={item.image} alt={item.name}
//                       style={{ width: "100%", height: "100%", objectFit: "cover", borderRadius: 12 }} />
//                       : "🍽️"}
//                   </div>

//                   <div style={{ flex: 1 }}>
//                     <div style={{ fontWeight: 700, fontSize: 16, marginBottom: 4 }}>{item.name}</div>
//                     <div style={{ color: "var(--accent)", fontWeight: 700 }}>₹{item.price}</div>
//                   </div>

//                   {/* Quantity Controls */}
//                   <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
//                     <motion.button whileTap={{ scale: 0.9 }}
//                       onClick={() => dispatch(removeFromCart(item._id))}
//                       style={{
//                         width: 32, height: 32, borderRadius: 8, border: "1px solid var(--border)",
//                         background: "var(--bg-secondary)", color: "var(--text-primary)",
//                         display: "flex", alignItems: "center", justifyContent: "center",
//                       }}>
//                       <FiMinus size={14} />
//                     </motion.button>
//                     <span style={{ fontWeight: 700, fontSize: 16, minWidth: 20, textAlign: "center" }}>
//                       {item.quantity}
//                     </span>
//                     <motion.button whileTap={{ scale: 0.9 }}
//                       onClick={() => dispatch(addToCart({ item, restaurantId }))}
//                       style={{
//                         width: 32, height: 32, borderRadius: 8,
//                         background: "var(--accent)", border: "none", color: "#fff",
//                         display: "flex", alignItems: "center", justifyContent: "center",
//                       }}>
//                       <FiPlus size={14} />
//                     </motion.button>
//                   </div>

//                   <div style={{ fontWeight: 700, minWidth: 72, textAlign: "right" }}>
//                     ₹{item.price * item.quantity}
//                   </div>
//                 </motion.div>
//               ))}
//             </AnimatePresence>
//           </div>

//           {/* Summary */}
//           <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
//             style={{
//               background: "var(--bg-card)", borderRadius: 20,
//               border: "1px solid var(--border)", padding: 24,
//               position: "sticky", top: "calc(var(--nav-height) + 20px)",
//             }}>
//             <h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 20 }}>Order Summary</h3>

//             {[
//               { label: "Subtotal", value: `₹${subtotal}` },
//               { label: "Delivery Fee", value: `₹${deliveryFee}` },
//               { label: "Taxes (5%)", value: `₹${tax}` },
//             ].map((row) => (
//               <div key={row.label} style={{
//                 display: "flex", justifyContent: "space-between",
//                 marginBottom: 12, color: "var(--text-secondary)", fontSize: 14,
//               }}>
//                 <span>{row.label}</span>
//                 <span style={{ color: "var(--text-primary)", fontWeight: 500 }}>{row.value}</span>
//               </div>
//             ))}

//             <div style={{ height: 1, background: "var(--border)", margin: "16px 0" }} />

//             <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 20 }}>
//               <span style={{ fontWeight: 700, fontSize: 16 }}>Total</span>
//               <span style={{ fontWeight: 800, fontSize: 20, color: "var(--accent)" }}>₹{total}</span>
//             </div>

//             <motion.button onClick={handleCheckout}
//               whileHover={{ scale: 1.02, boxShadow: "var(--shadow-accent)" }}
//               whileTap={{ scale: 0.98 }}
//               style={{
//                 width: "100%", padding: "15px", borderRadius: 14,
//                 background: "var(--accent)", color: "#fff", border: "none",
//                 fontWeight: 700, fontSize: 16, fontFamily: "var(--font-body)",
//                 display: "flex", alignItems: "center", justifyContent: "center", gap: 8,
//               }}>
//               Place Order <FiArrowRight />
//             </motion.button>

//             <button onClick={() => dispatch(clearCart())}
//               style={{
//                 width: "100%", marginTop: 10, padding: "12px",
//                 borderRadius: 12, background: "none",
//                 border: "1px solid var(--border)", color: "var(--text-secondary)",
//                 fontFamily: "var(--font-body)", fontSize: 14, cursor: "pointer",
//                 display: "flex", alignItems: "center", justifyContent: "center", gap: 6,
//               }}>
//               <FiTrash2 size={14} /> Clear Cart
//             </button>
//           </motion.div>
//         </div>

//         <style>{`
//           @media (max-width: 768px) {
//             div[style*="grid-template-columns: 1fr 360px"] {
//               grid-template-columns: 1fr !important;
//             }
//           }
//         `}</style>
//       </div>
//     </div>
//   );
// }













import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { motion, AnimatePresence } from "framer-motion";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import {
  FiTrash2, FiPlus, FiMinus, FiArrowRight,
  FiTag, FiShoppingBag, FiCheck, FiX,
  FiShield, FiClock, FiTruck
} from "react-icons/fi";
import { addToCart, removeFromCart, clearCart } from "../store/slices/cartSlice";

const COUPONS = {
  RUSH20:  { type: "percentage", value: 20, max: 100, desc: "20% off (max ₹100)" },
  FLAT50:  { type: "flat",       value: 50, max: 50,  desc: "Flat ₹50 off" },
  NEWUSER: { type: "flat",       value: 80, max: 80,  desc: "₹80 off for new users" },
};

export default function Cart() {
  const { items, restaurantId } = useSelector((s) => s.cart);
  const { user }                = useSelector((s) => s.auth);
  const dispatch                = useDispatch();
  const navigate                = useNavigate();

  const [couponCode,    setCouponCode]    = useState("");
  const [couponApplied, setCouponApplied] = useState(null);
  const [couponLoading, setCouponLoading] = useState(false);

  // ── Pricing ───────────────────────────────────────────────────────────
  const subtotal    = items.reduce((a, i) => a + i.price * i.quantity, 0);
  const deliveryFee = subtotal > 500 ? 0 : 30;
  const tax         = Math.round(subtotal * 0.05);
  const discount    = couponApplied?.discount || 0;
  const total       = subtotal + deliveryFee + tax - discount;

  // ── Coupon ────────────────────────────────────────────────────────────
  const handleApplyCoupon = async () => {
    if (!couponCode.trim()) return;
    setCouponLoading(true);
    await new Promise((r) => setTimeout(r, 600)); // simulate API
    const coupon = COUPONS[couponCode.toUpperCase()];
    if (coupon) {
      const disc = coupon.type === "percentage"
        ? Math.min(Math.round(subtotal * coupon.value / 100), coupon.max)
        : coupon.value;
      setCouponApplied({ code: couponCode.toUpperCase(), discount: disc, desc: coupon.desc });
      toast.success(`Coupon applied! You save ₹${disc} 🎉`);
    } else {
      toast.error("Invalid coupon code.");
    }
    setCouponLoading(false);
  };

  const removeCoupon = () => {
    setCouponApplied(null);
    setCouponCode("");
    toast("Coupon removed");
  };

  // ── Empty cart ────────────────────────────────────────────────────────
  if (items.length === 0) return (
    <div style={{
      minHeight: "100vh", display: "flex", flexDirection: "column",
      alignItems: "center", justifyContent: "center", gap: 16,
      paddingTop: "var(--nav-height)", background: "var(--bg-primary)",
    }}>
      <motion.div
        initial={{ scale: 0 }} animate={{ scale: 1 }}
        transition={{ type: "spring", stiffness: 200, damping: 15 }}>
        <div style={{ fontSize: 80, textAlign: "center", marginBottom: 8 }}>🛒</div>
      </motion.div>
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
        style={{ textAlign: "center" }}>
        <h2 style={{ fontSize: 28, fontWeight: 700, marginBottom: 8 }}>Your cart is empty</h2>
        <p style={{ color: "var(--text-secondary)", marginBottom: 24 }}>
          Add items from a restaurant to get started
        </p>
        <Link to="/restaurants">
          <motion.button
            whileHover={{ scale: 1.02, boxShadow: "var(--shadow-accent)" }}
            whileTap={{ scale: 0.97 }}
            style={{
              padding: "14px 28px", borderRadius: 14, background: "var(--accent)",
              color: "#fff", border: "none", fontWeight: 700, fontSize: 15,
              fontFamily: "var(--font-body)", cursor: "pointer",
              display: "flex", alignItems: "center", gap: 8,
            }}>
            <FiShoppingBag size={16} /> Browse Restaurants
          </motion.button>
        </Link>
      </motion.div>
    </div>
  );

  return (
    <div style={{
      paddingTop: "var(--nav-height)", minHeight: "100vh",
      background: "var(--bg-primary)",
    }}>
      <div style={{ maxWidth: 1100, margin: "0 auto", padding: "40px 5% 80px" }}>

        {/* Header */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          style={{ marginBottom: 32 }}>
          <h1 style={{ fontSize: 36, fontWeight: 800, letterSpacing: "-1px", marginBottom: 4 }}>
            Your Cart
          </h1>
          <p style={{ color: "var(--text-secondary)" }}>
            {items.reduce((a, i) => a + i.quantity, 0)} items · from your selected restaurant
          </p>
        </motion.div>

        {/* Free delivery banner */}
        {subtotal < 500 && (
          <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}
            style={{
              background: "var(--accent-soft)", border: "1px solid var(--border-hover)",
              borderRadius: 12, padding: "12px 16px", marginBottom: 20,
              display: "flex", alignItems: "center", gap: 10, fontSize: 13,
            }}>
            <FiTruck size={16} color="var(--accent)" />
            <span style={{ color: "var(--text-secondary)" }}>
              Add <span style={{ fontWeight: 700, color: "var(--accent)" }}>₹{500 - subtotal}</span> more for{" "}
              <span style={{ fontWeight: 700, color: "var(--success)" }}>FREE delivery!</span>
            </span>
            {/* Progress */}
            <div style={{ flex: 1, height: 4, background: "var(--border)", borderRadius: 99, overflow: "hidden" }}>
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${Math.min((subtotal / 500) * 100, 100)}%` }}
                transition={{ duration: 0.6 }}
                style={{ height: "100%", background: "var(--accent)", borderRadius: 99 }}
              />
            </div>
          </motion.div>
        )}

        {subtotal >= 500 && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}
            style={{
              background: "rgba(34,197,94,0.08)", border: "1px solid rgba(34,197,94,0.3)",
              borderRadius: 12, padding: "12px 16px", marginBottom: 20,
              display: "flex", alignItems: "center", gap: 8, fontSize: 13,
            }}>
            <FiCheck size={16} color="var(--success)" />
            <span style={{ color: "var(--success)", fontWeight: 600 }}>
              🎉 You've unlocked FREE delivery!
            </span>
          </motion.div>
        )}

        {/* Main Grid */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 360px", gap: 24, alignItems: "start" }}>

          {/* ── LEFT: Items ── */}
          <div>
            {/* Cart Items */}
            <div style={{ display: "flex", flexDirection: "column", gap: 12, marginBottom: 20 }}>
              <AnimatePresence>
                {items.map((item) => (
                  <CartItem
                    key={item._id}
                    item={item}
                    restaurantId={restaurantId}
                    onAdd={() => dispatch(addToCart({ item, restaurantId }))}
                    onRemove={() => dispatch(removeFromCart(item._id))}
                  />
                ))}
              </AnimatePresence>
            </div>

            {/* Clear cart */}
            <motion.button
              whileHover={{ scale: 1.01 }} whileTap={{ scale: 0.98 }}
              onClick={() => {
                if (window.confirm("Clear entire cart?")) {
                  dispatch(clearCart());
                  toast("Cart cleared");
                }
              }}
              style={{
                display: "flex", alignItems: "center", gap: 6,
                padding: "10px 18px", borderRadius: 10,
                background: "none", border: "1px solid var(--border)",
                color: "var(--text-muted)", fontFamily: "var(--font-body)",
                fontSize: 13, cursor: "pointer",
              }}>
              <FiTrash2 size={13} /> Clear Cart
            </motion.button>

            {/* Coupon section */}
            <div style={{
              marginTop: 24, background: "var(--bg-card)",
              borderRadius: 18, border: "1px solid var(--border)", padding: "20px 22px",
            }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 16 }}>
                <FiTag size={16} color="var(--accent)" />
                <span style={{ fontWeight: 700, fontSize: 15 }}>Apply Coupon</span>
              </div>

              {couponApplied ? (
                <motion.div initial={{ scale: 0.95 }} animate={{ scale: 1 }}
                  style={{
                    display: "flex", justifyContent: "space-between", alignItems: "center",
                    padding: "14px 16px", borderRadius: 12,
                    background: "rgba(34,197,94,0.08)", border: "1px solid rgba(34,197,94,0.3)",
                  }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    <FiCheck size={16} color="var(--success)" />
                    <div>
                      <div style={{ fontWeight: 700, color: "var(--success)", fontSize: 14 }}>
                        {couponApplied.code}
                      </div>
                      <div style={{ fontSize: 12, color: "var(--text-secondary)" }}>
                        {couponApplied.desc} · You save ₹{couponApplied.discount}
                      </div>
                    </div>
                  </div>
                  <button onClick={removeCoupon}
                    style={{ background: "none", border: "none", color: "var(--danger)", cursor: "pointer", fontSize: 13, fontWeight: 600, display: "flex", alignItems: "center", gap: 4 }}>
                    <FiX size={14} /> Remove
                  </button>
                </motion.div>
              ) : (
                <>
                  <div style={{ display: "flex", gap: 10 }}>
                    <input
                      value={couponCode}
                      onChange={(e) => setCouponCode(e.target.value.toUpperCase())}
                      placeholder="Enter coupon code"
                      style={{
                        flex: 1, padding: "11px 14px", borderRadius: 10,
                        background: "var(--bg-secondary)", border: "1px solid var(--border)",
                        color: "var(--text-primary)", fontSize: 14,
                        fontFamily: "var(--font-body)", outline: "none",
                      }}
                      onFocus={(e) => e.target.style.borderColor = "var(--accent)"}
                      onBlur={(e) => e.target.style.borderColor = "var(--border)"}
                      onKeyDown={(e) => e.key === "Enter" && handleApplyCoupon()}
                    />
                    <motion.button
                      whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }}
                      onClick={handleApplyCoupon} disabled={couponLoading}
                      style={{
                        padding: "11px 20px", borderRadius: 10,
                        background: "var(--accent-soft)", border: "1px solid var(--border-hover)",
                        color: "var(--accent)", fontFamily: "var(--font-body)",
                        fontWeight: 700, fontSize: 14, cursor: "pointer",
                        minWidth: 80,
                      }}>
                      {couponLoading ? "..." : "Apply"}
                    </motion.button>
                  </div>

                  {/* Available coupons */}
                  <div style={{ marginTop: 14 }}>
                    <div style={{ fontSize: 12, color: "var(--text-muted)", marginBottom: 8, fontWeight: 600 }}>
                      Available coupons:
                    </div>
                    <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                      {Object.entries(COUPONS).map(([code, coupon]) => (
                        <div key={code}
                          onClick={() => setCouponCode(code)}
                          style={{
                            display: "flex", justifyContent: "space-between", alignItems: "center",
                            padding: "10px 14px", borderRadius: 10, cursor: "pointer",
                            background: "var(--bg-secondary)", border: "1px dashed var(--border)",
                            transition: "border-color 0.2s",
                          }}
                          onMouseEnter={(e) => e.currentTarget.style.borderColor = "var(--accent)"}
                          onMouseLeave={(e) => e.currentTarget.style.borderColor = "var(--border)"}>
                          <div>
                            <span style={{ fontWeight: 700, color: "var(--accent)", fontSize: 13 }}>{code}</span>
                            <span style={{ fontSize: 12, color: "var(--text-muted)", marginLeft: 8 }}>{coupon.desc}</span>
                          </div>
                          <span style={{ fontSize: 12, color: "var(--accent)", fontWeight: 600 }}>TAP</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>

          {/* ── RIGHT: Summary ── */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            style={{
              background: "var(--bg-card)", borderRadius: 20,
              border: "1px solid var(--border)", padding: 24,
              position: "sticky", top: "calc(var(--nav-height) + 20px)",
            }}>
            <h3 style={{ fontSize: 18, fontWeight: 800, marginBottom: 20 }}>Order Summary</h3>

            {/* Items list */}
            <div style={{ marginBottom: 16 }}>
              {items.map((item) => (
                <div key={item._id} style={{
                  display: "flex", justifyContent: "space-between",
                  padding: "7px 0", borderBottom: "1px solid var(--border)", fontSize: 13,
                }}>
                  <span style={{ color: "var(--text-secondary)" }}>
                    {item.name}
                    <span style={{ color: "var(--text-muted)", marginLeft: 4 }}>×{item.quantity}</span>
                  </span>
                  <span style={{ fontWeight: 600 }}>₹{item.price * item.quantity}</span>
                </div>
              ))}
            </div>

            {/* Pricing rows */}
            {[
              { label: "Subtotal",   value: `₹${subtotal}` },
              { label: deliveryFee === 0 ? "Delivery (FREE 🎉)" : "Delivery Fee", value: deliveryFee === 0 ? "₹0" : `₹${deliveryFee}`, green: deliveryFee === 0 },
              { label: "Tax (5%)",   value: `₹${tax}` },
              ...(discount > 0 ? [{ label: `Coupon (${couponApplied.code})`, value: `-₹${discount}`, green: true }] : []),
            ].map((row) => (
              <div key={row.label} style={{
                display: "flex", justifyContent: "space-between",
                marginBottom: 10, fontSize: 13,
              }}>
                <span style={{ color: "var(--text-secondary)" }}>{row.label}</span>
                <span style={{ color: row.green ? "var(--success)" : "var(--text-primary)", fontWeight: 500 }}>
                  {row.value}
                </span>
              </div>
            ))}

            <div style={{ height: 1, background: "var(--border)", margin: "14px 0" }} />

            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 20 }}>
              <span style={{ fontWeight: 800, fontSize: 16 }}>Total</span>
              <span style={{ fontWeight: 900, fontSize: 22, color: "var(--accent)" }}>₹{total}</span>
            </div>

            {/* Savings badge */}
            {discount > 0 && (
              <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
                style={{
                  background: "rgba(34,197,94,0.08)", border: "1px solid rgba(34,197,94,0.2)",
                  borderRadius: 10, padding: "8px 12px", marginBottom: 16,
                  fontSize: 13, color: "var(--success)", fontWeight: 600, textAlign: "center",
                }}>
                🎉 You're saving ₹{discount} on this order!
              </motion.div>
            )}

            {/* Checkout Button */}
            <motion.button
              whileHover={{ scale: 1.02, boxShadow: "var(--shadow-accent)" }}
              whileTap={{ scale: 0.98 }}
              onClick={() => {
                if (!user) { toast.error("Please login first!"); navigate("/login"); return; }
                navigate("/checkout");
              }}
              style={{
                width: "100%", padding: "16px", borderRadius: 14,
                background: "var(--accent)", color: "#fff", border: "none",
                fontFamily: "var(--font-body)", fontWeight: 800, fontSize: 16,
                cursor: "pointer",
                display: "flex", alignItems: "center", justifyContent: "center", gap: 10,
              }}>
              Proceed to Checkout <FiArrowRight size={18} />
            </motion.button>

            {/* Delivery info */}
            <div style={{ marginTop: 16, display: "flex", flexDirection: "column", gap: 8 }}>
              {[
                { icon: <FiClock size={12} />,  text: "Estimated delivery: 30-45 min" },
                { icon: <FiShield size={12} />, text: "Secure checkout" },
              ].map((info) => (
                <div key={info.text} style={{
                  display: "flex", alignItems: "center", gap: 6,
                  fontSize: 12, color: "var(--text-muted)",
                }}>
                  {info.icon} {info.text}
                </div>
              ))}
            </div>

            {/* Continue shopping */}
            <Link to="/restaurants" style={{ display: "block", textAlign: "center", marginTop: 14 }}>
              <span style={{ fontSize: 13, color: "var(--text-muted)", textDecoration: "underline", cursor: "pointer" }}>
                + Add more items
              </span>
            </Link>
          </motion.div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          div[style*="grid-template-columns: 1fr 360px"] {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  );
}

// ── Cart Item Card ─────────────────────────────────────────────────────────
function CartItem({ item, onAdd, onRemove }) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20, height: 0, marginBottom: 0 }}
      transition={{ duration: 0.3 }}
      style={{
        background: "var(--bg-card)", borderRadius: 16,
        border: "1px solid var(--border)", padding: "16px 18px",
        display: "flex", gap: 14, alignItems: "center",
      }}>

      {/* Image */}
      <div style={{
        width: 64, height: 64, borderRadius: 12, flexShrink: 0,
        background: "var(--bg-secondary)",
        display: "flex", alignItems: "center", justifyContent: "center", fontSize: 28,
        overflow: "hidden",
      }}>
        {item.image
          ? <img src={item.image} alt={item.name} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
          : "🍽️"
        }
      </div>

      {/* Info */}
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontWeight: 700, fontSize: 15, marginBottom: 3, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
          {item.name}
        </div>
        <div style={{ color: "var(--accent)", fontWeight: 700, fontSize: 14 }}>
          ₹{item.price}
          <span style={{ color: "var(--text-muted)", fontWeight: 400, fontSize: 12, marginLeft: 6 }}>per item</span>
        </div>
      </div>

      {/* Quantity controls */}
      <div style={{ display: "flex", alignItems: "center", gap: 10, flexShrink: 0 }}>
        <motion.button whileTap={{ scale: 0.85 }} onClick={onRemove}
          style={{
            width: 32, height: 32, borderRadius: 9,
            border: "1px solid var(--border)", background: "var(--bg-secondary)",
            color: "var(--text-primary)", display: "flex", alignItems: "center",
            justifyContent: "center", cursor: "pointer",
          }}>
          <FiMinus size={13} />
        </motion.button>

        <motion.span
          key={item.quantity}
          initial={{ scale: 1.3 }} animate={{ scale: 1 }}
          style={{ fontWeight: 800, fontSize: 16, minWidth: 20, textAlign: "center" }}>
          {item.quantity}
        </motion.span>

        <motion.button whileTap={{ scale: 0.85 }} onClick={onAdd}
          style={{
            width: 32, height: 32, borderRadius: 9,
            background: "var(--accent)", border: "none", color: "#fff",
            display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer",
          }}>
          <FiPlus size={13} />
        </motion.button>
      </div>

      {/* Total */}
      <div style={{ fontWeight: 800, fontSize: 15, minWidth: 64, textAlign: "right", flexShrink: 0 }}>
        ₹{item.price * item.quantity}
      </div>
    </motion.div>
  );
}