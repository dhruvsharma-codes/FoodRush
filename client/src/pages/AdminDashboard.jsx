// import { useEffect, useState } from "react";
// import { motion, AnimatePresence } from "framer-motion";
// import { useSelector } from "react-redux";
// import { useNavigate } from "react-router-dom";
// import toast from "react-hot-toast";
// import {
//   FiUsers, FiShoppingBag, FiDollarSign, FiStar,
//   FiTrendingUp, FiPackage, FiMenu, FiX,
//   FiCheck, FiAlertCircle, FiRefreshCw, FiTrash2,
//   FiBarChart2, FiSettings, FiGrid, FiChevronRight
// } from "react-icons/fi";
// import api from "../api/axios";

// // ── Mock data ──────────────────────────────────────────────────────────────
// const MOCK_STATS = {
//   stats: { totalUsers: 1284, totalOrders: 5621, totalRestaurants: 48, totalRevenue: 842690 },
//   last7Days: [
//     { _id: "2025-05-26", count: 72, revenue: 14800 },
//     { _id: "2025-05-27", count: 88, revenue: 18200 },
//     { _id: "2025-05-28", count: 65, revenue: 13100 },
//     { _id: "2025-05-29", count: 94, revenue: 19600 },
//     { _id: "2025-05-30", count: 110, revenue: 23400 },
//     { _id: "2025-05-31", count: 103, revenue: 21800 },
//     { _id: "2025-06-01", count: 128, revenue: 27200 },
//   ],
// };

// const MOCK_ORDERS = [
//   { _id: "o1", orderId: "ORD-001", status: "preparing", createdAt: new Date(Date.now()-10*60000).toISOString(), customer: { name: "Rahul Sharma", email: "rahul@example.com" }, restaurant: { name: "Burger Barn" }, pricing: { total: 541 }, payment: { method: "online", status: "paid" } },
//   { _id: "o2", orderId: "ORD-002", status: "placed", createdAt: new Date(Date.now()-5*60000).toISOString(), customer: { name: "Priya Singh", email: "priya@example.com" }, restaurant: { name: "Pizza Palace" }, pricing: { total: 481 }, payment: { method: "cod", status: "pending" } },
//   { _id: "o3", orderId: "ORD-003", status: "delivered", createdAt: new Date(Date.now()-2*3600000).toISOString(), customer: { name: "Amit Kumar", email: "amit@example.com" }, restaurant: { name: "Spice Route" }, pricing: { total: 291 }, payment: { method: "online", status: "paid" } },
//   { _id: "o4", orderId: "ORD-004", status: "out_for_delivery", createdAt: new Date(Date.now()-30*60000).toISOString(), customer: { name: "Neha Gupta", email: "neha@example.com" }, restaurant: { name: "Sushi Stop" }, pricing: { total: 899 }, payment: { method: "online", status: "paid" } },
//   { _id: "o5", orderId: "ORD-005", status: "cancelled", createdAt: new Date(Date.now()-4*3600000).toISOString(), customer: { name: "Raj Patel", email: "raj@example.com" }, restaurant: { name: "Taco Fiesta" }, pricing: { total: 312 }, payment: { method: "online", status: "refunded" } },
// ];

// const MOCK_USERS = [
//   { _id: "u1", name: "Rahul Sharma", email: "rahul@example.com", role: "customer", isVerified: true, createdAt: new Date(Date.now()-7*86400000).toISOString(), loyaltyPoints: 240 },
//   { _id: "u2", name: "Priya Singh", email: "priya@example.com", role: "customer", isVerified: true, createdAt: new Date(Date.now()-14*86400000).toISOString(), loyaltyPoints: 180 },
//   { _id: "u3", name: "Amit Kumar", email: "amit@example.com", role: "delivery", isVerified: true, createdAt: new Date(Date.now()-30*86400000).toISOString(), loyaltyPoints: 0 },
//   { _id: "u4", name: "Neha Gupta", email: "neha@example.com", role: "customer", isVerified: false, createdAt: new Date(Date.now()-2*86400000).toISOString(), loyaltyPoints: 60 },
// ];

// // ── Status helpers ─────────────────────────────────────────────────────────
// const STATUS_COLOR = {
//   placed: "#f97316", confirmed: "#3b82f6", preparing: "#8b5cf6",
//   out_for_delivery: "#f59e0b", delivered: "#22c55e", cancelled: "#ef4444",
// };

// const NAV_ITEMS = [
//   { id: "overview",     label: "Overview",     icon: <FiGrid size={16} /> },
//   { id: "orders",       label: "Orders",       icon: <FiShoppingBag size={16} /> },
//   { id: "users",        label: "Users",        icon: <FiUsers size={16} /> },
//   { id: "restaurants",  label: "Restaurants",  icon: <FiMenu size={16} /> },
//   { id: "analytics",    label: "Analytics",    icon: <FiBarChart2 size={16} /> },
// ];

// // ── Main Dashboard ─────────────────────────────────────────────────────────
// export default function AdminDashboard() {
//   const { user } = useSelector((s) => s.auth);
//   const navigate = useNavigate();
//   const [activeSection, setActiveSection] = useState("overview");
//   const [sidebarOpen, setSidebarOpen] = useState(false);
//   const [stats, setStats] = useState(null);
//   const [orders, setOrders] = useState([]);
//   const [users, setUsers] = useState([]);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     if (!user || user.role !== "admin") { navigate("/"); return; }
//     const fetchAll = async () => {
//       try {
//         const [statsRes, ordersRes, usersRes] = await Promise.all([
//           api.get("/admin/stats"),
//           api.get("/admin/orders?limit=10"),
//           api.get("/admin/users?limit=10"),
//         ]);
//         setStats(statsRes.data);
//         setOrders(ordersRes.data.orders);
//         setUsers(usersRes.data.users);
//       } catch {
//         setStats(MOCK_STATS);
//         setOrders(MOCK_ORDERS);
//         setUsers(MOCK_USERS);
//       } finally {
//         setLoading(false);
//       }
//     };
//     fetchAll();
//   }, [user, navigate]);

//   const handleStatusUpdate = async (orderId, status) => {
//     try {
//       await api.put(`/orders/${orderId}/status`, { status });
//       setOrders((prev) => prev.map((o) => o._id === orderId ? { ...o, status } : o));
//       toast.success(`Order marked as ${status}`);
//     } catch {
//       toast.error("Update failed");
//     }
//   };

//   const handleDeleteUser = async (userId) => {
//     if (!window.confirm("Delete this user permanently?")) return;
//     try {
//       await api.delete(`/admin/users/${userId}`);
//       setUsers((prev) => prev.filter((u) => u._id !== userId));
//       toast.success("User deleted.");
//     } catch {
//       toast.error("Delete failed");
//     }
//   };

//   return (
//     <div style={{ display: "flex", minHeight: "100vh", background: "var(--bg-primary)", paddingTop: "var(--nav-height)" }}>

//       {/* ── SIDEBAR ── */}
//       <>
//         {/* Mobile overlay */}
//         <AnimatePresence>
//           {sidebarOpen && (
//             <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
//               onClick={() => setSidebarOpen(false)}
//               style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.6)", zIndex: 49, top: "var(--nav-height)" }} />
//           )}
//         </AnimatePresence>

//         <motion.aside
//           animate={{ x: sidebarOpen ? 0 : undefined }}
//           style={{
//             width: 220, background: "var(--bg-secondary)",
//             borderRight: "1px solid var(--border)",
//             padding: "24px 12px", display: "flex", flexDirection: "column", gap: 4,
//             position: "sticky", top: "var(--nav-height)", height: "calc(100vh - var(--nav-height))",
//             overflowY: "auto", flexShrink: 0,
//           }}
//           className="admin-sidebar">
//           <div style={{ padding: "8px 12px", marginBottom: 16 }}>
//             <div style={{ fontSize: 11, fontWeight: 700, color: "var(--text-muted)", letterSpacing: 1.5, textTransform: "uppercase" }}>
//               Admin Panel
//             </div>
//           </div>

//           {NAV_ITEMS.map((item) => (
//             <motion.button key={item.id} whileHover={{ x: 2 }} whileTap={{ scale: 0.97 }}
//               onClick={() => { setActiveSection(item.id); setSidebarOpen(false); }}
//               style={{
//                 display: "flex", alignItems: "center", gap: 10,
//                 padding: "11px 14px", borderRadius: 10, border: "none",
//                 background: activeSection === item.id ? "var(--accent-soft)" : "transparent",
//                 color: activeSection === item.id ? "var(--accent)" : "var(--text-secondary)",
//                 fontFamily: "var(--font-body)", fontSize: 14,
//                 fontWeight: activeSection === item.id ? 700 : 400,
//                 cursor: "pointer", textAlign: "left", transition: "all 0.15s",
//                 width: "100%",
//               }}>
//               {item.icon}
//               {item.label}
//               {activeSection === item.id && <FiChevronRight size={14} style={{ marginLeft: "auto" }} />}
//             </motion.button>
//           ))}

//           {/* Bottom status */}
//           <div style={{ marginTop: "auto", padding: "14px", background: "var(--bg-card)", borderRadius: 12, border: "1px solid var(--border)" }}>
//             <div style={{ fontSize: 12, color: "var(--text-muted)", marginBottom: 4 }}>Logged in as</div>
//             <div style={{ fontSize: 13, fontWeight: 700, color: "var(--accent)" }}>{user?.name}</div>
//             <div style={{ fontSize: 11, color: "var(--text-muted)" }}>Administrator</div>
//           </div>
//         </motion.aside>
//       </>

//       {/* ── MAIN CONTENT ── */}
//       <main style={{ flex: 1, padding: "28px 28px 80px", overflowY: "auto", minWidth: 0 }}>

//         {/* Mobile sidebar toggle */}
//         <button onClick={() => setSidebarOpen(true)} className="sidebar-toggle"
//           style={{
//             display: "none", background: "var(--bg-card)", border: "1px solid var(--border)",
//             borderRadius: 10, padding: "8px 14px", color: "var(--text-primary)", marginBottom: 20,
//             fontFamily: "var(--font-body)", fontSize: 13, cursor: "pointer", alignItems: "center", gap: 8,
//           }}>
//           <FiMenu size={16} /> Menu
//         </button>

//         <AnimatePresence mode="wait">
//           {activeSection === "overview" && <OverviewSection key="overview" stats={stats} loading={loading} orders={orders} />}
//           {activeSection === "orders" && <OrdersSection key="orders" orders={orders} onStatusUpdate={handleStatusUpdate} />}
//           {activeSection === "users" && <UsersSection key="users" users={users} onDelete={handleDeleteUser} />}
//           {activeSection === "restaurants" && <RestaurantsSection key="restaurants" />}
//           {activeSection === "analytics" && <AnalyticsSection key="analytics" stats={stats} />}
//         </AnimatePresence>
//       </main>

//       <style>{`
//         .admin-sidebar { display: flex !important; }
//         @media (max-width: 768px) {
//           .admin-sidebar {
//             position: fixed !important; left: 0; top: var(--nav-height);
//             z-index: 50; transform: translateX(-100%);
//             transition: transform 0.3s ease;
//             height: calc(100vh - var(--nav-height)) !important;
//           }
//           .sidebar-toggle { display: flex !important; }
//         }
//       `}</style>
//     </div>
//   );
// }

// // ── SECTION: Overview ──────────────────────────────────────────────────────
// function OverviewSection({ stats, loading, orders }) {
//   const statCards = [
//     { label: "Total Users", value: stats?.stats.totalUsers?.toLocaleString(), icon: "👥", color: "#3b82f6", change: "+12%" },
//     { label: "Total Orders", value: stats?.stats.totalOrders?.toLocaleString(), icon: "📦", color: "#f97316", change: "+8%" },
//     { label: "Revenue", value: `₹${(stats?.stats.totalRevenue / 1000)?.toFixed(0)}K`, icon: "💰", color: "#22c55e", change: "+15%" },
//     { label: "Restaurants", value: stats?.stats.totalRestaurants, icon: "🍽️", color: "#8b5cf6", change: "+3" },
//   ];

//   return (
//     <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
//       <SectionHeader title="Dashboard Overview" subtitle="Welcome back! Here's what's happening today." />

//       {/* Stat Cards */}
//       <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))", gap: 16, marginBottom: 28 }}>
//         {statCards.map((card, i) => (
//           <motion.div key={card.label}
//             initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
//             transition={{ delay: i * 0.08 }}
//             style={{
//               background: "var(--bg-card)", borderRadius: 18,
//               border: "1px solid var(--border)", padding: "22px 20px",
//             }}>
//             <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 14 }}>
//               <span style={{ fontSize: 28 }}>{card.icon}</span>
//               <span style={{ fontSize: 12, fontWeight: 700, color: "var(--success)",
//                 background: "rgba(34,197,94,0.1)", padding: "3px 8px", borderRadius: 6 }}>
//                 {card.change}
//               </span>
//             </div>
//             {loading ? (
//               <div style={{ height: 32, background: "var(--bg-secondary)", borderRadius: 8, animation: "pulse 1.5s infinite" }} />
//             ) : (
//               <div style={{ fontSize: 28, fontWeight: 900, fontFamily: "var(--font-display)", letterSpacing: "-1px", color: card.color }}>
//                 {card.value}
//               </div>
//             )}
//             <div style={{ fontSize: 13, color: "var(--text-muted)", marginTop: 4 }}>{card.label}</div>
//           </motion.div>
//         ))}
//       </div>

//       {/* Mini Chart + Recent Orders */}
//       <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
//         {stats && <MiniBarChart data={stats.last7Days} />}
//         <RecentOrdersMini orders={orders.slice(0, 4)} />
//       </div>

//       <style>{`
//         @keyframes pulse { 0%,100%{opacity:1} 50%{opacity:0.5} }
//         @media (max-width: 900px) {
//           div[style*="grid-template-columns: 1fr 1fr"] { grid-template-columns: 1fr !important; }
//         }
//       `}</style>
//     </motion.div>
//   );
// }

// // ── Mini bar chart (pure CSS/SVG, no library) ──────────────────────────────
// function MiniBarChart({ data }) {
//   const max = Math.max(...data.map((d) => d.revenue));
//   const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

//   return (
//     <div style={{ background: "var(--bg-card)", borderRadius: 18, border: "1px solid var(--border)", padding: 22 }}>
//       <div style={{ fontWeight: 800, fontSize: 15, marginBottom: 4 }}>Revenue — Last 7 Days</div>
//       <div style={{ fontSize: 13, color: "var(--text-muted)", marginBottom: 20 }}>
//         ₹{(data.reduce((a, d) => a + d.revenue, 0) / 1000).toFixed(1)}K total
//       </div>
//       <div style={{ display: "flex", alignItems: "flex-end", gap: 8, height: 110 }}>
//         {data.map((d, i) => {
//           const pct = (d.revenue / max) * 100;
//           return (
//             <div key={i} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 6, height: "100%" }}>
//               <div style={{ flex: 1, display: "flex", alignItems: "flex-end", width: "100%" }}>
//                 <motion.div
//                   initial={{ height: 0 }}
//                   animate={{ height: `${pct}%` }}
//                   transition={{ delay: i * 0.07, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
//                   style={{
//                     width: "100%", borderRadius: "6px 6px 0 0",
//                     background: i === data.length - 1
//                       ? "var(--accent)"
//                       : "linear-gradient(to top, var(--accent-soft), rgba(249,115,22,0.2))",
//                     border: i === data.length - 1 ? "1px solid var(--accent)" : "1px solid var(--border)",
//                   }} />
//               </div>
//               <span style={{ fontSize: 10, color: "var(--text-muted)" }}>{days[i]}</span>
//             </div>
//           );
//         })}
//       </div>
//     </div>
//   );
// }

// function RecentOrdersMini({ orders }) {
//   return (
//     <div style={{ background: "var(--bg-card)", borderRadius: 18, border: "1px solid var(--border)", padding: 22 }}>
//       <div style={{ fontWeight: 800, fontSize: 15, marginBottom: 20 }}>Recent Orders</div>
//       <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
//         {orders.map((o) => (
//           <div key={o._id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
//             <div>
//               <div style={{ fontSize: 13, fontWeight: 600 }}>{o.customer?.name}</div>
//               <div style={{ fontSize: 12, color: "var(--text-muted)" }}>{o.restaurant?.name}</div>
//             </div>
//             <div style={{ textAlign: "right" }}>
//               <div style={{ fontSize: 13, fontWeight: 700 }}>₹{o.pricing?.total}</div>
//               <span style={{
//                 fontSize: 11, fontWeight: 700, padding: "2px 7px", borderRadius: 6,
//                 background: `${STATUS_COLOR[o.status]}18`, color: STATUS_COLOR[o.status],
//               }}>
//                 {o.status}
//               </span>
//             </div>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }

// // ── SECTION: Orders ────────────────────────────────────────────────────────
// function OrdersSection({ orders, onStatusUpdate }) {
//   const [statusFilter, setStatusFilter] = useState("all");
//   const filtered = statusFilter === "all" ? orders : orders.filter((o) => o.status === statusFilter);

//   const NEXT_STATUS = {
//     placed: "confirmed", confirmed: "preparing",
//     preparing: "out_for_delivery", out_for_delivery: "delivered",
//   };

//   return (
//     <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
//       <SectionHeader title="Manage Orders" subtitle={`${orders.length} total orders`} />

//       {/* Filter chips */}
//       <div style={{ display: "flex", gap: 8, marginBottom: 20, flexWrap: "wrap" }}>
//         {["all", "placed", "preparing", "out_for_delivery", "delivered", "cancelled"].map((s) => (
//           <motion.button key={s} whileTap={{ scale: 0.95 }}
//             onClick={() => setStatusFilter(s)}
//             style={{
//               padding: "7px 14px", borderRadius: 10,
//               border: `1px solid ${statusFilter === s ? STATUS_COLOR[s] || "var(--accent)" : "var(--border)"}`,
//               background: statusFilter === s ? `${STATUS_COLOR[s] || "var(--accent)"}18` : "var(--bg-card)",
//               color: statusFilter === s ? (STATUS_COLOR[s] || "var(--accent)") : "var(--text-secondary)",
//               fontFamily: "var(--font-body)", fontSize: 12, fontWeight: 600, cursor: "pointer",
//               textTransform: "capitalize",
//             }}>
//             {s === "all" ? "All" : s.replace(/_/g, " ")}
//           </motion.button>
//         ))}
//       </div>

//       <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
//         {filtered.map((order, i) => (
//           <motion.div key={order._id}
//             initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }}
//             transition={{ delay: i * 0.05 }}
//             style={{
//               background: "var(--bg-card)", borderRadius: 16,
//               border: "1px solid var(--border)", padding: "16px 20px",
//               display: "flex", gap: 16, alignItems: "center", flexWrap: "wrap",
//             }}>
//             {/* Order info */}
//             <div style={{ flex: 2, minWidth: 160 }}>
//               <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 2 }}>{order.orderId}</div>
//               <div style={{ fontSize: 13, color: "var(--text-secondary)" }}>{order.customer?.name}</div>
//               <div style={{ fontSize: 12, color: "var(--text-muted)" }}>{order.restaurant?.name}</div>
//             </div>

//             {/* Amount */}
//             <div style={{ flex: 1, minWidth: 80 }}>
//               <div style={{ fontWeight: 800, fontSize: 16, color: "var(--accent)" }}>₹{order.pricing?.total}</div>
//               <div style={{ fontSize: 12, color: "var(--text-muted)", textTransform: "capitalize" }}>
//                 {order.payment?.method} · {order.payment?.status}
//               </div>
//             </div>

//             {/* Status */}
//             <div style={{ flex: 1, minWidth: 120 }}>
//               <span style={{
//                 fontSize: 12, fontWeight: 700, padding: "5px 10px", borderRadius: 8,
//                 background: `${STATUS_COLOR[order.status]}18`,
//                 color: STATUS_COLOR[order.status],
//                 border: `1px solid ${STATUS_COLOR[order.status]}30`,
//                 textTransform: "capitalize",
//                 display: "inline-block",
//               }}>
//                 {order.status.replace(/_/g, " ")}
//               </span>
//             </div>

//             {/* Actions */}
//             <div style={{ display: "flex", gap: 8 }}>
//               {NEXT_STATUS[order.status] && (
//                 <motion.button whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
//                   onClick={() => onStatusUpdate(order._id, NEXT_STATUS[order.status])}
//                   style={{
//                     padding: "7px 14px", borderRadius: 9,
//                     background: "var(--accent-soft)", border: "1px solid var(--border-hover)",
//                     color: "var(--accent)", fontFamily: "var(--font-body)", fontSize: 12, fontWeight: 700, cursor: "pointer",
//                     display: "flex", alignItems: "center", gap: 5,
//                   }}>
//                   <FiCheck size={12} /> Next
//                 </motion.button>
//               )}
//               {["placed", "confirmed"].includes(order.status) && (
//                 <motion.button whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
//                   onClick={() => onStatusUpdate(order._id, "cancelled")}
//                   style={{
//                     padding: "7px 12px", borderRadius: 9,
//                     background: "rgba(239,68,68,0.08)", border: "1px solid rgba(239,68,68,0.2)",
//                     color: "#ef4444", fontFamily: "var(--font-body)", fontSize: 12, cursor: "pointer",
//                     display: "flex", alignItems: "center", gap: 4,
//                   }}>
//                   <FiX size={12} />
//                 </motion.button>
//               )}
//             </div>
//           </motion.div>
//         ))}
//       </div>
//     </motion.div>
//   );
// }

// // ── SECTION: Users ─────────────────────────────────────────────────────────
// function UsersSection({ users, onDelete }) {
//   const roleColor = { customer: "#3b82f6", admin: "#f97316", delivery: "#22c55e" };

//   return (
//     <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
//       <SectionHeader title="Manage Users" subtitle={`${users.length} users shown`} />

//       <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
//         {users.map((u, i) => (
//           <motion.div key={u._id}
//             initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }}
//             transition={{ delay: i * 0.06 }}
//             style={{
//               background: "var(--bg-card)", borderRadius: 14,
//               border: "1px solid var(--border)", padding: "16px 20px",
//               display: "flex", alignItems: "center", gap: 16, flexWrap: "wrap",
//             }}>
//             {/* Avatar */}
//             <div style={{
//               width: 44, height: 44, borderRadius: 12, flexShrink: 0,
//               background: `${roleColor[u.role]}22`,
//               border: `1px solid ${roleColor[u.role]}44`,
//               display: "flex", alignItems: "center", justifyContent: "center",
//               fontSize: 18, fontWeight: 800, color: roleColor[u.role],
//             }}>
//               {u.name.charAt(0)}
//             </div>

//             {/* Info */}
//             <div style={{ flex: 2, minWidth: 140 }}>
//               <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 2, display: "flex", alignItems: "center", gap: 6 }}>
//                 {u.name}
//                 {u.isVerified
//                   ? <FiCheck size={12} color="var(--success)" />
//                   : <FiAlertCircle size={12} color="#f59e0b" />}
//               </div>
//               <div style={{ fontSize: 12, color: "var(--text-muted)" }}>{u.email}</div>
//             </div>

//             {/* Role badge */}
//             <span style={{
//               fontSize: 12, fontWeight: 700, padding: "4px 10px", borderRadius: 8,
//               background: `${roleColor[u.role]}18`, color: roleColor[u.role],
//               border: `1px solid ${roleColor[u.role]}30`,
//               textTransform: "capitalize",
//             }}>
//               {u.role}
//             </span>

//             {/* Points */}
//             {u.loyaltyPoints > 0 && (
//               <span style={{ fontSize: 12, color: "#f59e0b", fontWeight: 600 }}>
//                 ⭐ {u.loyaltyPoints} pts
//               </span>
//             )}

//             {/* Joined */}
//             <span style={{ fontSize: 12, color: "var(--text-muted)", flex: 1, minWidth: 80 }}>
//               {new Date(u.createdAt).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "2-digit" })}
//             </span>

//             {/* Delete */}
//             {u.role !== "admin" && (
//               <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
//                 onClick={() => onDelete(u._id)}
//                 style={{
//                   width: 34, height: 34, borderRadius: 8, border: "1px solid rgba(239,68,68,0.2)",
//                   background: "rgba(239,68,68,0.08)", color: "#ef4444",
//                   display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer",
//                 }}>
//                 <FiTrash2 size={14} />
//               </motion.button>
//             )}
//           </motion.div>
//         ))}
//       </div>
//     </motion.div>
//   );
// }

// // ── SECTION: Restaurants ───────────────────────────────────────────────────
// function RestaurantsSection() {
//   const MOCK = [
//     { _id: "r1", name: "Burger Barn", cuisine: ["Burgers"], rating: 4.5, isActive: true, totalOrders: 420 },
//     { _id: "r2", name: "Pizza Palace", cuisine: ["Pizza"], rating: 4.3, isActive: true, totalOrders: 380 },
//     { _id: "r3", name: "Spice Route", cuisine: ["Indian"], rating: 4.7, isActive: false, totalOrders: 290 },
//   ];

//   return (
//     <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
//       <SectionHeader title="Restaurants" subtitle={`${MOCK.length} restaurants`} />
//       <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
//         {MOCK.map((r, i) => (
//           <motion.div key={r._id}
//             initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.07 }}
//             style={{
//               background: "var(--bg-card)", borderRadius: 14,
//               border: "1px solid var(--border)", padding: "18px 20px",
//               display: "flex", alignItems: "center", gap: 16, flexWrap: "wrap",
//             }}>
//             <div style={{
//               width: 44, height: 44, borderRadius: 12, background: "var(--bg-secondary)",
//               display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22,
//             }}>🍽️</div>
//             <div style={{ flex: 2, minWidth: 120 }}>
//               <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 2 }}>{r.name}</div>
//               <div style={{ fontSize: 12, color: "var(--text-muted)" }}>{r.cuisine.join(", ")}</div>
//             </div>
//             <div style={{ display: "flex", alignItems: "center", gap: 4, color: "var(--accent)", fontSize: 13, fontWeight: 700 }}>
//               ⭐ {r.rating}
//             </div>
//             <div style={{ fontSize: 13, color: "var(--text-secondary)" }}>
//               {r.totalOrders} orders
//             </div>
//             <span style={{
//               fontSize: 12, fontWeight: 700, padding: "4px 10px", borderRadius: 8,
//               background: r.isActive ? "rgba(34,197,94,0.1)" : "rgba(239,68,68,0.1)",
//               color: r.isActive ? "var(--success)" : "var(--danger)",
//             }}>
//               {r.isActive ? "Active" : "Inactive"}
//             </span>
//             <motion.button whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
//               style={{
//                 padding: "7px 14px", borderRadius: 9, border: "1px solid var(--border)",
//                 background: "var(--bg-secondary)", color: "var(--text-secondary)",
//                 fontFamily: "var(--font-body)", fontSize: 12, cursor: "pointer",
//                 display: "flex", alignItems: "center", gap: 5,
//               }}>
//               <FiSettings size={12} /> Manage
//             </motion.button>
//           </motion.div>
//         ))}
//       </div>
//     </motion.div>
//   );
// }

// // ── SECTION: Analytics ─────────────────────────────────────────────────────
// function AnalyticsSection({ stats }) {
//   if (!stats) return null;

//   const totalRevenue = stats.last7Days.reduce((a, d) => a + d.revenue, 0);
//   const totalOrders7 = stats.last7Days.reduce((a, d) => a + d.count, 0);
//   const avgOrder = totalRevenue / totalOrders7;
//   const maxRev = Math.max(...stats.last7Days.map((d) => d.revenue));

//   return (
//     <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
//       <SectionHeader title="Analytics" subtitle="Last 7 days performance" />

//       {/* KPI row */}
//       <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(170px,1fr))", gap: 14, marginBottom: 28 }}>
//         {[
//           { label: "7-Day Revenue", value: `₹${(totalRevenue/1000).toFixed(1)}K`, icon: "💰", color: "#22c55e" },
//           { label: "7-Day Orders", value: totalOrders7, icon: "📦", color: "#f97316" },
//           { label: "Avg Order Value", value: `₹${avgOrder.toFixed(0)}`, icon: "📊", color: "#8b5cf6" },
//           { label: "Best Day Revenue", value: `₹${(maxRev/1000).toFixed(1)}K`, icon: "🏆", color: "#f59e0b" },
//         ].map((kpi, i) => (
//           <motion.div key={kpi.label}
//             initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
//             transition={{ delay: i * 0.08 }}
//             style={{
//               background: "var(--bg-card)", borderRadius: 16,
//               border: "1px solid var(--border)", padding: "20px 18px",
//             }}>
//             <span style={{ fontSize: 28 }}>{kpi.icon}</span>
//             <div style={{ fontSize: 26, fontWeight: 900, color: kpi.color, letterSpacing: "-1px", marginTop: 10 }}>
//               {kpi.value}
//             </div>
//             <div style={{ fontSize: 12, color: "var(--text-muted)", marginTop: 4 }}>{kpi.label}</div>
//           </motion.div>
//         ))}
//       </div>

//       {/* Detailed chart */}
//       <div style={{ background: "var(--bg-card)", borderRadius: 18, border: "1px solid var(--border)", padding: 24 }}>
//         <div style={{ fontWeight: 800, fontSize: 16, marginBottom: 4 }}>Daily Breakdown</div>
//         <div style={{ fontSize: 13, color: "var(--text-muted)", marginBottom: 24 }}>Revenue & Orders per day</div>

//         <div style={{ overflowX: "auto" }}>
//           <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
//             <thead>
//               <tr>
//                 {["Date", "Orders", "Revenue", "Avg Order", "Performance"].map((h) => (
//                   <th key={h} style={{ textAlign: "left", padding: "10px 12px", color: "var(--text-muted)", fontWeight: 600, borderBottom: "1px solid var(--border)", whiteSpace: "nowrap" }}>
//                     {h}
//                   </th>
//                 ))}
//               </tr>
//             </thead>
//             <tbody>
//               {stats.last7Days.map((day, i) => {
//                 const pct = (day.revenue / maxRev) * 100;
//                 return (
//                   <motion.tr key={day._id}
//                     initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.07 }}
//                     style={{ borderBottom: "1px solid var(--border)" }}>
//                     <td style={{ padding: "12px 12px", fontWeight: 600 }}>
//                       {new Date(day._id).toLocaleDateString("en-IN", { weekday: "short", day: "numeric", month: "short" })}
//                     </td>
//                     <td style={{ padding: "12px 12px" }}>{day.count}</td>
//                     <td style={{ padding: "12px 12px", fontWeight: 700, color: "var(--accent)" }}>₹{day.revenue.toLocaleString()}</td>
//                     <td style={{ padding: "12px 12px", color: "var(--text-secondary)" }}>₹{(day.revenue / day.count).toFixed(0)}</td>
//                     <td style={{ padding: "12px 12px", minWidth: 120 }}>
//                       <div style={{ background: "var(--bg-secondary)", borderRadius: 99, height: 6, overflow: "hidden" }}>
//                         <motion.div
//                           initial={{ width: 0 }}
//                           animate={{ width: `${pct}%` }}
//                           transition={{ delay: 0.3 + i * 0.05, duration: 0.6 }}
//                           style={{ height: "100%", background: "var(--accent)", borderRadius: 99 }} />
//                       </div>
//                     </td>
//                   </motion.tr>
//                 );
//               })}
//             </tbody>
//           </table>
//         </div>
//       </div>
//     </motion.div>
//   );
// }

// // ── Shared UI ──────────────────────────────────────────────────────────────
// function SectionHeader({ title, subtitle }) {
//   return (
//     <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ marginBottom: 24 }}>
//       <h2 style={{ fontSize: 26, fontWeight: 800, letterSpacing: "-1px", marginBottom: 4 }}>{title}</h2>
//       <p style={{ color: "var(--text-secondary)", fontSize: 14 }}>{subtitle}</p>
//     </motion.div>
//   );
// }









import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import {
  FiUsers, FiShoppingBag, FiDollarSign,
  FiTrendingUp, FiMenu, FiX, FiCheck,
  FiAlertCircle, FiTrash2, FiBarChart2,
  FiGrid, FiChevronRight, FiPlus, FiSettings,
  FiTag, FiRefreshCw
} from "react-icons/fi";
import api from "../api/axios";
import { AddRestaurantModal, AddMenuItemModal, AddCouponModal } from "./AdminForms";

// ── Mock data ──────────────────────────────────────────────────────────────
const MOCK_STATS = {
  stats: { totalUsers: 1284, totalOrders: 5621, totalRestaurants: 48, totalRevenue: 842690 },
  last7Days: [
    { _id: "2025-05-26", count: 72,  revenue: 14800 },
    { _id: "2025-05-27", count: 88,  revenue: 18200 },
    { _id: "2025-05-28", count: 65,  revenue: 13100 },
    { _id: "2025-05-29", count: 94,  revenue: 19600 },
    { _id: "2025-05-30", count: 110, revenue: 23400 },
    { _id: "2025-05-31", count: 103, revenue: 21800 },
    { _id: "2025-06-01", count: 128, revenue: 27200 },
  ],
};

const MOCK_ORDERS = [
  { _id: "o1", orderId: "ORD-001", status: "preparing",        createdAt: new Date(Date.now()-10*60000).toISOString(), customer: { name: "Rahul Sharma" }, restaurant: { name: "Burger Barn" },  pricing: { total: 541 }, payment: { method: "online", status: "paid" } },
  { _id: "o2", orderId: "ORD-002", status: "placed",           createdAt: new Date(Date.now()-5*60000).toISOString(),  customer: { name: "Priya Singh" },  restaurant: { name: "Pizza Palace" }, pricing: { total: 481 }, payment: { method: "cod",    status: "pending" } },
  { _id: "o3", orderId: "ORD-003", status: "delivered",        createdAt: new Date(Date.now()-2*3600000).toISOString(),customer: { name: "Amit Kumar" },   restaurant: { name: "Spice Route" }, pricing: { total: 291 }, payment: { method: "online", status: "paid" } },
  { _id: "o4", orderId: "ORD-004", status: "out_for_delivery", createdAt: new Date(Date.now()-30*60000).toISOString(), customer: { name: "Neha Gupta" },   restaurant: { name: "Sushi Stop" },  pricing: { total: 899 }, payment: { method: "online", status: "paid" } },
  { _id: "o5", orderId: "ORD-005", status: "cancelled",        createdAt: new Date(Date.now()-4*3600000).toISOString(),customer: { name: "Raj Patel" },    restaurant: { name: "Taco Fiesta" }, pricing: { total: 312 }, payment: { method: "online", status: "refunded" } },
];

const MOCK_USERS = [
  { _id: "u1", name: "Rahul Sharma", email: "rahul@example.com", role: "customer",  isVerified: true,  createdAt: new Date(Date.now()-7*86400000).toISOString(),  loyaltyPoints: 240 },
  { _id: "u2", name: "Priya Singh",  email: "priya@example.com", role: "customer",  isVerified: true,  createdAt: new Date(Date.now()-14*86400000).toISOString(), loyaltyPoints: 180 },
  { _id: "u3", name: "Amit Kumar",   email: "amit@example.com",  role: "delivery",  isVerified: true,  createdAt: new Date(Date.now()-30*86400000).toISOString(), loyaltyPoints: 0   },
  { _id: "u4", name: "Neha Gupta",   email: "neha@example.com",  role: "customer",  isVerified: false, createdAt: new Date(Date.now()-2*86400000).toISOString(),  loyaltyPoints: 60  },
];

const MOCK_RESTAURANTS = [
  { _id: "r1", name: "Burger Barn",  cuisine: ["Burgers"],  rating: 4.5, isActive: true,  isOpen: true,  totalOrders: 420 },
  { _id: "r2", name: "Pizza Palace", cuisine: ["Pizza"],    rating: 4.3, isActive: true,  isOpen: true,  totalOrders: 380 },
  { _id: "r3", name: "Spice Route",  cuisine: ["Indian"],   rating: 4.7, isActive: false, isOpen: false, totalOrders: 290 },
];

// ── Status helpers ─────────────────────────────────────────────────────────
const STATUS_COLOR = {
  placed: "#f97316", confirmed: "#3b82f6", preparing: "#8b5cf6",
  out_for_delivery: "#f59e0b", delivered: "#22c55e", cancelled: "#ef4444",
};

const NAV_ITEMS = [
  { id: "overview",     label: "Overview",     icon: <FiGrid size={16} /> },
  { id: "orders",       label: "Orders",       icon: <FiShoppingBag size={16} /> },
  { id: "users",        label: "Users",        icon: <FiUsers size={16} /> },
  { id: "restaurants",  label: "Restaurants",  icon: <FiMenu size={16} /> },
  { id: "analytics",    label: "Analytics",    icon: <FiBarChart2 size={16} /> },
  { id: "coupons",      label: "Coupons",      icon: <FiTag size={16} /> },
];

// ══════════════════════════════════════════════════════════════════════════
// MAIN DASHBOARD
// ══════════════════════════════════════════════════════════════════════════
export default function AdminDashboard() {
  const { user }  = useSelector((s) => s.auth);
  const navigate  = useNavigate();
  const [activeSection, setActiveSection] = useState("overview");
  const [sidebarOpen,   setSidebarOpen]   = useState(false);
  const [stats,       setStats]       = useState(null);
  const [orders,      setOrders]      = useState([]);
  const [users,       setUsers]       = useState([]);
  const [restaurants, setRestaurants] = useState([]);
  const [loading,     setLoading]     = useState(true);

  // Modal states
  const [showAddRestaurant, setShowAddRestaurant] = useState(false);
  const [showAddMenu,       setShowAddMenu]       = useState(false);
  const [showAddCoupon,     setShowAddCoupon]     = useState(false);

  useEffect(() => {
    if (!user || user.role !== "admin") { navigate("/"); return; }
    fetchAll();
  }, [user, navigate]);

  const fetchAll = async () => {
    setLoading(true);
    try {
      const [statsRes, ordersRes, usersRes, restRes] = await Promise.all([
        api.get("/admin/stats"),
        api.get("/admin/orders?limit=10"),
        api.get("/admin/users?limit=10"),
        api.get("/restaurants"),
      ]);
      setStats(statsRes.data);
      setOrders(ordersRes.data.orders);
      setUsers(usersRes.data.users);
      setRestaurants(restRes.data.restaurants);
    } catch {
      setStats(MOCK_STATS);
      setOrders(MOCK_ORDERS);
      setUsers(MOCK_USERS);
      setRestaurants(MOCK_RESTAURANTS);
    } finally {
      setLoading(false);
    }
  };

  const handleStatusUpdate = async (orderId, status) => {
    try {
      await api.put(`/orders/${orderId}/status`, { status });
      setOrders((prev) => prev.map((o) => o._id === orderId ? { ...o, status } : o));
      toast.success(`Order → ${status.replace(/_/g, " ")}`);
    } catch { toast.error("Update failed"); }
  };

  const handleDeleteUser = async (userId) => {
    if (!window.confirm("Delete this user?")) return;
    try {
      await api.delete(`/admin/users/${userId}`);
      setUsers((prev) => prev.filter((u) => u._id !== userId));
      toast.success("User deleted.");
    } catch { toast.error("Delete failed"); }
  };

  const handleToggleRestaurant = async (id, currentStatus) => {
    try {
      await api.put(`/restaurants/${id}/toggle`);
      setRestaurants((prev) => prev.map((r) => r._id === id ? { ...r, isOpen: !r.isOpen } : r));
      toast.success("Restaurant status updated!");
    } catch { toast.error("Failed to update"); }
  };

  return (
    <div style={{ display: "flex", minHeight: "100vh", background: "var(--bg-primary)", paddingTop: "var(--nav-height)" }}>

      {/* ── SIDEBAR ── */}
      <AnimatePresence>
        {sidebarOpen && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={() => setSidebarOpen(false)}
            style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.6)", zIndex: 49, top: "var(--nav-height)" }} />
        )}
      </AnimatePresence>

      <motion.aside className="admin-sidebar" style={{
        width: 220, background: "var(--bg-secondary)",
        borderRight: "1px solid var(--border)",
        padding: "24px 12px", display: "flex", flexDirection: "column", gap: 4,
        position: "sticky", top: "var(--nav-height)",
        height: "calc(100vh - var(--nav-height))", overflowY: "auto", flexShrink: 0,
      }}>
        <div style={{ padding: "4px 12px 16px" }}>
          <div style={{ fontSize: 11, fontWeight: 700, color: "var(--text-muted)", letterSpacing: 1.5, textTransform: "uppercase" }}>
            Admin Panel
          </div>
        </div>

        {NAV_ITEMS.map((item) => (
          <motion.button key={item.id} whileHover={{ x: 2 }} whileTap={{ scale: 0.97 }}
            onClick={() => { setActiveSection(item.id); setSidebarOpen(false); }}
            style={{
              display: "flex", alignItems: "center", gap: 10,
              padding: "11px 14px", borderRadius: 10, border: "none",
              background: activeSection === item.id ? "var(--accent-soft)" : "transparent",
              color: activeSection === item.id ? "var(--accent)" : "var(--text-secondary)",
              fontFamily: "var(--font-body)", fontSize: 14,
              fontWeight: activeSection === item.id ? 700 : 400,
              cursor: "pointer", width: "100%", textAlign: "left", transition: "all 0.15s",
            }}>
            {item.icon} {item.label}
            {activeSection === item.id && <FiChevronRight size={14} style={{ marginLeft: "auto" }} />}
          </motion.button>
        ))}

        {/* Quick Add buttons */}
        <div style={{ marginTop: "auto", display: "flex", flexDirection: "column", gap: 8 }}>
          <div style={{ fontSize: 11, fontWeight: 700, color: "var(--text-muted)", letterSpacing: 1, textTransform: "uppercase", padding: "0 4px", marginBottom: 4 }}>
            Quick Add
          </div>
          {[
            { label: "Restaurant", action: () => setShowAddRestaurant(true), icon: "🍽️" },
            { label: "Menu Item",  action: () => setShowAddMenu(true),       icon: "🍔" },
            { label: "Coupon",     action: () => setShowAddCoupon(true),     icon: "🏷️" },
          ].map((btn) => (
            <motion.button key={btn.label} whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }}
              onClick={btn.action}
              style={{
                display: "flex", alignItems: "center", gap: 8,
                padding: "9px 12px", borderRadius: 10,
                background: "var(--bg-card)", border: "1px solid var(--border)",
                color: "var(--text-secondary)", fontFamily: "var(--font-body)",
                fontSize: 12, fontWeight: 600, cursor: "pointer",
              }}>
              <FiPlus size={12} color="var(--accent)" /> {btn.icon} {btn.label}
            </motion.button>
          ))}

          {/* Admin info */}
          <div style={{ marginTop: 8, padding: "12px", background: "var(--bg-card)", borderRadius: 12, border: "1px solid var(--border)" }}>
            <div style={{ fontSize: 11, color: "var(--text-muted)", marginBottom: 2 }}>Logged in as</div>
            <div style={{ fontSize: 13, fontWeight: 700, color: "var(--accent)" }}>{user?.name}</div>
            <div style={{ fontSize: 11, color: "var(--text-muted)" }}>Administrator</div>
          </div>
        </div>
      </motion.aside>

      {/* ── MAIN CONTENT ── */}
      <main style={{ flex: 1, padding: "28px 28px 80px", overflowY: "auto", minWidth: 0 }}>

        {/* Mobile header */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }} className="mobile-header">
          <button onClick={() => setSidebarOpen(true)} className="sidebar-toggle"
            style={{
              background: "var(--bg-card)", border: "1px solid var(--border)",
              borderRadius: 10, padding: "8px 14px", color: "var(--text-primary)",
              fontFamily: "var(--font-body)", fontSize: 13, cursor: "pointer",
              display: "flex", alignItems: "center", gap: 8,
            }}>
            <FiMenu size={16} /> Menu
          </button>
          <div style={{ display: "flex", gap: 8 }}>
            <motion.button whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
              onClick={() => setShowAddRestaurant(true)}
              style={{
                padding: "8px 14px", borderRadius: 10, background: "var(--accent)",
                border: "none", color: "#fff", fontFamily: "var(--font-body)",
                fontSize: 12, fontWeight: 700, cursor: "pointer",
                display: "flex", alignItems: "center", gap: 6,
              }}>
              <FiPlus size={12} /> Add
            </motion.button>
          </div>
        </div>

        <AnimatePresence mode="wait">
          {activeSection === "overview"    && <OverviewSection   key="overview"    stats={stats} loading={loading} orders={orders} onAddRestaurant={() => setShowAddRestaurant(true)} onAddMenu={() => setShowAddMenu(true)} />}
          {activeSection === "orders"      && <OrdersSection     key="orders"      orders={orders} onStatusUpdate={handleStatusUpdate} />}
          {activeSection === "users"       && <UsersSection      key="users"       users={users} onDelete={handleDeleteUser} />}
          {activeSection === "restaurants" && <RestaurantsSection key="restaurants" restaurants={restaurants} onToggle={handleToggleRestaurant} onAdd={() => setShowAddRestaurant(true)} onRefresh={fetchAll} />}
          {activeSection === "analytics"   && <AnalyticsSection  key="analytics"   stats={stats} />}
          {activeSection === "coupons"     && <CouponsSection    key="coupons"     onAdd={() => setShowAddCoupon(true)} />}
        </AnimatePresence>
      </main>

      {/* ── MODALS ── */}
      {showAddRestaurant && (
        <AddRestaurantModal
          onClose={() => setShowAddRestaurant(false)}
          onSuccess={fetchAll}
        />
      )}
      {showAddMenu && (
        <AddMenuItemModal
          restaurants={restaurants}
          onClose={() => setShowAddMenu(false)}
          onSuccess={() => toast.success("Menu updated!")}
        />
      )}
      {showAddCoupon && (
        <AddCouponModal
          onClose={() => setShowAddCoupon(false)}
          onSuccess={fetchAll}
        />
      )}

      <style>{`
        .admin-sidebar { display: flex !important; }
        .mobile-header .sidebar-toggle { display: none; }
        @media (max-width: 768px) {
          .admin-sidebar {
            position: fixed !important; left: 0; top: var(--nav-height);
            z-index: 50; transform: translateX(-100%);
            transition: transform 0.3s ease;
            height: calc(100vh - var(--nav-height)) !important;
          }
          .mobile-header .sidebar-toggle { display: flex !important; }
          main { padding: 20px 16px 80px !important; }
        }
      `}</style>
    </div>
  );
}

// ══════════════════════════════════════════════════════════════════════════
// OVERVIEW SECTION
// ══════════════════════════════════════════════════════════════════════════
function OverviewSection({ stats, loading, orders, onAddRestaurant, onAddMenu }) {
  const statCards = [
    { label: "Total Users",       value: stats?.stats.totalUsers?.toLocaleString(),                          icon: "👥", color: "#3b82f6", change: "+12%" },
    { label: "Total Orders",      value: stats?.stats.totalOrders?.toLocaleString(),                         icon: "📦", color: "#f97316", change: "+8%"  },
    { label: "Revenue",           value: `₹${((stats?.stats.totalRevenue || 0) / 1000).toFixed(0)}K`,       icon: "💰", color: "#22c55e", change: "+15%" },
    { label: "Restaurants",       value: stats?.stats.totalRestaurants,                                      icon: "🍽️", color: "#8b5cf6", change: "+3"   },
  ];

  return (
    <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 24, flexWrap: "wrap", gap: 12 }}>
        <div>
          <h2 style={{ fontSize: 26, fontWeight: 800, letterSpacing: "-1px", marginBottom: 4 }}>Dashboard</h2>
          <p style={{ color: "var(--text-secondary)", fontSize: 14 }}>Welcome back! Here's today's summary.</p>
        </div>
        <div style={{ display: "flex", gap: 10 }}>
          {[
            { label: "+ Restaurant", action: onAddRestaurant },
            { label: "+ Menu Item",  action: onAddMenu },
          ].map((btn) => (
            <motion.button key={btn.label} whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }}
              onClick={btn.action}
              style={{
                padding: "10px 16px", borderRadius: 12,
                background: "var(--accent-soft)", border: "1px solid var(--border-hover)",
                color: "var(--accent)", fontFamily: "var(--font-body)",
                fontWeight: 700, fontSize: 13, cursor: "pointer",
              }}>
              {btn.label}
            </motion.button>
          ))}
        </div>
      </div>

      {/* Stat Cards */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(200px,1fr))", gap: 16, marginBottom: 24 }}>
        {statCards.map((card, i) => (
          <motion.div key={card.label}
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08 }}
            style={{ background: "var(--bg-card)", borderRadius: 18, border: "1px solid var(--border)", padding: "22px 20px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 14 }}>
              <span style={{ fontSize: 28 }}>{card.icon}</span>
              <span style={{ fontSize: 12, fontWeight: 700, color: "var(--success)", background: "rgba(34,197,94,0.1)", padding: "3px 8px", borderRadius: 6 }}>
                {card.change}
              </span>
            </div>
            {loading
              ? <div style={{ height: 32, background: "var(--bg-secondary)", borderRadius: 8, animation: "pulse 1.5s infinite" }} />
              : <div style={{ fontSize: 28, fontWeight: 900, fontFamily: "var(--font-display)", letterSpacing: "-1px", color: card.color }}>{card.value}</div>
            }
            <div style={{ fontSize: 13, color: "var(--text-muted)", marginTop: 4 }}>{card.label}</div>
          </motion.div>
        ))}
      </div>

      {/* Charts + Recent */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
        {stats && <MiniBarChart data={stats.last7Days} />}
        <RecentOrdersMini orders={orders.slice(0, 5)} />
      </div>

      <style>{`
        @keyframes pulse { 0%,100%{opacity:1} 50%{opacity:0.5} }
        @media (max-width: 900px) {
          div[style*="grid-template-columns: 1fr 1fr"] { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </motion.div>
  );
}

// ── Mini bar chart ─────────────────────────────────────────────────────────
function MiniBarChart({ data }) {
  const max  = Math.max(...data.map((d) => d.revenue));
  const days = ["Mon","Tue","Wed","Thu","Fri","Sat","Sun"];
  return (
    <div style={{ background: "var(--bg-card)", borderRadius: 18, border: "1px solid var(--border)", padding: 22 }}>
      <div style={{ fontWeight: 800, fontSize: 15, marginBottom: 4 }}>Revenue — Last 7 Days</div>
      <div style={{ fontSize: 13, color: "var(--text-muted)", marginBottom: 20 }}>
        ₹{(data.reduce((a,d) => a + d.revenue, 0) / 1000).toFixed(1)}K total
      </div>
      <div style={{ display: "flex", alignItems: "flex-end", gap: 8, height: 110 }}>
        {data.map((d, i) => {
          const pct = (d.revenue / max) * 100;
          return (
            <div key={i} title={`₹${d.revenue}`}
              style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 6, height: "100%" }}>
              <div style={{ flex: 1, display: "flex", alignItems: "flex-end", width: "100%" }}>
                <motion.div
                  initial={{ height: 0 }}
                  animate={{ height: `${pct}%` }}
                  transition={{ delay: i * 0.07, duration: 0.5, ease: [0.22,1,0.36,1] }}
                  style={{
                    width: "100%", borderRadius: "6px 6px 0 0",
                    background: i === data.length - 1 ? "var(--accent)" : "linear-gradient(to top, var(--accent-soft), rgba(249,115,22,0.2))",
                    border: `1px solid ${i === data.length - 1 ? "var(--accent)" : "var(--border)"}`,
                  }} />
              </div>
              <span style={{ fontSize: 10, color: "var(--text-muted)" }}>{days[i]}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function RecentOrdersMini({ orders }) {
  return (
    <div style={{ background: "var(--bg-card)", borderRadius: 18, border: "1px solid var(--border)", padding: 22 }}>
      <div style={{ fontWeight: 800, fontSize: 15, marginBottom: 20 }}>Recent Orders</div>
      <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
        {orders.map((o) => (
          <div key={o._id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div>
              <div style={{ fontSize: 13, fontWeight: 600 }}>{o.customer?.name}</div>
              <div style={{ fontSize: 12, color: "var(--text-muted)" }}>{o.restaurant?.name}</div>
            </div>
            <div style={{ textAlign: "right" }}>
              <div style={{ fontSize: 13, fontWeight: 700 }}>₹{o.pricing?.total}</div>
              <span style={{ fontSize: 11, fontWeight: 700, padding: "2px 7px", borderRadius: 6, background: `${STATUS_COLOR[o.status]}18`, color: STATUS_COLOR[o.status] }}>
                {o.status?.replace(/_/g, " ")}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ══════════════════════════════════════════════════════════════════════════
// ORDERS SECTION
// ══════════════════════════════════════════════════════════════════════════
function OrdersSection({ orders, onStatusUpdate }) {
  const [statusFilter, setStatusFilter] = useState("all");
  const filtered = statusFilter === "all" ? orders : orders.filter((o) => o.status === statusFilter);

  const NEXT_STATUS = {
    placed: "confirmed", confirmed: "preparing",
    preparing: "out_for_delivery", out_for_delivery: "delivered",
  };

  return (
    <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
      <SectionHeader title="Manage Orders" subtitle={`${orders.length} total orders`} />

      <div style={{ display: "flex", gap: 8, marginBottom: 20, flexWrap: "wrap" }}>
        {["all","placed","preparing","out_for_delivery","delivered","cancelled"].map((s) => (
          <motion.button key={s} whileTap={{ scale: 0.95 }}
            onClick={() => setStatusFilter(s)}
            style={{
              padding: "7px 14px", borderRadius: 10,
              border: `1px solid ${statusFilter === s ? (STATUS_COLOR[s] || "var(--accent)") : "var(--border)"}`,
              background: statusFilter === s ? `${STATUS_COLOR[s] || "var(--accent)"}18` : "var(--bg-card)",
              color: statusFilter === s ? (STATUS_COLOR[s] || "var(--accent)") : "var(--text-secondary)",
              fontFamily: "var(--font-body)", fontSize: 12, fontWeight: 600, cursor: "pointer", textTransform: "capitalize",
            }}>
            {s === "all" ? "All" : s.replace(/_/g," ")}
          </motion.button>
        ))}
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        {filtered.map((order, i) => (
          <motion.div key={order._id}
            initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.05 }}
            style={{
              background: "var(--bg-card)", borderRadius: 14,
              border: "1px solid var(--border)", padding: "16px 20px",
              display: "flex", gap: 16, alignItems: "center", flexWrap: "wrap",
            }}>
            <div style={{ flex: 2, minWidth: 140 }}>
              <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 2 }}>{order.orderId}</div>
              <div style={{ fontSize: 13, color: "var(--text-secondary)" }}>{order.customer?.name}</div>
              <div style={{ fontSize: 12, color: "var(--text-muted)" }}>{order.restaurant?.name}</div>
            </div>
            <div style={{ flex: 1, minWidth: 80 }}>
              <div style={{ fontWeight: 800, fontSize: 16, color: "var(--accent)" }}>₹{order.pricing?.total}</div>
              <div style={{ fontSize: 12, color: "var(--text-muted)", textTransform: "capitalize" }}>
                {order.payment?.method} · {order.payment?.status}
              </div>
            </div>
            <div style={{ flex: 1, minWidth: 120 }}>
              <span style={{
                fontSize: 12, fontWeight: 700, padding: "5px 10px", borderRadius: 8,
                background: `${STATUS_COLOR[order.status]}18`, color: STATUS_COLOR[order.status],
                border: `1px solid ${STATUS_COLOR[order.status]}30`, textTransform: "capitalize", display: "inline-block",
              }}>
                {order.status?.replace(/_/g," ")}
              </span>
            </div>
            <div style={{ display: "flex", gap: 8 }}>
              {NEXT_STATUS[order.status] && (
                <motion.button whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
                  onClick={() => onStatusUpdate(order._id, NEXT_STATUS[order.status])}
                  style={{
                    padding: "7px 14px", borderRadius: 9,
                    background: "var(--accent-soft)", border: "1px solid var(--border-hover)",
                    color: "var(--accent)", fontFamily: "var(--font-body)",
                    fontSize: 12, fontWeight: 700, cursor: "pointer",
                    display: "flex", alignItems: "center", gap: 5,
                  }}>
                  <FiCheck size={12} /> Next
                </motion.button>
              )}
              {["placed","confirmed"].includes(order.status) && (
                <motion.button whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
                  onClick={() => onStatusUpdate(order._id, "cancelled")}
                  style={{
                    padding: "7px 12px", borderRadius: 9,
                    background: "rgba(239,68,68,0.08)", border: "1px solid rgba(239,68,68,0.2)",
                    color: "#ef4444", fontFamily: "var(--font-body)", fontSize: 12, cursor: "pointer",
                    display: "flex", alignItems: "center", gap: 4,
                  }}>
                  <FiX size={12} />
                </motion.button>
              )}
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}

// ══════════════════════════════════════════════════════════════════════════
// USERS SECTION
// ══════════════════════════════════════════════════════════════════════════
function UsersSection({ users, onDelete }) {
  const roleColor = { customer: "#3b82f6", admin: "#f97316", delivery: "#22c55e" };
  return (
    <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
      <SectionHeader title="Manage Users" subtitle={`${users.length} users`} />
      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        {users.map((u, i) => (
          <motion.div key={u._id}
            initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.06 }}
            style={{ background: "var(--bg-card)", borderRadius: 14, border: "1px solid var(--border)", padding: "16px 20px", display: "flex", alignItems: "center", gap: 16, flexWrap: "wrap" }}>
            <div style={{
              width: 44, height: 44, borderRadius: 12, flexShrink: 0,
              background: `${roleColor[u.role]}22`, border: `1px solid ${roleColor[u.role]}44`,
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: 18, fontWeight: 800, color: roleColor[u.role],
            }}>
              {u.name.charAt(0)}
            </div>
            <div style={{ flex: 2, minWidth: 140 }}>
              <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 2, display: "flex", alignItems: "center", gap: 6 }}>
                {u.name}
                {u.isVerified ? <FiCheck size={12} color="var(--success)" /> : <FiAlertCircle size={12} color="#f59e0b" />}
              </div>
              <div style={{ fontSize: 12, color: "var(--text-muted)" }}>{u.email}</div>
            </div>
            <span style={{ fontSize: 12, fontWeight: 700, padding: "4px 10px", borderRadius: 8, background: `${roleColor[u.role]}18`, color: roleColor[u.role], border: `1px solid ${roleColor[u.role]}30`, textTransform: "capitalize" }}>
              {u.role}
            </span>
            {u.loyaltyPoints > 0 && (
              <span style={{ fontSize: 12, color: "#f59e0b", fontWeight: 600 }}>⭐ {u.loyaltyPoints} pts</span>
            )}
            <span style={{ fontSize: 12, color: "var(--text-muted)", flex: 1, minWidth: 80 }}>
              {new Date(u.createdAt).toLocaleDateString("en-IN", { day:"numeric", month:"short", year:"2-digit" })}
            </span>
            {u.role !== "admin" && (
              <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
                onClick={() => onDelete(u._id)}
                style={{ width: 34, height: 34, borderRadius: 8, border: "1px solid rgba(239,68,68,0.2)", background: "rgba(239,68,68,0.08)", color: "#ef4444", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}>
                <FiTrash2 size={14} />
              </motion.button>
            )}
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}

// ══════════════════════════════════════════════════════════════════════════
// RESTAURANTS SECTION
// ══════════════════════════════════════════════════════════════════════════
function RestaurantsSection({ restaurants, onToggle, onAdd, onRefresh }) {
  return (
    <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24, flexWrap: "wrap", gap: 12 }}>
        <div>
          <h2 style={{ fontSize: 26, fontWeight: 800, letterSpacing: "-1px", marginBottom: 4 }}>Restaurants</h2>
          <p style={{ color: "var(--text-secondary)", fontSize: 14 }}>{restaurants.length} total</p>
        </div>
        <div style={{ display: "flex", gap: 10 }}>
          <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }}
            onClick={onRefresh}
            style={{ padding: "10px 16px", borderRadius: 12, background: "var(--bg-card)", border: "1px solid var(--border)", color: "var(--text-secondary)", fontFamily: "var(--font-body)", fontSize: 13, cursor: "pointer", display: "flex", alignItems: "center", gap: 6 }}>
            <FiRefreshCw size={13} /> Refresh
          </motion.button>
          <motion.button whileHover={{ scale: 1.02, boxShadow: "var(--shadow-accent)" }} whileTap={{ scale: 0.97 }}
            onClick={onAdd}
            style={{ padding: "10px 18px", borderRadius: 12, background: "var(--accent)", border: "none", color: "#fff", fontFamily: "var(--font-body)", fontWeight: 700, fontSize: 13, cursor: "pointer", display: "flex", alignItems: "center", gap: 6 }}>
            <FiPlus size={14} /> Add Restaurant
          </motion.button>
        </div>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        {restaurants.map((r, i) => (
          <motion.div key={r._id}
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.07 }}
            style={{ background: "var(--bg-card)", borderRadius: 14, border: "1px solid var(--border)", padding: "18px 20px", display: "flex", alignItems: "center", gap: 16, flexWrap: "wrap" }}>
            <div style={{ width: 44, height: 44, borderRadius: 12, background: "var(--bg-secondary)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22 }}>
              🍽️
            </div>
            <div style={{ flex: 2, minWidth: 120 }}>
              <div style={{ fontWeight: 700, fontSize: 15, marginBottom: 2 }}>{r.name}</div>
              <div style={{ fontSize: 12, color: "var(--text-muted)" }}>{r.cuisine?.join(", ")}</div>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 4, color: "var(--accent)", fontSize: 13, fontWeight: 700 }}>
              ⭐ {r.rating}
            </div>
            <div style={{ fontSize: 13, color: "var(--text-secondary)" }}>{r.totalOrders || 0} orders</div>

            {/* Open/Close toggle */}
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <span style={{ fontSize: 12, color: "var(--text-muted)" }}>{r.isOpen ? "Open" : "Closed"}</span>
              <div onClick={() => onToggle(r._id, r.isOpen)}
                style={{
                  width: 42, height: 24, borderRadius: 99,
                  background: r.isOpen ? "var(--success)" : "var(--bg-secondary)",
                  border: "1px solid var(--border)",
                  position: "relative", cursor: "pointer", transition: "background 0.2s",
                }}>
                <div style={{
                  position: "absolute", top: 3,
                  left: r.isOpen ? 20 : 3,
                  width: 16, height: 16, borderRadius: "50%",
                  background: "#fff", transition: "left 0.2s",
                }} />
              </div>
            </div>

            <span style={{ fontSize: 12, fontWeight: 700, padding: "4px 10px", borderRadius: 8, background: r.isActive ? "rgba(34,197,94,0.1)" : "rgba(239,68,68,0.1)", color: r.isActive ? "var(--success)" : "var(--danger)" }}>
              {r.isActive ? "Active" : "Inactive"}
            </span>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}

// ══════════════════════════════════════════════════════════════════════════
// COUPONS SECTION
// ══════════════════════════════════════════════════════════════════════════
function CouponsSection({ onAdd }) {
  const [coupons, setCoupons] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Mock coupons
    setCoupons([
      { _id: "c1", code: "RUSH20",  discountType: "percentage", discountValue: 20, usedCount: 45,  usageLimit: 100, isActive: true,  validTill: "2025-12-31" },
      { _id: "c2", code: "FLAT50",  discountType: "flat",       discountValue: 50, usedCount: 12,  usageLimit: 50,  isActive: true,  validTill: "2025-09-30" },
      { _id: "c3", code: "FIRST100",discountType: "flat",       discountValue: 100,usedCount: 98,  usageLimit: 100, isActive: false, validTill: "2025-05-01" },
    ]);
    setLoading(false);
  }, []);

  return (
    <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
        <div>
          <h2 style={{ fontSize: 26, fontWeight: 800, letterSpacing: "-1px", marginBottom: 4 }}>Coupons</h2>
          <p style={{ color: "var(--text-secondary)", fontSize: 14 }}>{coupons.length} coupons</p>
        </div>
        <motion.button whileHover={{ scale: 1.02, boxShadow: "var(--shadow-accent)" }} whileTap={{ scale: 0.97 }}
          onClick={onAdd}
          style={{ padding: "10px 18px", borderRadius: 12, background: "var(--accent)", border: "none", color: "#fff", fontFamily: "var(--font-body)", fontWeight: 700, fontSize: 13, cursor: "pointer", display: "flex", alignItems: "center", gap: 6 }}>
          <FiPlus size={14} /> Create Coupon
        </motion.button>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        {coupons.map((c, i) => (
          <motion.div key={c._id}
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.08 }}
            style={{ background: "var(--bg-card)", borderRadius: 14, border: "1px solid var(--border)", padding: "18px 20px", display: "flex", alignItems: "center", gap: 16, flexWrap: "wrap" }}>
            <div style={{ width: 44, height: 44, borderRadius: 12, background: "var(--accent-soft)", border: "1px solid var(--border-hover)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20 }}>
              🏷️
            </div>
            <div style={{ flex: 2, minWidth: 120 }}>
              <div style={{ fontWeight: 800, fontSize: 16, color: "var(--accent)", marginBottom: 2 }}>{c.code}</div>
              <div style={{ fontSize: 12, color: "var(--text-muted)" }}>
                {c.discountType === "percentage" ? `${c.discountValue}% off` : `₹${c.discountValue} off`}
              </div>
            </div>
            {/* Usage bar */}
            <div style={{ flex: 2, minWidth: 120 }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
                <span style={{ fontSize: 11, color: "var(--text-muted)" }}>Usage</span>
                <span style={{ fontSize: 11, color: "var(--text-secondary)", fontWeight: 600 }}>{c.usedCount}/{c.usageLimit}</span>
              </div>
              <div style={{ background: "var(--bg-secondary)", borderRadius: 99, height: 5 }}>
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${(c.usedCount / c.usageLimit) * 100}%` }}
                  transition={{ duration: 0.6, delay: i * 0.1 }}
                  style={{ height: "100%", background: "var(--accent)", borderRadius: 99 }} />
              </div>
            </div>
            <span style={{ fontSize: 12, color: "var(--text-muted)" }}>Till {c.validTill}</span>
            <span style={{ fontSize: 12, fontWeight: 700, padding: "4px 10px", borderRadius: 8, background: c.isActive ? "rgba(34,197,94,0.1)" : "rgba(239,68,68,0.1)", color: c.isActive ? "var(--success)" : "var(--danger)" }}>
              {c.isActive ? "Active" : "Expired"}
            </span>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}

// ══════════════════════════════════════════════════════════════════════════
// ANALYTICS SECTION
// ══════════════════════════════════════════════════════════════════════════
function AnalyticsSection({ stats }) {
  if (!stats) return null;
  const totalRevenue = stats.last7Days.reduce((a, d) => a + d.revenue, 0);
  const totalOrders7 = stats.last7Days.reduce((a, d) => a + d.count, 0);
  const maxRev       = Math.max(...stats.last7Days.map((d) => d.revenue));

  return (
    <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
      <SectionHeader title="Analytics" subtitle="Last 7 days performance" />
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(170px,1fr))", gap: 14, marginBottom: 28 }}>
        {[
          { label: "7-Day Revenue",    value: `₹${(totalRevenue/1000).toFixed(1)}K`, icon: "💰", color: "#22c55e" },
          { label: "7-Day Orders",     value: totalOrders7,                           icon: "📦", color: "#f97316" },
          { label: "Avg Order Value",  value: `₹${(totalRevenue/totalOrders7).toFixed(0)}`, icon: "📊", color: "#8b5cf6" },
          { label: "Best Day Revenue", value: `₹${(maxRev/1000).toFixed(1)}K`,        icon: "🏆", color: "#f59e0b" },
        ].map((kpi, i) => (
          <motion.div key={kpi.label}
            initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.08 }}
            style={{ background: "var(--bg-card)", borderRadius: 16, border: "1px solid var(--border)", padding: "20px 18px" }}>
            <span style={{ fontSize: 28 }}>{kpi.icon}</span>
            <div style={{ fontSize: 26, fontWeight: 900, color: kpi.color, letterSpacing: "-1px", marginTop: 10 }}>{kpi.value}</div>
            <div style={{ fontSize: 12, color: "var(--text-muted)", marginTop: 4 }}>{kpi.label}</div>
          </motion.div>
        ))}
      </div>

      <div style={{ background: "var(--bg-card)", borderRadius: 18, border: "1px solid var(--border)", padding: 24 }}>
        <div style={{ fontWeight: 800, fontSize: 16, marginBottom: 20 }}>Daily Breakdown</div>
        <div style={{ overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
            <thead>
              <tr>
                {["Date","Orders","Revenue","Avg Order","Performance"].map((h) => (
                  <th key={h} style={{ textAlign: "left", padding: "10px 12px", color: "var(--text-muted)", fontWeight: 600, borderBottom: "1px solid var(--border)", whiteSpace: "nowrap" }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {stats.last7Days.map((day, i) => (
                <motion.tr key={day._id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.07 }} style={{ borderBottom: "1px solid var(--border)" }}>
                  <td style={{ padding: "12px 12px", fontWeight: 600 }}>
                    {new Date(day._id).toLocaleDateString("en-IN", { weekday:"short", day:"numeric", month:"short" })}
                  </td>
                  <td style={{ padding: "12px 12px" }}>{day.count}</td>
                  <td style={{ padding: "12px 12px", fontWeight: 700, color: "var(--accent)" }}>₹{day.revenue.toLocaleString()}</td>
                  <td style={{ padding: "12px 12px", color: "var(--text-secondary)" }}>₹{(day.revenue/day.count).toFixed(0)}</td>
                  <td style={{ padding: "12px 12px", minWidth: 120 }}>
                    <div style={{ background: "var(--bg-secondary)", borderRadius: 99, height: 6, overflow: "hidden" }}>
                      <motion.div
                        initial={{ width: 0 }} animate={{ width: `${(day.revenue/maxRev)*100}%` }}
                        transition={{ delay: 0.3 + i * 0.05, duration: 0.6 }}
                        style={{ height: "100%", background: "var(--accent)", borderRadius: 99 }} />
                    </div>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </motion.div>
  );
}

function SectionHeader({ title, subtitle }) {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ marginBottom: 24 }}>
      <h2 style={{ fontSize: 26, fontWeight: 800, letterSpacing: "-1px", marginBottom: 4 }}>{title}</h2>
      <p style={{ color: "var(--text-secondary)", fontSize: 14 }}>{subtitle}</p>
    </motion.div>
  );
}