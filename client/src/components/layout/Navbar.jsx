

// import { useState, useEffect } from "react";
// import { Link, useNavigate, useLocation } from "react-router-dom";
// import { motion, AnimatePresence } from "framer-motion";
// import { useDispatch, useSelector } from "react-redux";
// import { logout } from "../../store/slices/authSlice";
// import { FiShoppingCart, FiUser, FiMenu, FiX, FiLogOut, FiSearch, FiSettings } from "react-icons/fi";
// import api from "../../api/axios";
// import ThemeToggle from "../ui/ThemeToggle";
// import NotificationBell from "../ui/NotificationBell";

// export default function Navbar() {
//   const [scrolled,  setScrolled]  = useState(false);
//   const [menuOpen,  setMenuOpen]  = useState(false);
//   const { user }  = useSelector((s) => s.auth);
//   const { items } = useSelector((s) => s.cart);
//   const dispatch  = useDispatch();
//   const navigate  = useNavigate();
//   const location  = useLocation();

//   const cartCount = items.reduce((a, i) => a + i.quantity, 0);

//   useEffect(() => {
//     const onScroll = () => setScrolled(window.scrollY > 20);
//     window.addEventListener("scroll", onScroll);
//     return () => window.removeEventListener("scroll", onScroll);
//   }, []);

//   const handleLogout = async () => {
//     try { await api.post("/auth/logout"); } catch {}
//     dispatch(logout());
//     navigate("/");
//   };

//   const navLinks = [
//     { to: "/",           label: "Home" },
//     { to: "/restaurants",label: "Restaurants" },
//     { to: "/orders",     label: "My Orders" },
//     ...(user?.role === "admin" ? [{ to: "/admin", label: "⚡ Admin" }] : []),
//   ];

//   return (
//     <motion.nav
//       initial={{ y: -80 }}
//       animate={{ y: 0 }}
//       transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
//       style={{
//         position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
//         height: "var(--nav-height)",
//         background: scrolled ? "var(--nav-bg)" : "transparent",
//         backdropFilter: scrolled ? "blur(20px)" : "none",
//         borderBottom: scrolled ? "1px solid var(--border)" : "none",
//         transition: "all 0.3s ease",
//         padding: "0 5%",
//         display: "flex", alignItems: "center", justifyContent: "space-between",
//       }}>

//       {/* ── Logo ── */}
//       <Link to="/" style={{ display: "flex", alignItems: "center", gap: 10 }}>
//         <div style={{
//           width: 36, height: 36, borderRadius: 10,
//           background: "var(--accent)",
//           display: "flex", alignItems: "center", justifyContent: "center",
//           fontSize: 18, boxShadow: "var(--shadow-accent)",
//         }}>🍔</div>
//         <span style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 20, letterSpacing: "-0.5px" }}>
//           Food<span style={{ color: "var(--accent)" }}>Rush</span>
//         </span>
//       </Link>

//       {/* ── Desktop Links ── */}
//       <div style={{ display: "flex", gap: 32, alignItems: "center" }} className="desktop-nav">
//         {navLinks.map((link) => (
//           <Link key={link.to} to={link.to} style={{
//             color: location.pathname === link.to ? "var(--accent)" : "var(--text-secondary)",
//             fontWeight: link.to === "/admin" ? 700 : 500,
//             fontSize: 14, transition: "color 0.2s", position: "relative",
//           }}>
//             {link.label}
//             {location.pathname === link.to && (
//               <motion.div layoutId="nav-indicator" style={{
//                 position: "absolute", bottom: -4, left: 0, right: 0,
//                 height: 2, background: "var(--accent)", borderRadius: 99,
//               }} />
//             )}
//           </Link>
//         ))}
//       </div>

//       {/* ── Right Actions ── */}
//       <div style={{ display: "flex", alignItems: "center", gap: 8 }}>

//         {/* Search */}
//         <Link to="/search">
//           <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
//             style={{
//               width: 42, height: 42, borderRadius: 12,
//               background: "var(--bg-card)", border: "1px solid var(--border)",
//               display: "flex", alignItems: "center", justifyContent: "center",
//               color: "var(--text-primary)",
//             }}>
//             <FiSearch size={18} />
//           </motion.div>
//         </Link>

//         {/* Theme Toggle */}
//         <ThemeToggle />

//         {/* Cart — hide for admin */}
//         {user?.role !== "admin" && (
//           <Link to="/cart" style={{ position: "relative" }}>
//             <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
//               style={{
//                 width: 42, height: 42, borderRadius: 12,
//                 background: "var(--bg-card)", border: "1px solid var(--border)",
//                 display: "flex", alignItems: "center", justifyContent: "center",
//                 color: "var(--text-primary)",
//               }}>
//               <FiShoppingCart size={18} />
//               {cartCount > 0 && (
//                 <motion.span
//                   initial={{ scale: 0 }} animate={{ scale: 1 }}
//                   style={{
//                     position: "absolute", top: -6, right: -6,
//                     background: "var(--accent)", color: "#fff",
//                     width: 20, height: 20, borderRadius: "50%",
//                     fontSize: 11, fontWeight: 700,
//                     display: "flex", alignItems: "center", justifyContent: "center",
//                   }}>
//                   {cartCount}
//                 </motion.span>
//               )}
//             </motion.div>
//           </Link>
//         )}

//         {/* Auth section */}
//         {user ? (
//           <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
//             {/* Notification Bell — only for logged in users */}
//             <NotificationBell />

//             {/* Admin button */}
//             {user.role === "admin" && (
//               <Link to="/admin">
//                 <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
//                   style={{
//                     padding: "0 14px", height: 42, borderRadius: 12,
//                     background: "var(--accent-soft)", border: "1px solid var(--border-hover)",
//                     display: "flex", alignItems: "center", gap: 6,
//                     color: "var(--accent)", fontSize: 13, fontWeight: 700,
//                   }}>
//                   <FiSettings size={14} /> Admin
//                 </motion.div>
//               </Link>
//             )}

//             {/* Profile */}
//             <Link to="/profile">
//               <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
//                 style={{
//                   width: 42, height: 42, borderRadius: 12,
//                   background: "var(--accent-soft)", border: "1px solid var(--border-hover)",
//                   display: "flex", alignItems: "center", justifyContent: "center",
//                   color: "var(--accent)", fontWeight: 800, fontSize: 15,
//                 }}>
//                 {user.avatar
//                   ? <img src={user.avatar} alt="" style={{ width: 28, height: 28, borderRadius: "50%", objectFit: "cover" }} />
//                   : user.name?.charAt(0)?.toUpperCase()
//                 }
//               </motion.div>
//             </Link>

//             {/* Logout */}
//             <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
//               onClick={handleLogout}
//               style={{
//                 width: 42, height: 42, borderRadius: 12,
//                 background: "var(--bg-card)", border: "1px solid var(--border)",
//                 display: "flex", alignItems: "center", justifyContent: "center",
//                 color: "var(--text-secondary)",
//               }}>
//               <FiLogOut size={18} />
//             </motion.button>
//           </div>
//         ) : (
//           <Link to="/login">
//             <motion.button
//               whileHover={{ scale: 1.02, boxShadow: "var(--shadow-accent)" }}
//               whileTap={{ scale: 0.97 }}
//               style={{
//                 padding: "10px 20px", borderRadius: 12,
//                 background: "var(--accent)", color: "#fff",
//                 border: "none", fontWeight: 600, fontSize: 14,
//                 fontFamily: "var(--font-body)",
//               }}>
//               Sign In
//             </motion.button>
//           </Link>
//         )}

//         {/* Mobile menu toggle */}
//         <button onClick={() => setMenuOpen(!menuOpen)} className="mobile-menu-btn"
//           style={{ background: "none", border: "none", color: "var(--text-primary)", padding: 4, cursor: "pointer" }}>
//           {menuOpen ? <FiX size={22} /> : <FiMenu size={22} />}
//         </button>
//       </div>

//       {/* ── Mobile Menu ── */}
//       <AnimatePresence>
//         {menuOpen && (
//           <motion.div
//             initial={{ opacity: 0, y: -10 }}
//             animate={{ opacity: 1, y: 0 }}
//             exit={{ opacity: 0, y: -10 }}
//             style={{
//               position: "absolute", top: "var(--nav-height)", left: 0, right: 0,
//               background: "var(--nav-bg)", backdropFilter: "blur(20px)",
//               borderBottom: "1px solid var(--border)",
//               padding: "20px 5%", display: "flex", flexDirection: "column", gap: 16,
//             }}>
//             {navLinks.map((link) => (
//               <Link key={link.to} to={link.to} onClick={() => setMenuOpen(false)}
//                 style={{
//                   color: link.to === "/admin" ? "var(--accent)" : "var(--text-primary)",
//                   fontWeight: link.to === "/admin" ? 700 : 500, fontSize: 16,
//                 }}>
//                 {link.label}
//               </Link>
//             ))}
//             <Link to="/search" onClick={() => setMenuOpen(false)}
//               style={{ color: "var(--text-primary)", fontWeight: 500, fontSize: 16, display: "flex", alignItems: "center", gap: 8 }}>
//               <FiSearch size={16} /> Search
//             </Link>
//           </motion.div>
//         )}
//       </AnimatePresence>

//       <style>{`
//         .desktop-nav { display: flex; }
//         .mobile-menu-btn { display: none; }
//         @media (max-width: 768px) {
//           .desktop-nav { display: none !important; }
//           .mobile-menu-btn { display: block !important; }
//         }
//       `}</style>
//     </motion.nav>
//   );
// }












import { useState, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { useDispatch, useSelector } from "react-redux";
import { logout } from "../../store/slices/authSlice";
import { FiShoppingCart, FiMenu, FiX, FiLogOut, FiSearch, FiSettings } from "react-icons/fi";
import api from "../../api/axios";
import ThemeToggle from "../ui/ThemeToggle";
import NotificationBell from "../ui/NotificationBell";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { user }  = useSelector((s) => s.auth);
  const { items } = useSelector((s) => s.cart);
  const dispatch  = useDispatch();
  const navigate  = useNavigate();
  const location  = useLocation();

  const cartCount = user ? items.reduce((a, i) => a + i.quantity, 0) : 0;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleLogout = async () => {
    try { await api.post("/auth/logout"); } catch {}
    dispatch(logout());
    navigate("/");
  };

  const navLinks = [
    { to: "/",            label: "Home" },
    { to: "/restaurants", label: "Restaurants" },
    ...(user ? [{ to: "/orders", label: "My Orders" }] : []),
    ...(user?.role === "admin" ? [{ to: "/admin", label: "⚡ Admin" }] : []),
  ];

  return (
    <motion.nav
      initial={{ y: -80 }} animate={{ y: 0 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
        height: "var(--nav-height)",
        background: scrolled ? "var(--nav-bg)" : "transparent",
        backdropFilter: scrolled ? "blur(20px)" : "none",
        borderBottom: scrolled ? "1px solid var(--border)" : "none",
        transition: "all 0.3s ease",
        padding: "0 5%",
        display: "flex", alignItems: "center", justifyContent: "space-between",
      }}>

      {/* Logo */}
      <Link to="/" style={{ display: "flex", alignItems: "center", gap: 10 }}>
        <div style={{
          width: 36, height: 36, borderRadius: 10, background: "var(--accent)",
          display: "flex", alignItems: "center", justifyContent: "center",
          fontSize: 18, boxShadow: "var(--shadow-accent)",
        }}>🍔</div>
        <span style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 20, letterSpacing: "-0.5px" }}>
          Food<span style={{ color: "var(--accent)" }}>Rush</span>
        </span>
      </Link>

      {/* Desktop Links */}
      <div className="desktop-nav" style={{ display: "flex", gap: 32, alignItems: "center" }}>
        {navLinks.map((link) => (
          <Link key={link.to} to={link.to} style={{
            color: location.pathname === link.to ? "var(--accent)" : "var(--text-secondary)",
            fontWeight: link.to === "/admin" ? 700 : 500,
            fontSize: 14, transition: "color 0.2s", position: "relative",
          }}>
            {link.label}
            {location.pathname === link.to && (
              <motion.div layoutId="nav-indicator" style={{
                position: "absolute", bottom: -4, left: 0, right: 0,
                height: 2, background: "var(--accent)", borderRadius: 99,
              }} />
            )}
          </Link>
        ))}
      </div>

      {/* Right Actions */}
      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>

        {/* Search — always visible */}
        <Link to="/search">
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
            style={{
              width: 42, height: 42, borderRadius: 12,
              background: "var(--bg-card)", border: "1px solid var(--border)",
              display: "flex", alignItems: "center", justifyContent: "center",
              color: "var(--text-primary)",
            }}>
            <FiSearch size={18} />
          </motion.div>
        </Link>

        {/* Theme toggle — always visible */}
        <ThemeToggle />

        {/* ══ LOGGED IN ══ */}
        {user ? (
          <>
            {/* Cart — only customer role */}
            {user.role !== "admin" && (
              <Link to="/cart" style={{ position: "relative" }}>
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
                  style={{
                    width: 42, height: 42, borderRadius: 12,
                    background: "var(--bg-card)", border: "1px solid var(--border)",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    color: "var(--text-primary)",
                  }}>
                  <FiShoppingCart size={18} />
                  <AnimatePresence>
                    {cartCount > 0 && (
                      <motion.span
                        key="badge"
                        initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }}
                        style={{
                          position: "absolute", top: -6, right: -6,
                          background: "var(--accent)", color: "#fff",
                          width: 20, height: 20, borderRadius: "50%",
                          fontSize: 11, fontWeight: 700,
                          display: "flex", alignItems: "center", justifyContent: "center",
                        }}>
                        {cartCount > 9 ? "9+" : cartCount}
                      </motion.span>
                    )}
                  </AnimatePresence>
                </motion.div>
              </Link>
            )}

            {/* Notification Bell — only when logged in */}
            <NotificationBell />

            {/* Admin shortcut */}
            {user.role === "admin" && (
              <Link to="/admin">
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
                  style={{
                    padding: "0 14px", height: 42, borderRadius: 12,
                    background: "var(--accent-soft)", border: "1px solid var(--border-hover)",
                    display: "flex", alignItems: "center", gap: 6,
                    color: "var(--accent)", fontSize: 13, fontWeight: 700,
                  }}>
                  <FiSettings size={14} /> Admin
                </motion.div>
              </Link>
            )}

            {/* Profile */}
            <Link to="/profile">
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
                style={{
                  width: 42, height: 42, borderRadius: 12,
                  background: "var(--accent-soft)", border: "1px solid var(--border-hover)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  color: "var(--accent)", fontWeight: 800, fontSize: 15, overflow: "hidden",
                }}>
                {user.avatar
                  ? <img src={user.avatar} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                  : user.name?.charAt(0)?.toUpperCase()
                }
              </motion.div>
            </Link>

            {/* Logout */}
            <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
              onClick={handleLogout}
              style={{
                width: 42, height: 42, borderRadius: 12,
                background: "var(--bg-card)", border: "1px solid var(--border)",
                display: "flex", alignItems: "center", justifyContent: "center",
                color: "var(--text-secondary)", cursor: "pointer",
              }}>
              <FiLogOut size={18} />
            </motion.button>
          </>
        ) : (
          /* ══ NOT LOGGED IN — only Sign In ══ */
          <Link to="/login">
            <motion.button
              whileHover={{ scale: 1.02, boxShadow: "var(--shadow-accent)" }}
              whileTap={{ scale: 0.97 }}
              style={{
                padding: "10px 20px", borderRadius: 12,
                background: "var(--accent)", color: "#fff",
                border: "none", fontWeight: 600, fontSize: 14,
                fontFamily: "var(--font-body)", cursor: "pointer",
              }}>
              Sign In
            </motion.button>
          </Link>
        )}

        {/* Mobile hamburger */}
        <button onClick={() => setMenuOpen(!menuOpen)} className="mobile-menu-btn"
          style={{ background: "none", border: "none", color: "var(--text-primary)", padding: 4, cursor: "pointer" }}>
          {menuOpen ? <FiX size={22} /> : <FiMenu size={22} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}
            style={{
              position: "absolute", top: "var(--nav-height)", left: 0, right: 0,
              background: "var(--nav-bg)", backdropFilter: "blur(20px)",
              borderBottom: "1px solid var(--border)",
              padding: "20px 5%", display: "flex", flexDirection: "column", gap: 16,
            }}>
            {navLinks.map((link) => (
              <Link key={link.to} to={link.to} onClick={() => setMenuOpen(false)}
                style={{ color: link.to === "/admin" ? "var(--accent)" : "var(--text-primary)", fontWeight: link.to === "/admin" ? 700 : 500, fontSize: 16 }}>
                {link.label}
              </Link>
            ))}
            <Link to="/search" onClick={() => setMenuOpen(false)}
              style={{ color: "var(--text-primary)", fontWeight: 500, fontSize: 16 }}>
              🔍 Search
            </Link>
            {!user && (
              <Link to="/login" onClick={() => setMenuOpen(false)}
                style={{ color: "var(--accent)", fontWeight: 700, fontSize: 16 }}>
                Sign In →
              </Link>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        .desktop-nav { display: flex !important; }
        .mobile-menu-btn { display: none !important; }
        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
          .mobile-menu-btn { display: block !important; }
        }
      `}</style>
    </motion.nav>
  );
}