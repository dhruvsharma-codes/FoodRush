import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { useDispatch, useSelector } from "react-redux";
import toast from "react-hot-toast";
import {
  FiStar, FiClock, FiTruck, FiPlus, FiMinus,
  FiHeart, FiShare2, FiChevronRight, FiArrowLeft
} from "react-icons/fi";
import { addToCart, removeFromCart } from "../store/slices/cartSlice";
import api from "../api/axios";

// ── Mock data (used when backend has no data yet) ──────────────────────────
const MOCK_RESTAURANT = {
  _id: "r1",
  name: "Burger Barn",
  cuisine: ["Burgers", "Fast Food", "Snacks"],
  rating: 4.5,
  totalReviews: 320,
  deliveryTime: 25,
  deliveryFee: 20,
  minOrder: 150,
  isOpen: true,
  description: "Best burgers in town — flame-grilled to perfection since 2010.",
  offers: [{ title: "20% OFF above ₹300", discount: 20, code: "RUSH20" }],
};

const MOCK_MENU = [
  {
    category: "Bestsellers",
    items: [
      { _id: "m1", name: "Classic Smash Burger", price: 199, discountedPrice: 179, isVeg: false, isBestseller: true, calories: 520, description: "Double smash patty, cheddar, secret sauce, brioche bun.", rating: 4.7 },
      { _id: "m2", name: "Crispy Chicken Burger", price: 219, isVeg: false, isBestseller: true, calories: 480, description: "Crispy fried chicken, coleslaw, sriracha mayo.", rating: 4.6 },
    ],
  },
  {
    category: "Vegetarian",
    items: [
      { _id: "m3", name: "Mushroom Swiss Burger", price: 179, isVeg: true, calories: 420, description: "Sautéed mushrooms, Swiss cheese, garlic aioli.", rating: 4.4 },
      { _id: "m4", name: "Paneer Tikka Burger", price: 169, isVeg: true, isBestseller: true, calories: 390, description: "Spiced paneer tikka, mint chutney, onion rings.", rating: 4.5 },
    ],
  },
  {
    category: "Sides & Fries",
    items: [
      { _id: "m5", name: "Loaded Cheese Fries", price: 129, isVeg: true, calories: 380, description: "Crispy fries smothered in nacho cheese sauce & jalapeños.", rating: 4.3 },
      { _id: "m6", name: "Onion Rings", price: 99, isVeg: true, calories: 280, description: "Golden battered onion rings with dipping sauce.", rating: 4.2 },
    ],
  },
  {
    category: "Drinks",
    items: [
      { _id: "m7", name: "Thick Milkshake", price: 149, isVeg: true, calories: 320, description: "Choose from chocolate, vanilla, or strawberry.", rating: 4.6 },
      { _id: "m8", name: "Fresh Lemonade", price: 79, isVeg: true, calories: 120, description: "Freshly squeezed lemonade with mint.", rating: 4.4 },
    ],
  },
];

// ── Helpers ────────────────────────────────────────────────────────────────
function groupByCategory(items) {
  return items.reduce((acc, item) => {
    const cat = item.category || "Menu";
    if (!acc[cat]) acc[cat] = [];
    acc[cat].push(item);
    return acc;
  }, {});
}

// ── Main Component ─────────────────────────────────────────────────────────
export default function RestaurantDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { items: cartItems, restaurantId: cartRestaurantId } = useSelector((s) => s.cart);

  const [restaurant, setRestaurant] = useState(null);
  const [menuGroups, setMenuGroups] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState(0);
  const [filter, setFilter] = useState("all"); // all | veg | nonveg
  const [liked, setLiked] = useState(false);
  const [showCartBar, setShowCartBar] = useState(false);

  const totalCartItems = cartItems.reduce((a, i) => a + i.quantity, 0);
  const cartTotal = cartItems.reduce((a, i) => a + i.price * i.quantity, 0);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [resRes, menuRes] = await Promise.all([
          api.get(`/restaurants/${id}`),
          api.get(`/menu/restaurant/${id}`),
        ]);
        setRestaurant(resRes.data.restaurant);
        const grouped = groupByCategory(menuRes.data.items);
        setMenuGroups(Object.entries(grouped).map(([cat, items]) => ({ category: cat, items })));
      } catch {
        setRestaurant(MOCK_RESTAURANT);
        setMenuGroups(MOCK_MENU);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [id]);

  useEffect(() => {
    setShowCartBar(cartItems.length > 0 && cartRestaurantId === (restaurant?._id || id));
  }, [cartItems, cartRestaurantId, restaurant, id]);

  const getItemQty = (itemId) => {
    const found = cartItems.find((i) => i._id === itemId);
    return found ? found.quantity : 0;
  };

  const handleAdd = (item) => {
    dispatch(addToCart({ item: { _id: item._id, name: item.name, price: item.discountedPrice || item.price, image: item.image }, restaurantId: restaurant?._id || id }));
    toast.success(`${item.name} added!`, { duration: 1500 });
  };

  const handleRemove = (itemId) => dispatch(removeFromCart(itemId));

  if (loading) return <PageLoader />;
  if (!restaurant) return null;

  const allCategories = menuGroups.map((g) => g.category);

  return (
    <div style={{ paddingTop: "var(--nav-height)", background: "var(--bg-primary)", minHeight: "100vh" }}>

      {/* ── HERO BANNER ── */}
      <div style={{ position: "relative", height: 280, background: "var(--bg-secondary)", overflow: "hidden" }}>
        {/* Gradient overlay */}
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to bottom, rgba(15,14,13,0.3) 0%, rgba(15,14,13,0.85) 100%)", zIndex: 1 }} />

        {/* Emoji placeholder (replace with real image) */}
        <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 120, opacity: 0.15 }}>
          🍔
        </div>

        {/* Back button */}
        <motion.button
          initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}
          whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
          onClick={() => navigate(-1)}
          style={{
            position: "absolute", top: 20, left: "5%", zIndex: 2,
            width: 40, height: 40, borderRadius: 12,
            background: "rgba(15,14,13,0.7)", backdropFilter: "blur(10px)",
            border: "1px solid var(--border)", color: "var(--text-primary)",
            display: "flex", alignItems: "center", justifyContent: "center",
          }}>
          <FiArrowLeft size={18} />
        </motion.button>

        {/* Like + Share */}
        <div style={{ position: "absolute", top: 20, right: "5%", zIndex: 2, display: "flex", gap: 10 }}>
          {[
            { icon: <FiShare2 size={16} />, action: () => toast.success("Link copied!") },
            {
              icon: <FiHeart size={16} fill={liked ? "var(--accent)" : "none"} color={liked ? "var(--accent)" : "currentColor"} />,
              action: () => { setLiked(!liked); toast.success(liked ? "Removed from favorites" : "Added to favorites ❤️"); }
            },
          ].map((btn, i) => (
            <motion.button key={i} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
              onClick={btn.action}
              style={{
                width: 40, height: 40, borderRadius: 12,
                background: "rgba(15,14,13,0.7)", backdropFilter: "blur(10px)",
                border: "1px solid var(--border)", color: "var(--text-primary)",
                display: "flex", alignItems: "center", justifyContent: "center",
              }}>
              {btn.icon}
            </motion.button>
          ))}
        </div>

        {/* Restaurant info overlay */}
        <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, zIndex: 2, padding: "24px 5%" }}>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
            {!restaurant.isOpen && (
              <span style={{ display: "inline-block", background: "var(--danger)", color: "#fff", padding: "3px 10px", borderRadius: 6, fontSize: 12, fontWeight: 700, marginBottom: 8 }}>
                Currently Closed
              </span>
            )}
            <h1 style={{ fontSize: "clamp(26px, 4vw, 40px)", fontWeight: 800, letterSpacing: "-1px", marginBottom: 8 }}>
              {restaurant.name}
            </h1>
            <p style={{ color: "var(--text-secondary)", fontSize: 14, marginBottom: 12 }}>
              {restaurant.cuisine?.join(" • ")}
            </p>
            <div style={{ display: "flex", gap: 20, flexWrap: "wrap" }}>
              {[
                { icon: <FiStar size={13} />, value: `${restaurant.rating || "4.2"} (${restaurant.totalReviews || 120}+)`, color: "var(--accent)" },
                { icon: <FiClock size={13} />, value: `${restaurant.deliveryTime || 30} min`, color: "var(--text-secondary)" },
                { icon: <FiTruck size={13} />, value: `₹${restaurant.deliveryFee || 30} delivery`, color: "var(--text-secondary)" },
              ].map((s) => (
                <div key={s.value} style={{ display: "flex", alignItems: "center", gap: 5, color: s.color, fontSize: 13, fontWeight: 500 }}>
                  {s.icon} {s.value}
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      {/* ── OFFER STRIP ── */}
      {restaurant.offers?.length > 0 && (
        <div style={{ background: "var(--accent-soft)", borderBottom: "1px solid var(--border-hover)", padding: "10px 5%", display: "flex", gap: 20, overflowX: "auto" }}>
          {restaurant.offers.map((o, i) => (
            <div key={i} style={{ display: "flex", alignItems: "center", gap: 8, flexShrink: 0 }}>
              <span style={{ fontSize: 16 }}>🏷️</span>
              <span style={{ fontSize: 13, fontWeight: 600, color: "var(--accent)" }}>{o.title}</span>
              {o.code && (
                <span style={{ fontSize: 12, background: "var(--accent)", color: "#fff", padding: "2px 8px", borderRadius: 6, fontWeight: 700 }}>
                  {o.code}
                </span>
              )}
            </div>
          ))}
        </div>
      )}

      {/* ── MAIN CONTENT ── */}
      <div style={{ maxWidth: 1100, margin: "0 auto", padding: "0 5%", display: "grid", gridTemplateColumns: "220px 1fr", gap: 32, paddingTop: 32, paddingBottom: 120 }}>

        {/* ── SIDEBAR: Category Nav ── */}
        <div className="cat-sidebar" style={{ position: "sticky", top: "calc(var(--nav-height) + 16px)", height: "fit-content" }}>
          {/* Veg/NonVeg filter */}
          <div style={{ display: "flex", background: "var(--bg-card)", borderRadius: 12, border: "1px solid var(--border)", padding: 4, marginBottom: 20, gap: 4 }}>
            {[["all", "All"], ["veg", "🥗 Veg"], ["nonveg", "🍗 Non-Veg"]].map(([val, label]) => (
              <button key={val} onClick={() => setFilter(val)}
                style={{
                  flex: 1, padding: "7px 4px", borderRadius: 9, border: "none",
                  background: filter === val ? "var(--accent)" : "transparent",
                  color: filter === val ? "#fff" : "var(--text-secondary)",
                  fontFamily: "var(--font-body)", fontSize: 12, fontWeight: 600, cursor: "pointer",
                  transition: "all 0.2s",
                }}>
                {label}
              </button>
            ))}
          </div>

          {allCategories.map((cat, i) => (
            <motion.button key={cat} whileHover={{ x: 4 }}
              onClick={() => {
                setActiveCategory(i);
                document.getElementById(`cat-${i}`)?.scrollIntoView({ behavior: "smooth", block: "start" });
              }}
              style={{
                width: "100%", textAlign: "left", padding: "11px 14px",
                borderRadius: 10, border: "none",
                background: activeCategory === i ? "var(--accent-soft)" : "transparent",
                color: activeCategory === i ? "var(--accent)" : "var(--text-secondary)",
                fontFamily: "var(--font-body)", fontSize: 13, fontWeight: activeCategory === i ? 700 : 400,
                cursor: "pointer", display: "flex", justifyContent: "space-between", alignItems: "center",
                transition: "all 0.2s",
              }}>
              {cat}
              {activeCategory === i && <FiChevronRight size={14} />}
            </motion.button>
          ))}
        </div>

        {/* ── MENU ITEMS ── */}
        <div>
          {menuGroups.map((group, gi) => {
            const filtered = group.items.filter((item) => {
              if (filter === "veg") return item.isVeg;
              if (filter === "nonveg") return !item.isVeg;
              return true;
            });
            if (filtered.length === 0) return null;
            return (
              <div key={group.category} id={`cat-${gi}`} style={{ marginBottom: 40 }}>
                <h2 style={{ fontSize: 20, fontWeight: 800, letterSpacing: "-0.5px", marginBottom: 4 }}>
                  {group.category}
                </h2>
                <p style={{ color: "var(--text-muted)", fontSize: 13, marginBottom: 20 }}>
                  {filtered.length} item{filtered.length !== 1 ? "s" : ""}
                </p>
                <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                  {filtered.map((item, ii) => (
                    <MenuItemCard
                      key={item._id}
                      item={item}
                      qty={getItemQty(item._id)}
                      onAdd={() => handleAdd(item)}
                      onRemove={() => handleRemove(item._id)}
                      index={ii}
                    />
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* ── FLOATING CART BAR ── */}
      <AnimatePresence>
        {showCartBar && (
          <motion.div
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 100, opacity: 0 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            style={{
              position: "fixed", bottom: 24, left: "50%", transform: "translateX(-50%)",
              zIndex: 200, width: "calc(100% - 40px)", maxWidth: 500,
            }}>
            <motion.button
              whileHover={{ scale: 1.02, boxShadow: "0 20px 60px rgba(249,115,22,0.4)" }}
              whileTap={{ scale: 0.98 }}
              onClick={() => navigate("/cart")}
              style={{
                width: "100%", padding: "16px 24px", borderRadius: 18,
                background: "var(--accent)", border: "none", color: "#fff",
                fontFamily: "var(--font-body)", fontWeight: 700, fontSize: 16,
                display: "flex", alignItems: "center", justifyContent: "space-between",
                boxShadow: "0 12px 40px rgba(249,115,22,0.35)",
                cursor: "pointer",
              }}>
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <span style={{
                  background: "rgba(255,255,255,0.25)", borderRadius: 8,
                  padding: "3px 10px", fontSize: 14,
                }}>
                  {totalCartItems} item{totalCartItems !== 1 ? "s" : ""}
                </span>
                <span>View Cart</span>
              </div>
              <span style={{ fontWeight: 800 }}>₹{cartTotal}</span>
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        .cat-sidebar { display: block; }
        @media (max-width: 768px) {
          .cat-sidebar { display: none !important; }
          div[style*="grid-template-columns: 220px"] { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
}

// ── Menu Item Card ─────────────────────────────────────────────────────────
function MenuItemCard({ item, qty, onAdd, onRemove, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.04, duration: 0.35 }}
      whileHover={{ borderColor: "var(--border-hover)" }}
      style={{
        background: "var(--bg-card)", borderRadius: 16,
        border: "1px solid var(--border)", padding: "18px 20px",
        display: "flex", gap: 16, alignItems: "flex-start",
        transition: "border-color 0.2s",
      }}>
      {/* Info */}
      <div style={{ flex: 1 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6 }}>
          {/* Veg/NonVeg dot */}
          <div style={{
            width: 16, height: 16, borderRadius: 3, flexShrink: 0,
            border: `2px solid ${item.isVeg ? "var(--success)" : "var(--danger)"}`,
            display: "flex", alignItems: "center", justifyContent: "center",
          }}>
            <div style={{ width: 8, height: 8, borderRadius: "50%", background: item.isVeg ? "var(--success)" : "var(--danger)" }} />
          </div>
          {item.isBestseller && (
            <span style={{ fontSize: 11, fontWeight: 700, color: "#f59e0b", background: "rgba(245,158,11,0.12)", padding: "2px 8px", borderRadius: 6 }}>
              ★ BESTSELLER
            </span>
          )}
        </div>

        <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 4 }}>{item.name}</h3>
        <p style={{ fontSize: 13, color: "var(--text-muted)", lineHeight: 1.5, marginBottom: 8 }}>
          {item.description}
        </p>

        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <div>
            <span style={{ fontSize: 16, fontWeight: 800, color: "var(--text-primary)" }}>
              ₹{item.discountedPrice || item.price}
            </span>
            {item.discountedPrice && (
              <span style={{ fontSize: 13, color: "var(--text-muted)", textDecoration: "line-through", marginLeft: 6 }}>
                ₹{item.price}
              </span>
            )}
          </div>
          {item.calories && (
            <span style={{ fontSize: 12, color: "var(--text-muted)" }}>
              🔥 {item.calories} kcal
            </span>
          )}
          {item.rating && (
            <span style={{ fontSize: 12, color: "var(--accent)", fontWeight: 600 }}>
              ⭐ {item.rating}
            </span>
          )}
        </div>
      </div>

      {/* Image + Add Button */}
      <div style={{ flexShrink: 0, display: "flex", flexDirection: "column", alignItems: "center", gap: 10 }}>
        <div style={{
          width: 90, height: 90, borderRadius: 12,
          background: "var(--bg-secondary)",
          display: "flex", alignItems: "center", justifyContent: "center",
          fontSize: 40, overflow: "hidden",
        }}>
          {item.image
            ? <img src={item.image} alt={item.name} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
            : <span>{item.isVeg ? "🥗" : "🍔"}</span>
          }
        </div>

        {/* Add / Qty control */}
        <AnimatePresence mode="wait">
          {qty === 0 ? (
            <motion.button key="add"
              initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
              onClick={onAdd}
              style={{
                width: 90, padding: "8px 0", borderRadius: 10,
                background: "var(--accent-soft)", border: "1px solid var(--border-hover)",
                color: "var(--accent)", fontFamily: "var(--font-body)",
                fontWeight: 700, fontSize: 14, cursor: "pointer",
                display: "flex", alignItems: "center", justifyContent: "center", gap: 4,
              }}>
              <FiPlus size={14} /> ADD
            </motion.button>
          ) : (
            <motion.div key="qty"
              initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              style={{
                display: "flex", alignItems: "center", gap: 8,
                background: "var(--accent)", borderRadius: 10, padding: "6px 10px",
                width: 90, justifyContent: "space-between",
              }}>
              <motion.button whileTap={{ scale: 0.85 }} onClick={onRemove}
                style={{ background: "none", border: "none", color: "#fff", padding: 0, cursor: "pointer", display: "flex", alignItems: "center" }}>
                <FiMinus size={14} />
              </motion.button>
              <span style={{ color: "#fff", fontWeight: 800, fontSize: 15 }}>{qty}</span>
              <motion.button whileTap={{ scale: 0.85 }} onClick={onAdd}
                style={{ background: "none", border: "none", color: "#fff", padding: 0, cursor: "pointer", display: "flex", alignItems: "center" }}>
                <FiPlus size={14} />
              </motion.button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}

// ── Page Loader ────────────────────────────────────────────────────────────
function PageLoader() {
  return (
    <div style={{ paddingTop: "var(--nav-height)" }}>
      <div style={{ height: 280, background: "var(--bg-secondary)", animation: "pulse 1.5s infinite" }} />
      <div style={{ maxWidth: 1100, margin: "32px auto", padding: "0 5%", display: "flex", flexDirection: "column", gap: 16 }}>
        {[...Array(4)].map((_, i) => (
          <div key={i} style={{ height: 120, borderRadius: 16, background: "var(--bg-card)", animation: "pulse 1.5s infinite", animationDelay: `${i * 0.1}s` }} />
        ))}
      </div>
      <style>{`@keyframes pulse { 0%,100%{opacity:1} 50%{opacity:0.5} }`}</style>
    </div>
  );
}