import { useEffect, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import toast from "react-hot-toast";
import {
  FiCreditCard, FiTruck, FiTag, FiCheck,
  FiArrowLeft, FiShield, FiAlertCircle
} from "react-icons/fi";
import { clearCart } from "../store/slices/cartSlice";
import api from "../api/axios";

// ── Load Razorpay script ───────────────────────────────────────────────────
const loadRazorpayScript = () => {
  return new Promise((resolve) => {
    if (document.getElementById("razorpay-script")) return resolve(true);
    const script = document.createElement("script");
    script.id = "razorpay-script";
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
};

const PAYMENT_METHODS = [
  { id: "online", label: "Pay Online", desc: "UPI, Cards, Net Banking", icon: "💳" },
  { id: "cod",    label: "Cash on Delivery", desc: "Pay when order arrives", icon: "💵" },
];

export default function Checkout() {
  const { items, restaurantId } = useSelector((s) => s.cart);
  const { user } = useSelector((s) => s.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [paymentMethod, setPaymentMethod] = useState("online");
  const [couponCode, setCouponCode]       = useState("");
  const [couponApplied, setCouponApplied] = useState(null);
  const [couponLoading, setCouponLoading] = useState(false);
  const [selectedAddress, setSelectedAddress] = useState(
    user?.addresses?.[0] || null
  );
  const [newAddress, setNewAddress] = useState({
    street: "", city: "", state: "", pincode: ""
  });
  const [useNewAddress, setUseNewAddress] = useState(
    !user?.addresses?.length
  );
  const [loading, setLoading] = useState(false);
  const [step, setStep] = useState(1); // 1=address, 2=payment, 3=success

  // Redirect if cart empty
  useEffect(() => {
    if (!user)   { navigate("/login"); return; }
    if (!items.length) { navigate("/cart"); return; }
  }, [user, items, navigate]);

  // ── Pricing ──────────────────────────────────────────────────────────────
  const subtotal    = items.reduce((a, i) => a + i.price * i.quantity, 0);
  const deliveryFee = 30;
  const tax         = Math.round(subtotal * 0.05);
  const discount    = couponApplied?.discount || 0;
  const total       = subtotal + deliveryFee + tax - discount;

  // ── Apply Coupon ──────────────────────────────────────────────────────────
  const handleApplyCoupon = async () => {
    if (!couponCode.trim()) return;
    setCouponLoading(true);
    try {
      // Try to validate coupon — backend will validate on order place
      // For now just simulate
      if (couponCode.toUpperCase() === "RUSH20") {
        const disc = Math.min(Math.round(subtotal * 0.2), 100);
        setCouponApplied({ code: "RUSH20", discount: disc });
        toast.success(`Coupon applied! You save ₹${disc} 🎉`);
      } else if (couponCode.toUpperCase() === "FLAT50") {
        setCouponApplied({ code: "FLAT50", discount: 50 });
        toast.success("Coupon applied! You save ₹50 🎉");
      } else {
        toast.error("Invalid coupon code.");
      }
    } finally {
      setCouponLoading(false);
    }
  };

  const removeCoupon = () => {
    setCouponApplied(null);
    setCouponCode("");
    toast("Coupon removed");
  };

  // ── Get Delivery Address ──────────────────────────────────────────────────
  const getDeliveryAddress = () => {
    if (useNewAddress) return newAddress;
    return selectedAddress || newAddress;
  };

  // ── Place Order ───────────────────────────────────────────────────────────
  const handlePlaceOrder = async () => {
    const address = getDeliveryAddress();
    if (!address.street || !address.city) {
      toast.error("Please enter delivery address.");
      return;
    }

    setLoading(true);
    try {
      // Step 1: Create order on backend
      const { data: orderData } = await api.post("/orders", {
        restaurantId,
        items: items.map((i) => ({ menuItemId: i._id, quantity: i.quantity })),
        deliveryAddress: address,
        paymentMethod,
        couponCode: couponApplied?.code,
      });

      const order = orderData.order;

      // Step 2: COD — done directly
      if (paymentMethod === "cod") {
        dispatch(clearCart());
        setStep(3);
        setTimeout(() => navigate("/orders"), 3000);
        return;
      }

      // Step 3: Online — open Razorpay
      const scriptLoaded = await loadRazorpayScript();
      if (!scriptLoaded) {
        toast.error("Payment gateway failed to load. Please retry.");
        setLoading(false);
        return;
      }

      // Step 4: Create Razorpay payment order
      const { data: payData } = await api.post("/payments/create-order", {
        orderId: order._id,
      });

      // Step 5: Open Razorpay checkout
      if (payData.mock) {
        // Mock payment for development
        await api.post("/payments/verify", {
          orderId: order._id,
          rzpPaymentId: `mock_${Date.now()}`,
          mock: true,
        });
        dispatch(clearCart());
        setStep(3);
        setTimeout(() => navigate("/orders"), 3000);
        return;
      }

      // Real Razorpay
      const options = {
        key: payData.keyId,
        amount: payData.amount,
        currency: payData.currency,
        name: "FoodRush",
        description: `Order #${order.orderId}`,
        order_id: payData.rzpOrderId,
        prefill: {
          name: user.name,
          email: user.email,
          contact: user.phone || "",
        },
        theme: { color: "#f97316" },
        handler: async (response) => {
          try {
            await api.post("/payments/verify", {
              orderId: order._id,
              rzpOrderId: response.razorpay_order_id,
              rzpPaymentId: response.razorpay_payment_id,
              rzpSignature: response.razorpay_signature,
            });
            dispatch(clearCart());
            setStep(3);
            setTimeout(() => navigate("/orders"), 3000);
          } catch {
            toast.error("Payment verification failed.");
          }
        },
        modal: {
          ondismiss: () => {
            toast("Payment cancelled.");
            setLoading(false);
          },
        },
      };

      const rzp = new window.Razorpay(options);
      rzp.open();

    } catch (err) {
      toast.error(err.response?.data?.message || "Order failed. Try again.");
    } finally {
      setLoading(false);
    }
  };

  // ── Success Screen ────────────────────────────────────────────────────────
  if (step === 3) return <SuccessScreen />;

  return (
    <div style={{
      paddingTop: "var(--nav-height)", minHeight: "100vh",
      background: "var(--bg-primary)",
    }}>
      <div style={{ maxWidth: 1100, margin: "0 auto", padding: "36px 5% 80px" }}>

        {/* Header */}
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
          style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 32 }}>
          <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
            onClick={() => navigate("/cart")}
            style={{
              width: 40, height: 40, borderRadius: 12,
              background: "var(--bg-card)", border: "1px solid var(--border)",
              color: "var(--text-primary)", display: "flex", alignItems: "center",
              justifyContent: "center", cursor: "pointer",
            }}>
            <FiArrowLeft size={18} />
          </motion.button>
          <div>
            <h1 style={{ fontSize: 28, fontWeight: 800, letterSpacing: "-1px" }}>Checkout</h1>
            <p style={{ color: "var(--text-secondary)", fontSize: 13 }}>
              {items.length} items · ₹{total} total
            </p>
          </div>
        </motion.div>

        {/* Step indicator */}
        <div style={{ display: "flex", gap: 8, marginBottom: 32, alignItems: "center" }}>
          {["Delivery", "Payment"].map((s, i) => (
            <div key={s} style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <div style={{
                width: 28, height: 28, borderRadius: "50%",
                background: step > i + 1 ? "var(--success)" : step === i + 1 ? "var(--accent)" : "var(--bg-card)",
                border: `2px solid ${step >= i + 1 ? (step > i + 1 ? "var(--success)" : "var(--accent)") : "var(--border)"}`,
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: 12, fontWeight: 700, color: step >= i + 1 ? "#fff" : "var(--text-muted)",
              }}>
                {step > i + 1 ? <FiCheck size={12} /> : i + 1}
              </div>
              <span style={{ fontSize: 13, fontWeight: step === i + 1 ? 700 : 400, color: step === i + 1 ? "var(--text-primary)" : "var(--text-muted)" }}>
                {s}
              </span>
              {i === 0 && <div style={{ width: 32, height: 1, background: "var(--border)" }} />}
            </div>
          ))}
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 360px", gap: 24, alignItems: "start" }}>

          {/* ── LEFT COLUMN ── */}
          <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>

            {/* Step 1: Delivery Address */}
            <Section title="📍 Delivery Address" icon={<FiTruck size={16} />}>
              {/* Saved addresses */}
              {user?.addresses?.length > 0 && (
                <div style={{ marginBottom: 16 }}>
                  <div style={{ fontSize: 12, color: "var(--text-muted)", marginBottom: 10, fontWeight: 600, textTransform: "uppercase", letterSpacing: 1 }}>
                    Saved Addresses
                  </div>
                  {user.addresses.map((addr, i) => (
                    <motion.div key={i} whileHover={{ borderColor: "var(--border-hover)" }}
                      onClick={() => { setSelectedAddress(addr); setUseNewAddress(false); }}
                      style={{
                        padding: "14px 16px", borderRadius: 12, marginBottom: 8,
                        border: `1px solid ${!useNewAddress && selectedAddress === addr ? "var(--accent)" : "var(--border)"}`,
                        background: !useNewAddress && selectedAddress === addr ? "var(--accent-soft)" : "var(--bg-secondary)",
                        cursor: "pointer", transition: "all 0.2s",
                        display: "flex", justifyContent: "space-between", alignItems: "center",
                      }}>
                      <div>
                        <div style={{ fontWeight: 600, fontSize: 14, marginBottom: 2 }}>{addr.label || "Home"}</div>
                        <div style={{ fontSize: 13, color: "var(--text-secondary)" }}>
                          {addr.street}, {addr.city} - {addr.pincode}
                        </div>
                      </div>
                      {!useNewAddress && selectedAddress === addr && (
                        <FiCheck size={16} color="var(--accent)" />
                      )}
                    </motion.div>
                  ))}

                  <button onClick={() => setUseNewAddress(!useNewAddress)}
                    style={{
                      background: "none", border: "none", color: "var(--accent)",
                      fontSize: 13, fontWeight: 600, cursor: "pointer", padding: 0, marginTop: 4,
                    }}>
                    {useNewAddress ? "Use saved address" : "+ Add new address"}
                  </button>
                </div>
              )}

              {/* New address form */}
              {(useNewAddress || !user?.addresses?.length) && (
                <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
                  style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                  {[
                    { key: "street", label: "Street / Area", span: 2 },
                    { key: "city", label: "City" },
                    { key: "state", label: "State" },
                    { key: "pincode", label: "Pincode" },
                  ].map((f) => (
                    <div key={f.key} style={{ gridColumn: f.span === 2 ? "1 / -1" : "auto" }}>
                      <label style={{ fontSize: 12, fontWeight: 600, color: "var(--text-muted)", display: "block", marginBottom: 6 }}>
                        {f.label}
                      </label>
                      <input
                        value={newAddress[f.key]}
                        onChange={(e) => setNewAddress({ ...newAddress, [f.key]: e.target.value })}
                        placeholder={f.label}
                        style={{
                          width: "100%", padding: "11px 14px", borderRadius: 10,
                          background: "var(--bg-secondary)", border: "1px solid var(--border)",
                          color: "var(--text-primary)", fontSize: 14,
                          fontFamily: "var(--font-body)", outline: "none",
                        }}
                        onFocus={(e) => e.target.style.borderColor = "var(--accent)"}
                        onBlur={(e) => e.target.style.borderColor = "var(--border)"}
                      />
                    </div>
                  ))}
                </motion.div>
              )}
            </Section>

            {/* Step 2: Payment Method */}
            <Section title="💳 Payment Method" icon={<FiCreditCard size={16} />}>
              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                {PAYMENT_METHODS.map((m) => (
                  <motion.div key={m.id} whileHover={{ borderColor: "var(--border-hover)" }}
                    onClick={() => setPaymentMethod(m.id)}
                    style={{
                      padding: "16px 18px", borderRadius: 14, cursor: "pointer",
                      border: `1px solid ${paymentMethod === m.id ? "var(--accent)" : "var(--border)"}`,
                      background: paymentMethod === m.id ? "var(--accent-soft)" : "var(--bg-secondary)",
                      display: "flex", alignItems: "center", gap: 14,
                      transition: "all 0.2s",
                    }}>
                    <span style={{ fontSize: 28 }}>{m.icon}</span>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontWeight: 700, fontSize: 15 }}>{m.label}</div>
                      <div style={{ fontSize: 13, color: "var(--text-secondary)" }}>{m.desc}</div>
                    </div>
                    <div style={{
                      width: 20, height: 20, borderRadius: "50%",
                      border: `2px solid ${paymentMethod === m.id ? "var(--accent)" : "var(--border)"}`,
                      display: "flex", alignItems: "center", justifyContent: "center",
                    }}>
                      {paymentMethod === m.id && (
                        <div style={{ width: 10, height: 10, borderRadius: "50%", background: "var(--accent)" }} />
                      )}
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* UPI logos */}
              {paymentMethod === "online" && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                  style={{ marginTop: 14, display: "flex", gap: 10, flexWrap: "wrap" }}>
                  {["UPI", "Visa", "Mastercard", "RuPay", "Net Banking"].map((p) => (
                    <span key={p} style={{
                      padding: "4px 12px", borderRadius: 8,
                      background: "var(--bg-secondary)", border: "1px solid var(--border)",
                      fontSize: 12, color: "var(--text-secondary)", fontWeight: 500,
                    }}>
                      {p}
                    </span>
                  ))}
                </motion.div>
              )}
            </Section>

            {/* Coupon */}
            <Section title="🏷️ Coupon Code" icon={<FiTag size={16} />}>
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
                        {couponApplied.code} applied!
                      </div>
                      <div style={{ fontSize: 12, color: "var(--text-secondary)" }}>
                        You save ₹{couponApplied.discount}
                      </div>
                    </div>
                  </div>
                  <button onClick={removeCoupon}
                    style={{ background: "none", border: "none", color: "var(--danger)", cursor: "pointer", fontSize: 13, fontWeight: 600 }}>
                    Remove
                  </button>
                </motion.div>
              ) : (
                <div style={{ display: "flex", gap: 10 }}>
                  <input
                    value={couponCode}
                    onChange={(e) => setCouponCode(e.target.value.toUpperCase())}
                    placeholder="Enter coupon code (try RUSH20)"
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
                  <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }}
                    onClick={handleApplyCoupon} disabled={couponLoading}
                    style={{
                      padding: "11px 20px", borderRadius: 10,
                      background: "var(--accent-soft)", border: "1px solid var(--border-hover)",
                      color: "var(--accent)", fontFamily: "var(--font-body)",
                      fontWeight: 700, fontSize: 14, cursor: "pointer",
                    }}>
                    {couponLoading ? "..." : "Apply"}
                  </motion.button>
                </div>
              )}

              {/* Available coupons hint */}
              <div style={{ marginTop: 10, display: "flex", gap: 8 }}>
                {["RUSH20", "FLAT50"].map((c) => (
                  <button key={c} onClick={() => { setCouponCode(c); }}
                    style={{
                      padding: "4px 10px", borderRadius: 6, fontSize: 12,
                      background: "var(--bg-secondary)", border: "1px dashed var(--border)",
                      color: "var(--accent)", cursor: "pointer", fontWeight: 600,
                    }}>
                    {c}
                  </button>
                ))}
                <span style={{ fontSize: 12, color: "var(--text-muted)", alignSelf: "center" }}>← try these</span>
              </div>
            </Section>
          </div>

          {/* ── RIGHT: Order Summary ── */}
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
            style={{
              background: "var(--bg-card)", borderRadius: 20,
              border: "1px solid var(--border)", padding: 24,
              position: "sticky", top: "calc(var(--nav-height) + 20px)",
            }}>
            <h3 style={{ fontSize: 18, fontWeight: 800, marginBottom: 20 }}>Order Summary</h3>

            {/* Items */}
            <div style={{ marginBottom: 16 }}>
              {items.map((item) => (
                <div key={item._id} style={{
                  display: "flex", justifyContent: "space-between",
                  padding: "8px 0", borderBottom: "1px solid var(--border)",
                  fontSize: 13,
                }}>
                  <span style={{ color: "var(--text-secondary)" }}>
                    {item.name}
                    <span style={{ color: "var(--text-muted)", marginLeft: 4 }}>×{item.quantity}</span>
                  </span>
                  <span style={{ fontWeight: 600 }}>₹{item.price * item.quantity}</span>
                </div>
              ))}
            </div>

            {/* Pricing breakdown */}
            {[
              { label: "Subtotal", value: `₹${subtotal}` },
              { label: "Delivery Fee", value: `₹${deliveryFee}` },
              { label: "Tax (5%)", value: `₹${tax}` },
              ...(discount > 0 ? [{ label: `Discount (${couponApplied?.code})`, value: `-₹${discount}`, green: true }] : []),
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

            {/* Place Order Button */}
            <motion.button
              onClick={handlePlaceOrder}
              disabled={loading}
              whileHover={!loading ? { scale: 1.02, boxShadow: "var(--shadow-accent)" } : {}}
              whileTap={!loading ? { scale: 0.98 } : {}}
              style={{
                width: "100%", padding: "16px", borderRadius: 14,
                background: loading ? "var(--text-muted)" : "var(--accent)",
                color: "#fff", border: "none",
                fontFamily: "var(--font-body)", fontWeight: 800, fontSize: 16,
                cursor: loading ? "not-allowed" : "pointer",
                display: "flex", alignItems: "center", justifyContent: "center", gap: 10,
              }}>
              {loading ? (
                <>
                  <LoadingSpinner />
                  Processing...
                </>
              ) : (
                <>
                  {paymentMethod === "cod" ? "💵" : "💳"}
                  {paymentMethod === "cod" ? "Place Order (COD)" : `Pay ₹${total}`}
                </>
              )}
            </motion.button>

            {/* Security note */}
            <div style={{
              display: "flex", alignItems: "center", justifyContent: "center",
              gap: 6, marginTop: 14,
              fontSize: 12, color: "var(--text-muted)",
            }}>
              <FiShield size={12} />
              100% secure payment by Razorpay
            </div>
          </motion.div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          div[style*="grid-template-columns: 1fr 360px"] {
            grid-template-columns: 1fr !important;
          }
          div[style*="grid-template-columns: 1fr 1fr"] {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  );
}

// ── Sub-components ─────────────────────────────────────────────────────────
function Section({ title, children }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
      style={{
        background: "var(--bg-card)", borderRadius: 20,
        border: "1px solid var(--border)", padding: "22px 24px",
      }}>
      <h3 style={{ fontSize: 16, fontWeight: 800, marginBottom: 18 }}>{title}</h3>
      {children}
    </motion.div>
  );
}

function LoadingSpinner() {
  return (
    <div style={{
      width: 18, height: 18, borderRadius: "50%",
      border: "2px solid rgba(255,255,255,0.3)",
      borderTopColor: "#fff",
      animation: "spin 0.7s linear infinite",
    }}>
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  );
}

function SuccessScreen() {
  return (
    <div style={{
      minHeight: "100vh", display: "flex", flexDirection: "column",
      alignItems: "center", justifyContent: "center",
      background: "var(--bg-primary)", padding: 24,
    }}>
      <motion.div
        initial={{ scale: 0 }} animate={{ scale: 1 }}
        transition={{ type: "spring", stiffness: 200, damping: 15 }}
        style={{
          width: 100, height: 100, borderRadius: "50%",
          background: "rgba(34,197,94,0.15)",
          border: "2px solid var(--success)",
          display: "flex", alignItems: "center", justifyContent: "center",
          fontSize: 48, marginBottom: 24,
        }}>
        🎉
      </motion.div>
      <motion.h2 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
        style={{ fontSize: 32, fontWeight: 800, letterSpacing: "-1px", marginBottom: 8 }}>
        Order Placed!
      </motion.h2>
      <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}
        style={{ color: "var(--text-secondary)", fontSize: 16, marginBottom: 8 }}>
        Your food is being prepared 👨‍🍳
      </motion.p>
      <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }}
        style={{ color: "var(--text-muted)", fontSize: 14 }}>
        Redirecting to orders...
      </motion.p>
    </div>
  );
}