import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { FiSearch, FiStar, FiClock, FiTruck } from "react-icons/fi";
import { Link } from "react-router-dom";
import api from "../api/axios";

export default function Restaurants() {
  const [restaurants, setRestaurants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");

  useEffect(() => {
    api.get("/restaurants")
      .then(({ data }) => setRestaurants(data.restaurants))
      .catch(() => setRestaurants(MOCK))
      .finally(() => setLoading(false));
  }, []);

  const filtered = restaurants.filter((r) =>
    r.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={{ paddingTop: "calc(var(--nav-height) + 32px)", padding: "0 5%", paddingBottom: 80 }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", paddingTop: "calc(var(--nav-height) + 32px)" }}>
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          style={{ marginBottom: 32 }}>
          <h1 style={{ fontSize: 40, fontWeight: 800, letterSpacing: "-1.5px", marginBottom: 8 }}>
            All Restaurants
          </h1>
          <p style={{ color: "var(--text-secondary)" }}>
            {filtered.length} restaurants available
          </p>
        </motion.div>

        {/* Search + Filters */}
        <div style={{ display: "flex", gap: 12, marginBottom: 32, flexWrap: "wrap" }}>
          <div style={{ position: "relative", flex: 1, minWidth: 240 }}>
            <FiSearch style={{ position: "absolute", left: 14, top: "50%",
              transform: "translateY(-50%)", color: "var(--text-muted)" }} />
            <input placeholder="Search restaurants..."
              value={search} onChange={(e) => setSearch(e.target.value)}
              style={{
                width: "100%", padding: "12px 14px 12px 42px",
                borderRadius: 12, background: "var(--bg-card)",
                border: "1px solid var(--border)", color: "var(--text-primary)",
                fontSize: 14, fontFamily: "var(--font-body)", outline: "none",
              }}
              onFocus={(e) => e.target.style.borderColor = "var(--accent)"}
              onBlur={(e) => e.target.style.borderColor = "var(--border)"}
            />
          </div>
          {["all", "veg", "trending", "fast"].map((f) => (
            <motion.button key={f} whileTap={{ scale: 0.95 }}
              onClick={() => setFilter(f)}
              style={{
                padding: "12px 20px", borderRadius: 12, border: "1px solid",
                borderColor: filter === f ? "var(--accent)" : "var(--border)",
                background: filter === f ? "var(--accent-soft)" : "var(--bg-card)",
                color: filter === f ? "var(--accent)" : "var(--text-secondary)",
                fontFamily: "var(--font-body)", fontWeight: 500, fontSize: 14,
                cursor: "pointer", textTransform: "capitalize",
              }}>
              {f === "all" ? "All" : f === "veg" ? "🥗 Veg" : f === "trending" ? "🔥 Trending" : "⚡ Fast"}
            </motion.button>
          ))}
        </div>

        {/* Grid */}
        {loading ? (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px,1fr))", gap: 20 }}>
            {[...Array(6)].map((_, i) => (
              <div key={i} style={{
                height: 280, borderRadius: 20, background: "var(--bg-card)",
                border: "1px solid var(--border)", animation: "pulse 1.5s infinite",
              }} />
            ))}
          </div>
        ) : (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px,1fr))", gap: 20 }}>
            {filtered.map((r, i) => (
              <RestaurantCard key={r._id} restaurant={r} index={i} />
            ))}
          </div>
        )}
      </div>

      <style>{`@keyframes pulse { 0%,100%{opacity:1} 50%{opacity:0.5} }`}</style>
    </div>
  );
}

function RestaurantCard({ restaurant: r, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.06, duration: 0.4 }}
      whileHover={{ y: -4, borderColor: "var(--border-hover)" }}
      style={{
        background: "var(--bg-card)", borderRadius: 20,
        border: "1px solid var(--border)", overflow: "hidden",
        cursor: "pointer", transition: "border-color 0.2s",
      }}>
      <Link to={`/restaurant/${r._id}`}>
        {/* Image */}
        <div style={{
          height: 180, background: "var(--bg-secondary)",
          display: "flex", alignItems: "center", justifyContent: "center",
          fontSize: 64, position: "relative", overflow: "hidden",
        }}>
          {r.image
            ? <img src={r.image} alt={r.name}
                style={{ width: "100%", height: "100%", objectFit: "cover" }} />
            : <span>🍽️</span>
          }
          {r.offers?.[0] && (
            <div style={{
              position: "absolute", top: 12, left: 12,
              background: "var(--accent)", color: "#fff",
              padding: "4px 10px", borderRadius: 8,
              fontSize: 12, fontWeight: 700,
            }}>
              {r.offers[0].discount}% OFF
            </div>
          )}
          {!r.isOpen && (
            <div style={{
              position: "absolute", inset: 0,
              background: "rgba(0,0,0,0.6)",
              display: "flex", alignItems: "center", justifyContent: "center",
            }}>
              <span style={{ color: "#fff", fontWeight: 700, fontSize: 16 }}>Closed</span>
            </div>
          )}
        </div>

        {/* Info */}
        <div style={{ padding: "16px 18px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 6 }}>
            <h3 style={{ fontSize: 17, fontWeight: 700, letterSpacing: "-0.3px" }}>{r.name}</h3>
            <div style={{
              display: "flex", alignItems: "center", gap: 4,
              background: "var(--accent-soft)", borderRadius: 8,
              padding: "3px 8px",
            }}>
              <FiStar size={12} color="var(--accent)" />
              <span style={{ fontSize: 13, fontWeight: 700, color: "var(--accent)" }}>
                {r.rating?.toFixed(1) || "4.2"}
              </span>
            </div>
          </div>

          <p style={{ fontSize: 13, color: "var(--text-muted)", marginBottom: 12 }}>
            {r.cuisine?.join(", ") || "Multi-cuisine"}
          </p>

          <div style={{ display: "flex", gap: 16 }}>
            <span style={{ display: "flex", alignItems: "center", gap: 4,
              fontSize: 13, color: "var(--text-secondary)" }}>
              <FiClock size={12} /> {r.deliveryTime || 30} min
            </span>
            <span style={{ display: "flex", alignItems: "center", gap: 4,
              fontSize: 13, color: "var(--text-secondary)" }}>
              <FiTruck size={12} /> ₹{r.deliveryFee || 30} delivery
            </span>
            <span style={{ fontSize: 13, color: "var(--text-secondary)" }}>
              Min ₹{r.minOrder || 100}
            </span>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}

// Mock data for testing when backend has no restaurants
const MOCK = [
  { _id: "1", name: "Burger Barn", cuisine: ["Burgers", "Fast Food"], rating: 4.5, deliveryTime: 25, deliveryFee: 20, minOrder: 150, isOpen: true, offers: [{ discount: 20 }] },
  { _id: "2", name: "Pizza Palace", cuisine: ["Pizza", "Italian"], rating: 4.3, deliveryTime: 35, deliveryFee: 30, minOrder: 200, isOpen: true },
  { _id: "3", name: "Spice Route", cuisine: ["Indian", "Biryani"], rating: 4.7, deliveryTime: 40, deliveryFee: 25, minOrder: 150, isOpen: true },
  { _id: "4", name: "Sushi Stop", cuisine: ["Japanese", "Sushi"], rating: 4.6, deliveryTime: 45, deliveryFee: 40, minOrder: 300, isOpen: false },
  { _id: "5", name: "Taco Fiesta", cuisine: ["Mexican", "Tacos"], rating: 4.2, deliveryTime: 30, deliveryFee: 20, minOrder: 100, isOpen: true },
  { _id: "6", name: "Noodle House", cuisine: ["Chinese", "Noodles"], rating: 4.4, deliveryTime: 30, deliveryFee: 15, minOrder: 120, isOpen: true },
];