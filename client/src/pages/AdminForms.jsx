// pages/AdminForms.jsx
// Add this as a modal/section inside AdminDashboard.jsx

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import toast from "react-hot-toast";
import { FiX, FiPlus, FiSave, FiTrash2, FiImage } from "react-icons/fi";
import api from "../api/axios";

// ══════════════════════════════════════════════════════════════
// ADD RESTAURANT MODAL
// ══════════════════════════════════════════════════════════════
export function AddRestaurantModal({ onClose, onSuccess }) {
  const [form, setForm] = useState({
    name: "", description: "", cuisine: "",
    deliveryTime: 30, deliveryFee: 30, minOrder: 100,
    street: "", city: "", state: "", pincode: "",
    phone: "", email: "",
  });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    if (!form.name || !form.city) {
      toast.error("Name and city are required.");
      return;
    }
    setLoading(true);
    try {
      await api.post("/restaurants", {
        name: form.name,
        description: form.description,
        cuisine: form.cuisine.split(",").map((c) => c.trim()).filter(Boolean),
        deliveryTime: parseInt(form.deliveryTime),
        deliveryFee: parseInt(form.deliveryFee),
        minOrder: parseInt(form.minOrder),
        phone: form.phone,
        email: form.email,
        address: {
          street: form.street,
          city: form.city,
          state: form.state,
          pincode: form.pincode,
        },
        isOpen: true,
        isActive: true,
      });
      toast.success("Restaurant added successfully! 🎉");
      onSuccess?.();
      onClose();
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to add restaurant.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal title="Add New Restaurant" onClose={onClose}>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
        <FormField label="Restaurant Name *" span={2}
          value={form.name} onChange={(v) => setForm({ ...form, name: v })}
          placeholder="e.g. Burger Barn" />
        <FormField label="Description" span={2}
          value={form.description} onChange={(v) => setForm({ ...form, description: v })}
          placeholder="Short description..." textarea />
        <FormField label="Cuisines (comma separated)"  span={2}
          value={form.cuisine} onChange={(v) => setForm({ ...form, cuisine: v })}
          placeholder="e.g. Burgers, Fast Food, Snacks" />
        <FormField label="Delivery Time (min)"
          value={form.deliveryTime} onChange={(v) => setForm({ ...form, deliveryTime: v })}
          type="number" placeholder="30" />
        <FormField label="Delivery Fee (₹)"
          value={form.deliveryFee} onChange={(v) => setForm({ ...form, deliveryFee: v })}
          type="number" placeholder="30" />
        <FormField label="Min Order (₹)"
          value={form.minOrder} onChange={(v) => setForm({ ...form, minOrder: v })}
          type="number" placeholder="100" />
        <FormField label="Phone"
          value={form.phone} onChange={(v) => setForm({ ...form, phone: v })}
          placeholder="9876543210" />

        {/* Address */}
        <div style={{ gridColumn: "1 / -1" }}>
          <div style={{ fontSize: 12, fontWeight: 700, color: "var(--text-muted)", marginBottom: 10, textTransform: "uppercase", letterSpacing: 1 }}>
            Address
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
            <FormField label="Street" span={2}
              value={form.street} onChange={(v) => setForm({ ...form, street: v })}
              placeholder="Street / Area" />
            <FormField label="City *"
              value={form.city} onChange={(v) => setForm({ ...form, city: v })}
              placeholder="City" />
            <FormField label="State"
              value={form.state} onChange={(v) => setForm({ ...form, state: v })}
              placeholder="State" />
            <FormField label="Pincode"
              value={form.pincode} onChange={(v) => setForm({ ...form, pincode: v })}
              placeholder="560001" />
          </div>
        </div>
      </div>

      <ModalFooter onClose={onClose} onSubmit={handleSubmit} loading={loading} label="Add Restaurant" />
    </Modal>
  );
}

// ══════════════════════════════════════════════════════════════
// ADD MENU ITEM MODAL
// ══════════════════════════════════════════════════════════════
export function AddMenuItemModal({ restaurants = [], onClose, onSuccess }) {
  const [form, setForm] = useState({
    restaurantId: restaurants[0]?._id || "",
    name: "", description: "", price: "",
    discountedPrice: "", category: "",
    isVeg: true, isBestseller: false,
    calories: "", isAvailable: true,
  });
  const [loading, setLoading] = useState(false);

  const CATEGORIES = ["Bestsellers", "Starters", "Main Course", "Biryani", "Pizzas", "Burgers", "Sides", "Desserts", "Drinks"];

  const handleSubmit = async () => {
    if (!form.name || !form.price || !form.restaurantId || !form.category) {
      toast.error("Name, price, category and restaurant are required.");
      return;
    }
    setLoading(true);
    try {
      await api.post("/menu", {
        restaurant: form.restaurantId,
        name: form.name,
        description: form.description,
        price: parseFloat(form.price),
        discountedPrice: form.discountedPrice ? parseFloat(form.discountedPrice) : undefined,
        category: form.category,
        isVeg: form.isVeg,
        isBestseller: form.isBestseller,
        calories: form.calories ? parseInt(form.calories) : undefined,
        isAvailable: form.isAvailable,
      });
      toast.success("Menu item added! 🍔");
      onSuccess?.();
      onClose();
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to add item.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal title="Add Menu Item" onClose={onClose}>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>

        {/* Restaurant select */}
        <div style={{ gridColumn: "1 / -1" }}>
          <label style={labelStyle}>Restaurant *</label>
          <select value={form.restaurantId}
            onChange={(e) => setForm({ ...form, restaurantId: e.target.value })}
            style={inputStyle}>
            {restaurants.map((r) => (
              <option key={r._id} value={r._id}>{r.name}</option>
            ))}
          </select>
        </div>

        <FormField label="Item Name *" span={2}
          value={form.name} onChange={(v) => setForm({ ...form, name: v })}
          placeholder="e.g. Classic Smash Burger" />
        <FormField label="Description" span={2}
          value={form.description} onChange={(v) => setForm({ ...form, description: v })}
          placeholder="Short description of the item..." textarea />

        {/* Category dropdown */}
        <div>
          <label style={labelStyle}>Category *</label>
          <select value={form.category}
            onChange={(e) => setForm({ ...form, category: e.target.value })}
            style={inputStyle}>
            <option value="">Select category</option>
            {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>

        <FormField label="Calories"
          value={form.calories} onChange={(v) => setForm({ ...form, calories: v })}
          type="number" placeholder="e.g. 520" />
        <FormField label="Price (₹) *"
          value={form.price} onChange={(v) => setForm({ ...form, price: v })}
          type="number" placeholder="199" />
        <FormField label="Discounted Price (₹)"
          value={form.discountedPrice} onChange={(v) => setForm({ ...form, discountedPrice: v })}
          type="number" placeholder="179 (optional)" />

        {/* Toggles */}
        <div style={{ gridColumn: "1 / -1", display: "flex", gap: 16, flexWrap: "wrap" }}>
          {[
            { key: "isVeg", label: "🥗 Vegetarian" },
            { key: "isBestseller", label: "⭐ Bestseller" },
            { key: "isAvailable", label: "✅ Available" },
          ].map((toggle) => (
            <label key={toggle.key} style={{
              display: "flex", alignItems: "center", gap: 8,
              cursor: "pointer", fontSize: 14, fontWeight: 500,
              color: "var(--text-secondary)",
            }}>
              <div
                onClick={() => setForm({ ...form, [toggle.key]: !form[toggle.key] })}
                style={{
                  width: 42, height: 24, borderRadius: 99,
                  background: form[toggle.key] ? "var(--accent)" : "var(--bg-secondary)",
                  border: "1px solid var(--border)",
                  position: "relative", cursor: "pointer", transition: "background 0.2s",
                }}>
                <div style={{
                  position: "absolute", top: 3,
                  left: form[toggle.key] ? 20 : 3,
                  width: 16, height: 16, borderRadius: "50%",
                  background: "#fff", transition: "left 0.2s",
                }} />
              </div>
              {toggle.label}
            </label>
          ))}
        </div>
      </div>

      <ModalFooter onClose={onClose} onSubmit={handleSubmit} loading={loading} label="Add Item" />
    </Modal>
  );
}

// ══════════════════════════════════════════════════════════════
// ADD COUPON MODAL
// ══════════════════════════════════════════════════════════════
export function AddCouponModal({ onClose, onSuccess }) {
  const [form, setForm] = useState({
    code: "", discountType: "percentage",
    discountValue: "", maxDiscount: "",
    minOrderValue: "", usageLimit: 100,
    validFrom: "", validTill: "",
  });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    if (!form.code || !form.discountValue) {
      toast.error("Code and discount value are required.");
      return;
    }
    setLoading(true);
    try {
      await api.post("/admin/coupons", {
        code: form.code.toUpperCase(),
        discountType: form.discountType,
        discountValue: parseFloat(form.discountValue),
        maxDiscount: form.maxDiscount ? parseFloat(form.maxDiscount) : undefined,
        minOrderValue: parseFloat(form.minOrderValue) || 0,
        usageLimit: parseInt(form.usageLimit),
        validFrom: form.validFrom || undefined,
        validTill: form.validTill || undefined,
        isActive: true,
      });
      toast.success("Coupon created! 🏷️");
      onSuccess?.();
      onClose();
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to create coupon.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal title="Create Coupon" onClose={onClose}>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
        <FormField label="Coupon Code *"
          value={form.code} onChange={(v) => setForm({ ...form, code: v.toUpperCase() })}
          placeholder="e.g. RUSH20" />

        {/* Discount Type */}
        <div>
          <label style={labelStyle}>Discount Type *</label>
          <select value={form.discountType}
            onChange={(e) => setForm({ ...form, discountType: e.target.value })}
            style={inputStyle}>
            <option value="percentage">Percentage (%)</option>
            <option value="flat">Flat Amount (₹)</option>
          </select>
        </div>

        <FormField label={`Discount Value (${form.discountType === "percentage" ? "%" : "₹"}) *`}
          value={form.discountValue} onChange={(v) => setForm({ ...form, discountValue: v })}
          type="number" placeholder={form.discountType === "percentage" ? "20" : "50"} />
        <FormField label="Max Discount (₹)"
          value={form.maxDiscount} onChange={(v) => setForm({ ...form, maxDiscount: v })}
          type="number" placeholder="100 (optional)" />
        <FormField label="Min Order Value (₹)"
          value={form.minOrderValue} onChange={(v) => setForm({ ...form, minOrderValue: v })}
          type="number" placeholder="200" />
        <FormField label="Usage Limit"
          value={form.usageLimit} onChange={(v) => setForm({ ...form, usageLimit: v })}
          type="number" placeholder="100" />
        <FormField label="Valid From" type="date"
          value={form.validFrom} onChange={(v) => setForm({ ...form, validFrom: v })} />
        <FormField label="Valid Till" type="date"
          value={form.validTill} onChange={(v) => setForm({ ...form, validTill: v })} />
      </div>

      <ModalFooter onClose={onClose} onSubmit={handleSubmit} loading={loading} label="Create Coupon" />
    </Modal>
  );
}

// ══════════════════════════════════════════════════════════════
// SHARED UI COMPONENTS
// ══════════════════════════════════════════════════════════════
const labelStyle = {
  fontSize: 12, fontWeight: 600, color: "var(--text-muted)",
  display: "block", marginBottom: 6, textTransform: "uppercase", letterSpacing: 0.5,
};

const inputStyle = {
  width: "100%", padding: "11px 14px", borderRadius: 10,
  background: "var(--bg-secondary)", border: "1px solid var(--border)",
  color: "var(--text-primary)", fontSize: 14,
  fontFamily: "var(--font-body)", outline: "none",
};

function FormField({ label, value, onChange, placeholder, type = "text", span, textarea }) {
  return (
    <div style={{ gridColumn: span === 2 ? "1 / -1" : "auto" }}>
      <label style={labelStyle}>{label}</label>
      {textarea ? (
        <textarea value={value} onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder} rows={3}
          style={{ ...inputStyle, resize: "vertical", lineHeight: 1.5 }}
          onFocus={(e) => e.target.style.borderColor = "var(--accent)"}
          onBlur={(e) => e.target.style.borderColor = "var(--border)"}
        />
      ) : (
        <input type={type} value={value} onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          style={inputStyle}
          onFocus={(e) => e.target.style.borderColor = "var(--accent)"}
          onBlur={(e) => e.target.style.borderColor = "var(--border)"}
        />
      )}
    </div>
  );
}

function Modal({ title, children, onClose }) {
  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
        onClick={onClose}
        style={{
          position: "fixed", inset: 0, background: "rgba(0,0,0,0.7)",
          backdropFilter: "blur(4px)", zIndex: 999,
          display: "flex", alignItems: "center", justifyContent: "center", padding: 20,
        }}>
        <motion.div
          initial={{ scale: 0.92, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.92, opacity: 0 }}
          onClick={(e) => e.stopPropagation()}
          style={{
            background: "var(--bg-card)", borderRadius: 24,
            border: "1px solid var(--border)",
            width: "100%", maxWidth: 560,
            maxHeight: "90vh", overflowY: "auto",
            padding: "28px 28px 24px",
          }}>
          {/* Modal Header */}
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
            <h2 style={{ fontSize: 20, fontWeight: 800, letterSpacing: "-0.5px" }}>{title}</h2>
            <motion.button whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}
              onClick={onClose}
              style={{
                width: 36, height: 36, borderRadius: 10,
                background: "var(--bg-secondary)", border: "1px solid var(--border)",
                color: "var(--text-secondary)", display: "flex",
                alignItems: "center", justifyContent: "center", cursor: "pointer",
              }}>
              <FiX size={16} />
            </motion.button>
          </div>
          {children}
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

function ModalFooter({ onClose, onSubmit, loading, label }) {
  return (
    <div style={{ display: "flex", gap: 10, marginTop: 24 }}>
      <button onClick={onClose}
        style={{
          flex: 1, padding: "13px", borderRadius: 12,
          background: "var(--bg-secondary)", border: "1px solid var(--border)",
          color: "var(--text-secondary)", fontFamily: "var(--font-body)",
          fontWeight: 600, fontSize: 14, cursor: "pointer",
        }}>
        Cancel
      </button>
      <motion.button whileHover={!loading ? { scale: 1.02, boxShadow: "var(--shadow-accent)" } : {}}
        whileTap={!loading ? { scale: 0.97 } : {}}
        onClick={onSubmit} disabled={loading}
        style={{
          flex: 2, padding: "13px", borderRadius: 12,
          background: loading ? "var(--text-muted)" : "var(--accent)",
          border: "none", color: "#fff",
          fontFamily: "var(--font-body)", fontWeight: 700, fontSize: 15,
          cursor: loading ? "not-allowed" : "pointer",
          display: "flex", alignItems: "center", justifyContent: "center", gap: 8,
        }}>
        {loading ? "Saving..." : <><FiSave size={15} /> {label}</>}
      </motion.button>
    </div>
  );
}