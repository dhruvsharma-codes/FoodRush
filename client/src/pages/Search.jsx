import { useState, useEffect, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate, useSearchParams, Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import toast from "react-hot-toast";
import {
  FiSearch, FiX, FiStar, FiClock,
  FiTruck, FiFilter, FiArrowRight, FiPlus
} from "react-icons/fi";
import { addToCart } from "../store/slices/cartSlice";
import api from "../api/axios";

// ── Mock data ──────────────────────────────────────────────────────────────
const MOCK_RESTAURANTS = [
  { _id: "r1", name: "Burger Barn",  cuisine: ["Burgers", "Fast Food"], rating: 4.5, deliveryTime: 25, deliveryFee: 20, isOpen: true  },
  { _id: "r2", name: "Pizza Palace", cuisine: ["Pizza", "Italian"],     rating: 4.3, deliveryTime: 35, deliveryFee: 30, isOpen: true  },
  { _id: "r3", name: "Spice Route",  cuisine: ["Indian", "Biryani"],    rating: 4.7, deliveryTime: 40, deliveryFee: 25, isOpen: true  },
  { _id: "r4", name: "Sushi Stop",   cuisine: ["Japanese", "Sushi"],    rating: 4.6, deliveryTime: 45, deliveryFee: 40, isOpen: false },
  { _id: "r5", name: "Taco Fiesta",  cuisine: ["Mexican", "Tacos"],     rating: 4.2, deliveryTime: 30, deliveryFee: 20, isOpen: true  },
];

const MOCK_ITEMS = [
  { _id: "m1", name: "Classic Smash Burger",  price: 179, isVeg: false, category: "Burgers",   rating: 4.7, restaurant: { _id: "r1", name: "Burger Barn" }  },
  { _id: "m2", name: "Margherita Pizza",       price: 249, isVeg: true,  category: "Pizzas",    rating: 4.5, restaurant: { _id: "r2", name: "Pizza Palace" } },
  { _id: "m3", name: "Chicken Biryani",        price: 249, isVeg: false, category: "Biryani",   rating: 4.8, restaurant: { _id: "r3", name: "Spice Route" }  },
  { _id: "m4", name: "Paneer Tikka Burger",    price: 169, isVeg: true,  category: "Burgers",   rating: 4.5, restaurant: { _id: "r1", name: "Burger Barn" }  },
  { _id: "m5", name: "Butter Chicken",         price: 279, isVeg: false, category: "Curry",     rating: 4.7, restaurant: { _id: "r3", name: "Spice Route" }  },
  { _id: "m6", name: "Pepperoni Pizza",        price: 349, isVeg: false, category: "Pizzas",    rating: 4.7, restaurant: { _id: "r2", name: "Pizza Palace" } },
  { _id: "m7", name: "Loaded Cheese Fries",    price: 129, isVeg: true,  category: "Sides",     rating: 4.3, restaurant: { _id: "r1", name: "Burger Barn" }  },
  { _id: "m8", name: "Mango Lassi",            price: 89,  isVeg: true,  category: "Drinks",    rating: 4.7, restaurant: { _id: "r3", name: "Spice Route" }  },
];

const POPULAR_SEARCHES = ["Burger", "Pizza", "Biryani", "Sushi", "Tacos", "Pasta", "Noodles", "Ice Cream"];

const FILTERS = [
  { id: "all",     label: "All" },
  { id: "veg",     label: "🥗 Veg Only" },
  { id: "rating",  label: "⭐ Top Rated" },
  { id: "fast",    label: "⚡ Fast Delivery" },
];

// ── Debounce hook ──────────────────────────────────────────────────────────
function useDebounce(value, delay = 400) {
  const [debounced, setDebounced] = useState(value);
  useEffect(() => {
    const id = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(id);
  }, [value, delay]);
  return debounced;
}

// ══════════════════════════════════════════════════════════════════════════
// MAIN SEARCH PAGE
// ══════════════════════════════════════════════════════════════════════════
export default function Search() {
  const [searchParams]                  = useSearchParams();
  const navigate                        = useNavigate();
  const dispatch                        = useDispatch();
  const { restaurantId: cartRestId }    = useSelector((s) => s.cart);
  const inputRef                        = useRef(null);

  const [query,       setQuery]       = useState(searchParams.get("q") || "");
  const [activeFilter, setActiveFilter] = useState("all");
  const [activeTab,   setActiveTab]   = useState("all"); // all | restaurants | dishes
  const [loading,     setLoading]     = useState(false);
  const [restaurants, setRestaurants] = useState([]);
  const [menuItems,   setMenuItems]   = useState([]);
  const [searched,    setSearched]    = useState(false);

  const debouncedQuery = useDebounce(query, 400);

  // Auto-focus input
  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  // Search when query changes
  useEffect(() => {
    if (!debouncedQuery.trim()) {
      setRestaurants([]);
      setMenuItems([]);
      setSearched(false);
      return;
    }
    doSearch(debouncedQuery);
  }, [debouncedQuery]);

  const doSearch = async (q) => {
    setLoading(true);
    setSearched(true);
    try {
      const [restRes, menuRes] = await Promise.all([
        api.get(`/restaurants?search=${encodeURIComponent(q)}`),
        api.get(`/menu/search?q=${encodeURIComponent(q)}`),
      ]);
      setRestaurants(restRes.data.restaurants);
      setMenuItems(menuRes.data.items);
    } catch {
      // Use mock data filtered by query
      const q_lower = q.toLowerCase();
      setRestaurants(MOCK_RESTAURANTS.filter((r) =>
        r.name.toLowerCase().includes(q_lower) ||
        r.cuisine.some((c) => c.toLowerCase().includes(q_lower))
      ));
      setMenuItems(MOCK_ITEMS.filter((i) =>
        i.name.toLowerCase().includes(q_lower) ||
        i.category.toLowerCase().includes(q_lower)
      ));
    } finally {
      setLoading(false);
    }
  };

  // Apply filters
  const applyFilters = (items, type) => {
    let filtered = [...items];
    if (activeFilter === "veg" && type === "menu") {
      filtered = filtered.filter((i) => i.isVeg);
    }
    if (activeFilter === "rating") {
      filtered = filtered.sort((a, b) => (b.rating || 0) - (a.rating || 0));
    }
    if (activeFilter === "fast" && type === "restaurant") {
      filtered = filtered.sort((a, b) => (a.deliveryTime || 99) - (b.deliveryTime || 99));
    }
    return filtered;
  };

  const filteredRestaurants = applyFilters(restaurants, "restaurant");
  const filteredItems       = applyFilters(menuItems, "menu");
  const totalResults        = filteredRestaurants.length + filteredItems.length;

  const handleAddToCart = (item) => {
    if (cartRestId && cartRestId !== item.restaurant._id) {
      if (!window.confirm("Adding from a different restaurant will clear your current cart. Continue?")) return;
    }
    dispatch(addToCart({
      item: { _id: item._id, name: item.name, price: item.price, image: item.image },
      restaurantId: item.restaurant._id,
    }));
    toast.success(`${item.name} added to cart!`);
  };

  return (
    <div style={{ paddingTop: "var(--nav-height)", minHeight: "100vh", background: "var(--bg-primary)" }}>
      <div style={{ maxWidth: 860, margin: "0 auto", padding: "32px 5% 80px" }}>

        {/* ── Search Input ── */}
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}
          style={{ marginBottom: 24 }}>
          <div style={{ position: "relative" }}>
            <FiSearch style={{
              position: "absolute", left: 18, top: "50%",
              transform: "translateY(-50%)", color: "var(--text-muted)",
              pointerEvents: "none",
            }} size={20} />
            <input
              ref={inputRef}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search food, restaurants, cuisines..."
              style={{
                width: "100%", padding: "16px 50px 16px 52px",
                borderRadius: 18, background: "var(--bg-card)",
                border: "1px solid var(--border)", color: "var(--text-primary)",
                fontSize: 16, fontFamily: "var(--font-body)", outline: "none",
                transition: "border-color 0.2s, box-shadow 0.2s",
              }}
              onFocus={(e) => {
                e.target.style.borderColor = "var(--accent)";
                e.target.style.boxShadow = "0 0 0 3px var(--accent-glow)";
              }}
              onBlur={(e) => {
                e.target.style.borderColor = "var(--border)";
                e.target.style.boxShadow = "none";
              }}
            />
            {query && (
              <motion.button initial={{ scale: 0 }} animate={{ scale: 1 }}
                onClick={() => { setQuery(""); inputRef.current?.focus(); }}
                style={{
                  position: "absolute", right: 14, top: "50%",
                  transform: "translateY(-50%)",
                  width: 28, height: 28, borderRadius: "50%",
                  background: "var(--bg-secondary)", border: "1px solid var(--border)",
                  color: "var(--text-muted)", display: "flex",
                  alignItems: "center", justifyContent: "center", cursor: "pointer",
                }}>
                <FiX size={14} />
              </motion.button>
            )}
          </div>

          {/* Results count */}
          {searched && !loading && (
            <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }}
              style={{ marginTop: 10, fontSize: 13, color: "var(--text-muted)" }}>
              {totalResults > 0
                ? <>{totalResults} results for <span style={{ color: "var(--accent)", fontWeight: 600 }}>"{query}"</span></>
                : <>No results for <span style={{ color: "var(--accent)", fontWeight: 600 }}>"{query}"</span></>
              }
            </motion.p>
          )}
        </motion.div>

        {/* ── Filters ── */}
        {searched && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}
            style={{ display: "flex", gap: 8, marginBottom: 20, flexWrap: "wrap" }}>
            {FILTERS.map((f) => (
              <motion.button key={f.id} whileTap={{ scale: 0.95 }}
                onClick={() => setActiveFilter(f.id)}
                style={{
                  padding: "7px 16px", borderRadius: 99, fontSize: 13, fontWeight: 600,
                  border: `1px solid ${activeFilter === f.id ? "var(--accent)" : "var(--border)"}`,
                  background: activeFilter === f.id ? "var(--accent-soft)" : "var(--bg-card)",
                  color: activeFilter === f.id ? "var(--accent)" : "var(--text-secondary)",
                  fontFamily: "var(--font-body)", cursor: "pointer", transition: "all 0.2s",
                }}>
                {f.label}
              </motion.button>
            ))}
          </motion.div>
        )}

        {/* ── Loading ── */}
        {loading && (
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {[...Array(4)].map((_, i) => (
              <div key={i} style={{ height: 80, borderRadius: 14, background: "var(--bg-card)", animation: "pulse 1.5s infinite", animationDelay: `${i * 0.1}s` }} />
            ))}
          </div>
        )}

        {/* ── Empty / Initial state ── */}
        {!loading && !searched && (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <h2 style={{ fontSize: 22, fontWeight: 800, marginBottom: 20 }}>Popular Searches</h2>
            <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginBottom: 40 }}>
              {POPULAR_SEARCHES.map((s, i) => (
                <motion.button key={s}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: i * 0.05 }}
                  whileHover={{ scale: 1.05, borderColor: "var(--accent)" }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setQuery(s)}
                  style={{
                    padding: "10px 20px", borderRadius: 99,
                    background: "var(--bg-card)", border: "1px solid var(--border)",
                    color: "var(--text-secondary)", fontFamily: "var(--font-body)",
                    fontSize: 14, fontWeight: 500, cursor: "pointer", transition: "all 0.2s",
                  }}>
                  🔍 {s}
                </motion.button>
              ))}
            </div>

            {/* Browse all */}
            <h2 style={{ fontSize: 22, fontWeight: 800, marginBottom: 16 }}>Browse Cuisines</h2>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(130px,1fr))", gap: 12 }}>
              {[
                { emoji: "🍕", name: "Pizza",   q: "pizza" },
                { emoji: "🍔", name: "Burgers",  q: "burger" },
                { emoji: "🍛", name: "Biryani",  q: "biryani" },
                { emoji: "🍣", name: "Sushi",    q: "sushi" },
                { emoji: "🌮", name: "Tacos",    q: "taco" },
                { emoji: "🍜", name: "Noodles",  q: "noodles" },
                { emoji: "🥗", name: "Salads",   q: "salad" },
                { emoji: "🍰", name: "Desserts", q: "dessert" },
              ].map((c, i) => (
                <motion.div key={c.name}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                  whileHover={{ y: -4, borderColor: "var(--accent)" }}
                  onClick={() => setQuery(c.q)}
                  style={{
                    background: "var(--bg-card)", borderRadius: 14,
                    border: "1px solid var(--border)", padding: "20px 12px",
                    textAlign: "center", cursor: "pointer", transition: "all 0.2s",
                  }}>
                  <div style={{ fontSize: 32, marginBottom: 8 }}>{c.emoji}</div>
                  <div style={{ fontSize: 13, fontWeight: 500, color: "var(--text-secondary)" }}>{c.name}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}

        {/* ── No Results ── */}
        {!loading && searched && totalResults === 0 && (
          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
            style={{ textAlign: "center", padding: "60px 24px" }}>
            <div style={{ fontSize: 64, marginBottom: 16 }}>🔍</div>
            <h3 style={{ fontSize: 22, fontWeight: 700, marginBottom: 8 }}>No results found</h3>
            <p style={{ color: "var(--text-secondary)", marginBottom: 24 }}>
              Try searching for something else or browse our restaurants
            </p>
            <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
              <button onClick={() => setQuery("")}
                style={{
                  padding: "11px 22px", borderRadius: 12,
                  background: "var(--bg-card)", border: "1px solid var(--border)",
                  color: "var(--text-secondary)", fontFamily: "var(--font-body)",
                  fontWeight: 600, cursor: "pointer",
                }}>
                Clear Search
              </button>
              <Link to="/restaurants">
                <motion.button whileHover={{ scale: 1.02, boxShadow: "var(--shadow-accent)" }}
                  style={{
                    padding: "11px 22px", borderRadius: 12,
                    background: "var(--accent)", border: "none", color: "#fff",
                    fontFamily: "var(--font-body)", fontWeight: 700, cursor: "pointer",
                    display: "flex", alignItems: "center", gap: 6,
                  }}>
                  Browse All <FiArrowRight size={14} />
                </motion.button>
              </Link>
            </div>
          </motion.div>
        )}

        {/* ── Results ── */}
        {!loading && searched && totalResults > 0 && (
          <div>
            {/* Tab switcher */}
            <div style={{
              display: "flex", background: "var(--bg-card)",
              borderRadius: 14, border: "1px solid var(--border)",
              padding: 4, marginBottom: 24, gap: 4,
            }}>
              {[
                ["all",         `All (${totalResults})`],
                ["restaurants", `Restaurants (${filteredRestaurants.length})`],
                ["dishes",      `Dishes (${filteredItems.length})`],
              ].map(([tab, label]) => (
                <motion.button key={tab} whileTap={{ scale: 0.97 }}
                  onClick={() => setActiveTab(tab)}
                  style={{
                    flex: 1, padding: "10px", borderRadius: 10, border: "none",
                    background: activeTab === tab ? "var(--accent)" : "transparent",
                    color: activeTab === tab ? "#fff" : "var(--text-secondary)",
                    fontFamily: "var(--font-body)", fontWeight: 700, fontSize: 13,
                    cursor: "pointer", transition: "all 0.2s", whiteSpace: "nowrap",
                  }}>
                  {label}
                </motion.button>
              ))}
            </div>

            {/* Restaurant results */}
            {(activeTab === "all" || activeTab === "restaurants") && filteredRestaurants.length > 0 && (
              <div style={{ marginBottom: 32 }}>
                {activeTab === "all" && (
                  <h3 style={{ fontSize: 17, fontWeight: 800, marginBottom: 14 }}>
                    🍽️ Restaurants
                  </h3>
                )}
                <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                  {filteredRestaurants.map((r, i) => (
                    <RestaurantResult key={r._id} restaurant={r} index={i} />
                  ))}
                </div>
              </div>
            )}

            {/* Menu item results */}
            {(activeTab === "all" || activeTab === "dishes") && filteredItems.length > 0 && (
              <div>
                {activeTab === "all" && (
                  <h3 style={{ fontSize: 17, fontWeight: 800, marginBottom: 14 }}>
                    🍔 Dishes
                  </h3>
                )}
                <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                  {filteredItems.map((item, i) => (
                    <DishResult key={item._id} item={item} index={i} onAdd={() => handleAddToCart(item)} />
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      <style>{`@keyframes pulse { 0%,100%{opacity:1} 50%{opacity:0.5} }`}</style>
    </div>
  );
}

// ── Restaurant Result Card ─────────────────────────────────────────────────
function RestaurantResult({ restaurant: r, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05 }}
      whileHover={{ borderColor: "var(--border-hover)" }}
      style={{
        background: "var(--bg-card)", borderRadius: 16,
        border: "1px solid var(--border)", overflow: "hidden",
        transition: "border-color 0.2s",
      }}>
      <Link to={`/restaurant/${r._id}`} style={{ display: "flex", gap: 0, textDecoration: "none" }}>
        {/* Color strip */}
        <div style={{
          width: 64, background: "var(--bg-secondary)",
          display: "flex", alignItems: "center", justifyContent: "center",
          fontSize: 28, flexShrink: 0,
        }}>
          🍽️
        </div>

        <div style={{ flex: 1, padding: "14px 16px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div>
            <div style={{ fontWeight: 700, fontSize: 15, marginBottom: 4 }}>
              {r.name}
              {!r.isOpen && (
                <span style={{ fontSize: 11, marginLeft: 8, color: "#ef4444", fontWeight: 700 }}>CLOSED</span>
              )}
            </div>
            <div style={{ fontSize: 12, color: "var(--text-muted)", marginBottom: 6 }}>
              {r.cuisine?.join(" · ")}
            </div>
            <div style={{ display: "flex", gap: 14 }}>
              <span style={{ fontSize: 12, color: "var(--text-secondary)", display: "flex", alignItems: "center", gap: 4 }}>
                <FiStar size={11} color="var(--accent)" /> {r.rating}
              </span>
              <span style={{ fontSize: 12, color: "var(--text-secondary)", display: "flex", alignItems: "center", gap: 4 }}>
                <FiClock size={11} /> {r.deliveryTime} min
              </span>
              <span style={{ fontSize: 12, color: "var(--text-secondary)", display: "flex", alignItems: "center", gap: 4 }}>
                <FiTruck size={11} /> ₹{r.deliveryFee}
              </span>
            </div>
          </div>
          <FiArrowRight size={16} color="var(--text-muted)" style={{ flexShrink: 0 }} />
        </div>
      </Link>
    </motion.div>
  );
}

// ── Dish Result Card ───────────────────────────────────────────────────────
function DishResult({ item, index, onAdd }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05 }}
      whileHover={{ borderColor: "var(--border-hover)" }}
      style={{
        background: "var(--bg-card)", borderRadius: 16,
        border: "1px solid var(--border)", padding: "14px 16px",
        display: "flex", gap: 14, alignItems: "center",
        transition: "border-color 0.2s",
      }}>
      {/* Veg/NonVeg dot */}
      <div style={{
        width: 52, height: 52, borderRadius: 12, flexShrink: 0,
        background: "var(--bg-secondary)",
        display: "flex", alignItems: "center", justifyContent: "center", fontSize: 24,
      }}>
        {item.isVeg ? "🥗" : "🍗"}
      </div>

      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 3 }}>
          <div style={{
            width: 12, height: 12, borderRadius: 2, flexShrink: 0,
            border: `1.5px solid ${item.isVeg ? "var(--success)" : "var(--danger)"}`,
            display: "flex", alignItems: "center", justifyContent: "center",
          }}>
            <div style={{ width: 6, height: 6, borderRadius: "50%", background: item.isVeg ? "var(--success)" : "var(--danger)" }} />
          </div>
          <span style={{ fontWeight: 700, fontSize: 14 }}>{item.name}</span>
        </div>
        <Link to={`/restaurant/${item.restaurant?._id}`}
          style={{ fontSize: 12, color: "var(--accent)", fontWeight: 500, marginBottom: 4, display: "block" }}
          onClick={(e) => e.stopPropagation()}>
          {item.restaurant?.name}
        </Link>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <span style={{ fontWeight: 800, fontSize: 15 }}>₹{item.price}</span>
          {item.rating && (
            <span style={{ fontSize: 12, color: "var(--accent)", fontWeight: 600, display: "flex", alignItems: "center", gap: 3 }}>
              <FiStar size={10} /> {item.rating}
            </span>
          )}
          <span style={{ fontSize: 12, color: "var(--text-muted)", textTransform: "capitalize" }}>{item.category}</span>
        </div>
      </div>

      {/* Add to cart */}
      <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
        onClick={onAdd}
        style={{
          width: 36, height: 36, borderRadius: 10, flexShrink: 0,
          background: "var(--accent)", border: "none", color: "#fff",
          display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer",
        }}>
        <FiPlus size={16} />
      </motion.button>
    </motion.div>
  );
}