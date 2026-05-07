// import { motion } from "framer-motion";
// import { Link } from "react-router-dom";
// import { FiArrowRight, FiStar, FiClock, FiTruck } from "react-icons/fi";

// const fadeUp = {
//   hidden: { opacity: 0, y: 30 },
//   show: (i = 0) => ({
//     opacity: 1, y: 0,
//     transition: { duration: 0.6, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }
//   }),
// };

// const CUISINES = [
//   { emoji: "🍕", name: "Pizza" },
//   { emoji: "🍔", name: "Burgers" },
//   { emoji: "🍜", name: "Noodles" },
//   { emoji: "🍣", name: "Sushi" },
//   { emoji: "🌮", name: "Tacos" },
//   { emoji: "🍛", name: "Biryani" },
//   { emoji: "🥗", name: "Salads" },
//   { emoji: "🍰", name: "Desserts" },
// ];

// const STATS = [
//   { icon: <FiStar />, value: "4.8★", label: "Avg Rating" },
//   { icon: <FiClock />, value: "30 min", label: "Avg Delivery" },
//   { icon: <FiTruck />, value: "50+", label: "Restaurants" },
// ];

// export default function Home() {
//   return (
//     <div style={{ paddingTop: "var(--nav-height)" }}>
//       {/* HERO */}
//       <section style={{
//         minHeight: "92vh", display: "flex", alignItems: "center",
//         padding: "0 5%", position: "relative", overflow: "hidden",
//       }}>
//         {/* Background blobs */}
//         <div style={{
//           position: "absolute", top: "10%", right: "5%",
//           width: 600, height: 600, borderRadius: "50%",
//           background: "radial-gradient(circle, rgba(249,115,22,0.08) 0%, transparent 70%)",
//           pointerEvents: "none",
//         }} />
//         <div style={{
//           position: "absolute", bottom: "10%", left: "10%",
//           width: 400, height: 400, borderRadius: "50%",
//           background: "radial-gradient(circle, rgba(249,115,22,0.05) 0%, transparent 70%)",
//           pointerEvents: "none",
//         }} />

//         <div style={{ maxWidth: 1200, margin: "0 auto", width: "100%",
//           display: "grid", gridTemplateColumns: "1fr 1fr", gap: 60, alignItems: "center" }}>
//           {/* Left */}
//           <div>
//             <motion.div variants={fadeUp} initial="hidden" animate="show" custom={0}
//               style={{
//                 display: "inline-flex", alignItems: "center", gap: 8,
//                 background: "var(--accent-soft)", border: "1px solid var(--border-hover)",
//                 borderRadius: 99, padding: "6px 16px", marginBottom: 24,
//               }}>
//               <span style={{ color: "var(--accent)", fontSize: 13, fontWeight: 600 }}>
//                 🔥 50+ Restaurants Now Live
//               </span>
//             </motion.div>

//             <motion.h1 variants={fadeUp} initial="hidden" animate="show" custom={1}
//               style={{ fontSize: "clamp(40px, 5vw, 72px)", fontWeight: 800,
//                 letterSpacing: "-2px", lineHeight: 1.05, marginBottom: 24 }}>
//               Order Food,<br />
//               <span style={{ color: "var(--accent)" }}>Fast & Fresh</span><br />
//               Delivered.
//             </motion.h1>

//             <motion.p variants={fadeUp} initial="hidden" animate="show" custom={2}
//               style={{ fontSize: 17, color: "var(--text-secondary)",
//                 lineHeight: 1.7, marginBottom: 36, maxWidth: 480 }}>
//               Discover the best restaurants near you. From spicy street food to gourmet meals — delivered hot in 30 minutes.
//             </motion.p>

//             {/* Search Bar */}
//             <motion.div variants={fadeUp} initial="hidden" animate="show" custom={3}
//               style={{ display: "flex", gap: 12, marginBottom: 48 }}>
//               <input
//                 placeholder="Search food, restaurants..."
//                 style={{
//                   flex: 1, padding: "14px 20px", borderRadius: 14,
//                   background: "var(--bg-card)", border: "1px solid var(--border)",
//                   color: "var(--text-primary)", fontSize: 15,
//                   fontFamily: "var(--font-body)", outline: "none",
//                   transition: "border-color 0.2s",
//                 }}
//                 onFocus={(e) => e.target.style.borderColor = "var(--accent)"}
//                 onBlur={(e) => e.target.style.borderColor = "var(--border)"}
//               />
//               <Link to="/restaurants">
//                 <motion.button whileHover={{ scale: 1.03, boxShadow: "var(--shadow-accent)" }}
//                   whileTap={{ scale: 0.97 }}
//                   style={{
//                     padding: "14px 24px", borderRadius: 14, background: "var(--accent)",
//                     color: "#fff", border: "none", fontWeight: 700, fontSize: 15,
//                     fontFamily: "var(--font-body)", display: "flex", alignItems: "center", gap: 8,
//                   }}>
//                   Search <FiArrowRight />
//                 </motion.button>
//               </Link>
//             </motion.div>

//             {/* Stats */}
//             <motion.div variants={fadeUp} initial="hidden" animate="show" custom={4}
//               style={{ display: "flex", gap: 32 }}>
//               {STATS.map((s) => (
//                 <div key={s.label}>
//                   <div style={{ fontSize: 22, fontWeight: 800,
//                     fontFamily: "var(--font-display)", color: "var(--accent)" }}>
//                     {s.value}
//                   </div>
//                   <div style={{ fontSize: 13, color: "var(--text-muted)", marginTop: 2 }}>
//                     {s.label}
//                   </div>
//                 </div>
//               ))}
//             </motion.div>
//           </div>

//           {/* Right — Hero Visual */}
//           <motion.div
//             initial={{ opacity: 0, scale: 0.9, x: 40 }}
//             animate={{ opacity: 1, scale: 1, x: 0 }}
//             transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
//             style={{ position: "relative" }}>
//             <div style={{
//               width: "100%", aspectRatio: "1", borderRadius: 32,
//               background: "var(--bg-card)", border: "1px solid var(--border)",
//               display: "flex", alignItems: "center", justifyContent: "center",
//               fontSize: 160, overflow: "hidden", position: "relative",
//             }}>
//               <motion.div
//                 animate={{ y: [0, -12, 0] }}
//                 transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}>
//                 🍔
//               </motion.div>
//               {/* Floating badges */}
//               {[
//                 { emoji: "🍕", top: "12%", left: "8%", delay: 0 },
//                 { emoji: "🍜", top: "20%", right: "5%", delay: 0.5 },
//                 { emoji: "🍣", bottom: "20%", right: "8%", delay: 1 },
//                 { emoji: "🌮", bottom: "12%", left: "5%", delay: 1.5 },
//               ].map((b, i) => (
//                 <motion.div key={i}
//                   animate={{ y: [0, -8, 0], rotate: [0, 5, 0] }}
//                   transition={{ duration: 3 + i, repeat: Infinity, delay: b.delay, ease: "easeInOut" }}
//                   style={{
//                     position: "absolute", ...b,
//                     width: 60, height: 60, borderRadius: 16,
//                     background: "var(--bg-secondary)", border: "1px solid var(--border)",
//                     display: "flex", alignItems: "center", justifyContent: "center",
//                     fontSize: 28, boxShadow: "var(--shadow)",
//                   }}>
//                   {b.emoji}
//                 </motion.div>
//               ))}
//             </div>
//           </motion.div>
//         </div>

//         <style>{`
//           @media (max-width: 768px) {
//             section > div { grid-template-columns: 1fr !important; }
//             section > div > div:last-child { display: none; }
//           }
//         `}</style>
//       </section>

//       {/* CUISINES */}
//       <section style={{ padding: "80px 5%" }}>
//         <div style={{ maxWidth: 1200, margin: "0 auto" }}>
//           <motion.h2
//             initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
//             viewport={{ once: true }} transition={{ duration: 0.5 }}
//             style={{ fontSize: 36, fontWeight: 700, letterSpacing: "-1px",
//               marginBottom: 8, textAlign: "center" }}>
//             What are you craving?
//           </motion.h2>
//           <motion.p
//             initial={{ opacity: 0 }} whileInView={{ opacity: 1 }}
//             viewport={{ once: true }} transition={{ delay: 0.1 }}
//             style={{ color: "var(--text-secondary)", textAlign: "center", marginBottom: 48 }}>
//             Pick a cuisine and we'll find the best spots for you
//           </motion.p>

//           <div style={{
//             display: "grid",
//             gridTemplateColumns: "repeat(auto-fill, minmax(110px, 1fr))",
//             gap: 16,
//           }}>
//             {CUISINES.map((c, i) => (
//               <motion.div key={c.name}
//                 initial={{ opacity: 0, y: 20 }}
//                 whileInView={{ opacity: 1, y: 0 }}
//                 viewport={{ once: true }}
//                 transition={{ delay: i * 0.05, duration: 0.4 }}
//                 whileHover={{ y: -4, borderColor: "var(--accent)" }}
//                 style={{
//                   background: "var(--bg-card)", borderRadius: 16,
//                   border: "1px solid var(--border)", padding: "20px 12px",
//                   textAlign: "center", cursor: "pointer", transition: "border-color 0.2s",
//                 }}>
//                 <div style={{ fontSize: 36, marginBottom: 8 }}>{c.emoji}</div>
//                 <div style={{ fontSize: 13, fontWeight: 500, color: "var(--text-secondary)" }}>
//                   {c.name}
//                 </div>
//               </motion.div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* HOW IT WORKS */}
//       <section style={{ padding: "80px 5%", background: "var(--bg-secondary)" }}>
//         <div style={{ maxWidth: 1200, margin: "0 auto" }}>
//           <motion.h2
//             initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
//             viewport={{ once: true }}
//             style={{ fontSize: 36, fontWeight: 700, letterSpacing: "-1px",
//               marginBottom: 48, textAlign: "center" }}>
//             How it works
//           </motion.h2>

//           <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 24 }}>
//             {[
//               { step: "01", emoji: "🔍", title: "Browse Restaurants", desc: "Discover top-rated restaurants and menus near you." },
//               { step: "02", emoji: "🛒", title: "Add to Cart", desc: "Pick your favourites, customize your order with addons." },
//               { step: "03", emoji: "🚀", title: "Fast Delivery", desc: "Track your order live and get it delivered hot in 30 min." },
//             ].map((item, i) => (
//               <motion.div key={item.step}
//                 initial={{ opacity: 0, y: 30 }}
//                 whileInView={{ opacity: 1, y: 0 }}
//                 viewport={{ once: true }}
//                 transition={{ delay: i * 0.15, duration: 0.5 }}
//                 style={{
//                   background: "var(--bg-card)", borderRadius: 20,
//                   border: "1px solid var(--border)", padding: 32,
//                   position: "relative", overflow: "hidden",
//                 }}>
//                 <div style={{
//                   position: "absolute", top: 16, right: 20,
//                   fontSize: 64, fontWeight: 900, color: "var(--border)",
//                   fontFamily: "var(--font-display)", lineHeight: 1,
//                   pointerEvents: "none",
//                 }}>
//                   {item.step}
//                 </div>
//                 <div style={{ fontSize: 44, marginBottom: 16 }}>{item.emoji}</div>
//                 <h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 10 }}>{item.title}</h3>
//                 <p style={{ color: "var(--text-secondary)", lineHeight: 1.6 }}>{item.desc}</p>
//               </motion.div>
//             ))}
//           </div>

//           <div style={{ textAlign: "center", marginTop: 48 }}>
//             <Link to="/restaurants">
//               <motion.button
//                 whileHover={{ scale: 1.03, boxShadow: "var(--shadow-accent)" }}
//                 whileTap={{ scale: 0.97 }}
//                 style={{
//                   padding: "16px 36px", borderRadius: 14,
//                   background: "var(--accent)", color: "#fff", border: "none",
//                   fontWeight: 700, fontSize: 16, fontFamily: "var(--font-body)",
//                   display: "inline-flex", alignItems: "center", gap: 10,
//                 }}>
//                 Order Now <FiArrowRight />
//               </motion.button>
//             </Link>
//           </div>
//         </div>

//         <style>{`
//           @media (max-width: 768px) {
//             section > div > div[style*="grid-template-columns: repeat(3"] {
//               grid-template-columns: 1fr !important;
//             }
//           }
//         `}</style>
//       </section>
//     </div>
//   );
// }




















import { useNavigate, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { FiArrowRight, FiStar, FiClock, FiTruck } from "react-icons/fi";
import { useState } from "react";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show: (i = 0) => ({
    opacity: 1, y: 0,
    transition: { duration: 0.6, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }
  }),
};

const CUISINES = [
  { emoji: "🍕", name: "Pizza",    q: "pizza"   },
  { emoji: "🍔", name: "Burgers",  q: "burger"  },
  { emoji: "🍜", name: "Noodles",  q: "noodles" },
  { emoji: "🍣", name: "Sushi",    q: "sushi"   },
  { emoji: "🌮", name: "Tacos",    q: "taco"    },
  { emoji: "🍛", name: "Biryani",  q: "biryani" },
  { emoji: "🥗", name: "Salads",   q: "salad"   },
  { emoji: "🍰", name: "Desserts", q: "dessert" },
];

const STATS = [
  { icon: <FiStar />,  value: "4.8★",   label: "Avg Rating"    },
  { icon: <FiClock />, value: "30 min", label: "Avg Delivery"  },
  { icon: <FiTruck />, value: "50+",    label: "Restaurants"   },
];

export default function Home() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
    } else {
      navigate("/restaurants");
    }
  };

  const handleCuisineClick = (q) => {
    navigate(`/search?q=${encodeURIComponent(q)}`);
  };

  return (
    <div style={{ paddingTop: "var(--nav-height)" }}>

      {/* ── HERO ── */}
      <section style={{
        minHeight: "92vh", display: "flex", alignItems: "center",
        padding: "0 5%", position: "relative", overflow: "hidden",
      }}>
        {/* Background blobs */}
        <div style={{
          position: "absolute", top: "10%", right: "5%",
          width: 600, height: 600, borderRadius: "50%",
          background: "radial-gradient(circle, rgba(249,115,22,0.08) 0%, transparent 70%)",
          pointerEvents: "none",
        }} />
        <div style={{
          position: "absolute", bottom: "10%", left: "10%",
          width: 400, height: 400, borderRadius: "50%",
          background: "radial-gradient(circle, rgba(249,115,22,0.05) 0%, transparent 70%)",
          pointerEvents: "none",
        }} />

        <div style={{
          maxWidth: 1200, margin: "0 auto", width: "100%",
          display: "grid", gridTemplateColumns: "1fr 1fr",
          gap: 60, alignItems: "center",
        }}>
          {/* Left */}
          <div>
            <motion.div variants={fadeUp} initial="hidden" animate="show" custom={0}
              style={{
                display: "inline-flex", alignItems: "center", gap: 8,
                background: "var(--accent-soft)", border: "1px solid var(--border-hover)",
                borderRadius: 99, padding: "6px 16px", marginBottom: 24,
              }}>
              <span style={{ color: "var(--accent)", fontSize: 13, fontWeight: 600 }}>
                🔥 50+ Restaurants Now Live
              </span>
            </motion.div>

            <motion.h1 variants={fadeUp} initial="hidden" animate="show" custom={1}
              style={{
                fontSize: "clamp(40px, 5vw, 72px)", fontWeight: 800,
                letterSpacing: "-2px", lineHeight: 1.05, marginBottom: 24,
              }}>
              Order Food,<br />
              <span style={{ color: "var(--accent)" }}>Fast & Fresh</span><br />
              Delivered.
            </motion.h1>

            <motion.p variants={fadeUp} initial="hidden" animate="show" custom={2}
              style={{
                fontSize: 17, color: "var(--text-secondary)",
                lineHeight: 1.7, marginBottom: 36, maxWidth: 480,
              }}>
              Discover the best restaurants near you. From spicy street food to
              gourmet meals — delivered hot in 30 minutes.
            </motion.p>

            {/* ── Search Bar ── */}
            <motion.form
              variants={fadeUp} initial="hidden" animate="show" custom={3}
              onSubmit={handleSearch}
              style={{ display: "flex", gap: 12, marginBottom: 48 }}>
              <input
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search food, restaurants..."
                style={{
                  flex: 1, padding: "14px 20px", borderRadius: 14,
                  background: "var(--bg-card)", border: "1px solid var(--border)",
                  color: "var(--text-primary)", fontSize: 15,
                  fontFamily: "var(--font-body)", outline: "none",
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
              <motion.button
                type="submit"
                whileHover={{ scale: 1.03, boxShadow: "var(--shadow-accent)" }}
                whileTap={{ scale: 0.97 }}
                style={{
                  padding: "14px 24px", borderRadius: 14,
                  background: "var(--accent)", color: "#fff", border: "none",
                  fontWeight: 700, fontSize: 15, fontFamily: "var(--font-body)",
                  display: "flex", alignItems: "center", gap: 8, cursor: "pointer",
                }}>
                Search <FiArrowRight />
              </motion.button>
            </motion.form>

            {/* Stats */}
            <motion.div variants={fadeUp} initial="hidden" animate="show" custom={4}
              style={{ display: "flex", gap: 32 }}>
              {STATS.map((s) => (
                <div key={s.label}>
                  <div style={{
                    fontSize: 22, fontWeight: 800,
                    fontFamily: "var(--font-display)", color: "var(--accent)",
                  }}>
                    {s.value}
                  </div>
                  <div style={{ fontSize: 13, color: "var(--text-muted)", marginTop: 2 }}>
                    {s.label}
                  </div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right — Hero Visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, x: 40 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            style={{ position: "relative" }}>
            <div style={{
              width: "100%", aspectRatio: "1", borderRadius: 32,
              background: "var(--bg-card)", border: "1px solid var(--border)",
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: 160, overflow: "hidden", position: "relative",
            }}>
              <motion.div
                animate={{ y: [0, -12, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}>
                🍔
              </motion.div>
              {[
                { emoji: "🍕", top: "12%",    left: "8%",   delay: 0   },
                { emoji: "🍜", top: "20%",    right: "5%",  delay: 0.5 },
                { emoji: "🍣", bottom: "20%", right: "8%",  delay: 1   },
                { emoji: "🌮", bottom: "12%", left: "5%",   delay: 1.5 },
              ].map((b, i) => (
                <motion.div key={i}
                  animate={{ y: [0, -8, 0], rotate: [0, 5, 0] }}
                  transition={{ duration: 3 + i, repeat: Infinity, delay: b.delay, ease: "easeInOut" }}
                  style={{
                    position: "absolute", ...b,
                    width: 60, height: 60, borderRadius: 16,
                    background: "var(--bg-secondary)", border: "1px solid var(--border)",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontSize: 28, boxShadow: "var(--shadow)",
                  }}>
                  {b.emoji}
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        <style>{`
          @media (max-width: 768px) {
            section > div { grid-template-columns: 1fr !important; }
            section > div > div:last-child { display: none; }
          }
        `}</style>
      </section>

      {/* ── CUISINES ── */}
      <section style={{ padding: "80px 5%" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <motion.h2
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.5 }}
            style={{
              fontSize: 36, fontWeight: 700, letterSpacing: "-1px",
              marginBottom: 8, textAlign: "center",
            }}>
            What are you craving?
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }} whileInView={{ opacity: 1 }}
            viewport={{ once: true }} transition={{ delay: 0.1 }}
            style={{ color: "var(--text-secondary)", textAlign: "center", marginBottom: 48 }}>
            Pick a cuisine and we'll find the best spots for you
          </motion.p>

          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(110px, 1fr))",
            gap: 16,
          }}>
            {CUISINES.map((c, i) => (
              <motion.div key={c.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05, duration: 0.4 }}
                whileHover={{ y: -6, borderColor: "var(--accent)", boxShadow: "var(--shadow-accent)" }}
                whileTap={{ scale: 0.95 }}
                onClick={() => handleCuisineClick(c.q)}
                style={{
                  background: "var(--bg-card)", borderRadius: 16,
                  border: "1px solid var(--border)", padding: "20px 12px",
                  textAlign: "center", cursor: "pointer",
                  transition: "border-color 0.2s, box-shadow 0.2s",
                }}>
                <motion.div
                  whileHover={{ scale: 1.2, rotate: [0, -10, 10, 0] }}
                  transition={{ duration: 0.4 }}
                  style={{ fontSize: 36, marginBottom: 8 }}>
                  {c.emoji}
                </motion.div>
                <div style={{ fontSize: 13, fontWeight: 500, color: "var(--text-secondary)" }}>
                  {c.name}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── HOW IT WORKS ── */}
      <section style={{ padding: "80px 5%", background: "var(--bg-secondary)" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <motion.h2
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            style={{
              fontSize: 36, fontWeight: 700, letterSpacing: "-1px",
              marginBottom: 48, textAlign: "center",
            }}>
            How it works
          </motion.h2>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 24 }}>
            {[
              { step: "01", emoji: "🔍", title: "Browse Restaurants", desc: "Discover top-rated restaurants and menus near you." },
              { step: "02", emoji: "🛒", title: "Add to Cart",         desc: "Pick your favourites, customize your order with addons." },
              { step: "03", emoji: "🚀", title: "Fast Delivery",       desc: "Track your order live and get it delivered hot in 30 min." },
            ].map((item, i) => (
              <motion.div key={item.step}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15, duration: 0.5 }}
                whileHover={{ y: -4 }}
                style={{
                  background: "var(--bg-card)", borderRadius: 20,
                  border: "1px solid var(--border)", padding: 32,
                  position: "relative", overflow: "hidden", transition: "transform 0.2s",
                }}>
                <div style={{
                  position: "absolute", top: 16, right: 20,
                  fontSize: 64, fontWeight: 900, color: "var(--border)",
                  fontFamily: "var(--font-display)", lineHeight: 1,
                  pointerEvents: "none",
                }}>
                  {item.step}
                </div>
                <div style={{ fontSize: 44, marginBottom: 16 }}>{item.emoji}</div>
                <h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 10 }}>{item.title}</h3>
                <p style={{ color: "var(--text-secondary)", lineHeight: 1.6 }}>{item.desc}</p>
              </motion.div>
            ))}
          </div>

          <div style={{ textAlign: "center", marginTop: 48 }}>
            <Link to="/restaurants">
              <motion.button
                whileHover={{ scale: 1.03, boxShadow: "var(--shadow-accent)" }}
                whileTap={{ scale: 0.97 }}
                style={{
                  padding: "16px 36px", borderRadius: 14,
                  background: "var(--accent)", color: "#fff", border: "none",
                  fontWeight: 700, fontSize: 16, fontFamily: "var(--font-body)",
                  display: "inline-flex", alignItems: "center", gap: 10, cursor: "pointer",
                }}>
                Order Now <FiArrowRight />
              </motion.button>
            </Link>
          </div>
        </div>

        <style>{`
          @media (max-width: 768px) {
            div[style*="repeat(3, 1fr)"] { grid-template-columns: 1fr !important; }
          }
        `}</style>
      </section>

      {/* ── TESTIMONIALS ── */}
      <section style={{ padding: "80px 5%" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <motion.h2
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            style={{ fontSize: 36, fontWeight: 700, letterSpacing: "-1px", marginBottom: 48, textAlign: "center" }}>
            What our customers say
          </motion.h2>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 20 }}>
            {[
              { name: "Priya S.",   text: "Fastest delivery I've ever experienced! Food arrived hot and fresh.",  rating: 5, emoji: "👩" },
              { name: "Rahul K.",   text: "Amazing variety of restaurants. The live tracking feature is brilliant!", rating: 5, emoji: "👨" },
              { name: "Anita M.",   text: "Love the loyalty points system. Already earned a free meal!",           rating: 5, emoji: "👩" },
            ].map((t, i) => (
              <motion.div key={t.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                style={{
                  background: "var(--bg-card)", borderRadius: 20,
                  border: "1px solid var(--border)", padding: 24,
                }}>
                <div style={{ display: "flex", gap: 4, marginBottom: 12 }}>
                  {[...Array(t.rating)].map((_, j) => (
                    <span key={j} style={{ color: "#f59e0b", fontSize: 16 }}>★</span>
                  ))}
                </div>
                <p style={{ color: "var(--text-secondary)", fontSize: 14, lineHeight: 1.6, marginBottom: 16 }}>
                  "{t.text}"
                </p>
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <div style={{
                    width: 36, height: 36, borderRadius: "50%",
                    background: "var(--accent-soft)", border: "1px solid var(--border-hover)",
                    display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18,
                  }}>
                    {t.emoji}
                  </div>
                  <span style={{ fontWeight: 700, fontSize: 14 }}>{t.name}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <style>{`
          @media (max-width: 768px) {
            div[style*="repeat(3, 1fr)"] { grid-template-columns: 1fr !important; }
          }
        `}</style>
      </section>

      {/* ── CTA BANNER ── */}
      <section style={{ padding: "60px 5%" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <motion.div
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            style={{
              background: "linear-gradient(135deg, var(--accent) 0%, #c2410c 100%)",
              borderRadius: 28, padding: "48px 40px",
              display: "flex", justifyContent: "space-between", alignItems: "center",
              gap: 24, flexWrap: "wrap",
            }}>
            <div>
              <h2 style={{ fontSize: 32, fontWeight: 800, color: "#fff", marginBottom: 8, letterSpacing: "-1px" }}>
                Hungry? Order now! 🍔
              </h2>
              <p style={{ color: "rgba(255,255,255,0.8)", fontSize: 16 }}>
                Get your first order delivered for free. Use code <strong>NEWUSER</strong>
              </p>
            </div>
            <Link to="/restaurants">
              <motion.button
                whileHover={{ scale: 1.05, background: "#fff" }}
                whileTap={{ scale: 0.97 }}
                style={{
                  padding: "16px 32px", borderRadius: 14,
                  background: "rgba(255,255,255,0.15)",
                  border: "2px solid rgba(255,255,255,0.5)",
                  color: "#fff", fontWeight: 800, fontSize: 16,
                  fontFamily: "var(--font-body)", cursor: "pointer",
                  display: "flex", alignItems: "center", gap: 10,
                  backdropFilter: "blur(10px)", transition: "all 0.2s",
                }}>
                Order Now <FiArrowRight />
              </motion.button>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}