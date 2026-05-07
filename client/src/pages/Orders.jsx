










// import { useEffect, useState, useCallback } from "react";
// import { motion, AnimatePresence } from "framer-motion";
// import { Link, useNavigate } from "react-router-dom";
// import { useSelector } from "react-redux";
// import toast from "react-hot-toast";
// import {
//   FiPackage, FiCheck, FiClock, FiX,
//   FiChevronDown, FiChevronUp, FiStar,
//   FiRepeat, FiFileText, FiMapPin
// } from "react-icons/fi";
// import api from "../api/axios";
// import { useOrderTracking } from "../hooks/useSocket";

// // ── Status config ──────────────────────────────────────────────────────────
// const STATUS_STEPS = [
//   { key: "placed",           label: "Placed",       icon: "📋" },
//   { key: "confirmed",        label: "Confirmed",    icon: "✅" },
//   { key: "preparing",        label: "Preparing",    icon: "👨‍🍳" },
//   { key: "out_for_delivery", label: "On the way",   icon: "🛵" },
//   { key: "delivered",        label: "Delivered",    icon: "🎉" },
// ];

// const STATUS_COLOR = {
//   placed:           "#f97316",
//   confirmed:        "#3b82f6",
//   preparing:        "#8b5cf6",
//   out_for_delivery: "#f59e0b",
//   delivered:        "#22c55e",
//   cancelled:        "#ef4444",
// };

// // ── Mock orders ────────────────────────────────────────────────────────────
// const MOCK_ORDERS = [
//   {
//     _id: "ord1", orderId: "ORD-1716000001-AB1C2",
//     status: "out_for_delivery",
//     createdAt: new Date(Date.now() - 25 * 60000).toISOString(),
//     estimatedDelivery: new Date(Date.now() + 15 * 60000).toISOString(),
//     restaurant: { name: "Burger Barn", image: null },
//     items: [
//       { name: "Classic Smash Burger", quantity: 2, price: 179 },
//       { name: "Loaded Cheese Fries",  quantity: 1, price: 129 },
//     ],
//     pricing: { subtotal: 487, deliveryFee: 30, tax: 24, discount: 0, total: 541 },
//     payment: { method: "online", status: "paid" },
//     deliveryAddress: { street: "12 MG Road", city: "Bangalore" },
//   },
//   {
//     _id: "ord2", orderId: "ORD-1715800002-XY9Z3",
//     status: "delivered",
//     createdAt: new Date(Date.now() - 2 * 3600000).toISOString(),
//     deliveredAt: new Date(Date.now() - 1.5 * 3600000).toISOString(),
//     restaurant: { name: "Pizza Palace", image: null },
//     items: [
//       { name: "Margherita Pizza", quantity: 1, price: 299 },
//       { name: "Garlic Bread",     quantity: 2, price: 89  },
//     ],
//     pricing: { subtotal: 477, deliveryFee: 30, tax: 24, discount: 50, total: 481 },
//     payment: { method: "online", status: "paid" },
//     deliveryAddress: { street: "12 MG Road", city: "Bangalore" },
//   },
//   {
//     _id: "ord3", orderId: "ORD-1715600003-MN7P8",
//     status: "cancelled",
//     createdAt: new Date(Date.now() - 5 * 3600000).toISOString(),
//     restaurant: { name: "Spice Route", image: null },
//     items: [{ name: "Chicken Biryani", quantity: 1, price: 249 }],
//     pricing: { subtotal: 249, deliveryFee: 30, tax: 12, discount: 0, total: 291 },
//     payment: { method: "cod", status: "pending" },
//     cancellationReason: "Restaurant was too busy",
//     deliveryAddress: { street: "12 MG Road", city: "Bangalore" },
//   },
// ];

// // ── Helpers ────────────────────────────────────────────────────────────────
// function timeAgo(dateStr) {
//   const diff = Date.now() - new Date(dateStr).getTime();
//   const mins = Math.floor(diff / 60000);
//   const hrs  = Math.floor(mins / 60);
//   if (mins < 1)  return "Just now";
//   if (mins < 60) return `${mins}m ago`;
//   if (hrs < 24)  return `${hrs}h ago`;
//   return new Date(dateStr).toLocaleDateString("en-IN", { day: "numeric", month: "short" });
// }

// function etaMinutes(dateStr) {
//   const diff = new Date(dateStr).getTime() - Date.now();
//   return diff > 0 ? Math.ceil(diff / 60000) : 0;
// }

// // ══════════════════════════════════════════════════════════════════════════
// // MAIN ORDERS PAGE
// // ══════════════════════════════════════════════════════════════════════════
// export default function Orders() {
//   const { user }    = useSelector((s) => s.auth);
//   const navigate    = useNavigate();
//   const [orders,    setOrders]    = useState([]);
//   const [loading,   setLoading]   = useState(true);
//   const [activeTab, setActiveTab] = useState("active");

//   useEffect(() => {
//     if (!user) { navigate("/login"); return; }
//     api.get("/orders/my")
//       .then(({ data }) => setOrders(data.orders))
//       .catch(() => setOrders(MOCK_ORDERS))
//       .finally(() => setLoading(false));
//   }, [user, navigate]);

//   const handleOrderUpdate = useCallback((updatedOrder) => {
//     setOrders((prev) =>
//       prev.map((o) => o._id === updatedOrder._id ? { ...o, ...updatedOrder } : o)
//     );
//   }, []);

//   const activeOrders  = orders.filter((o) => !["delivered", "cancelled"].includes(o.status));
//   const historyOrders = orders.filter((o) => ["delivered", "cancelled"].includes(o.status));
//   const displayed     = activeTab === "active" ? activeOrders : historyOrders;

//   return (
//     <div style={{ paddingTop: "var(--nav-height)", minHeight: "100vh", background: "var(--bg-primary)" }}>
//       <div style={{ maxWidth: 760, margin: "0 auto", padding: "40px 5% 100px" }}>

//         {/* Header */}
//         <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
//           style={{ marginBottom: 32 }}>
//           <h1 style={{ fontSize: 36, fontWeight: 800, letterSpacing: "-1.5px", marginBottom: 4 }}>
//             My Orders
//           </h1>
//           <p style={{ color: "var(--text-secondary)" }}>
//             {activeOrders.length} active · {historyOrders.length} past
//           </p>
//         </motion.div>

//         {/* Tabs */}
//         <div style={{
//           display: "flex", background: "var(--bg-card)",
//           borderRadius: 14, border: "1px solid var(--border)",
//           padding: 4, marginBottom: 28, gap: 4,
//         }}>
//           {[
//             ["active",  "🔴 Active",  activeOrders.length],
//             ["history", "📦 History", historyOrders.length],
//           ].map(([tab, label, count]) => (
//             <motion.button key={tab} whileTap={{ scale: 0.97 }}
//               onClick={() => setActiveTab(tab)}
//               style={{
//                 flex: 1, padding: "11px 16px", borderRadius: 10, border: "none",
//                 background: activeTab === tab ? "var(--accent)" : "transparent",
//                 color: activeTab === tab ? "#fff" : "var(--text-secondary)",
//                 fontFamily: "var(--font-body)", fontWeight: 700, fontSize: 14,
//                 cursor: "pointer", transition: "all 0.2s",
//                 display: "flex", alignItems: "center", justifyContent: "center", gap: 8,
//               }}>
//               {label}
//               <span style={{
//                 background: activeTab === tab ? "rgba(255,255,255,0.25)" : "var(--bg-secondary)",
//                 borderRadius: 99, padding: "1px 8px", fontSize: 12,
//               }}>
//                 {count}
//               </span>
//             </motion.button>
//           ))}
//         </div>

//         {/* Content */}
//         {loading ? (
//           <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
//             {[...Array(3)].map((_, i) => (
//               <div key={i} style={{
//                 height: 200, borderRadius: 20,
//                 background: "var(--bg-card)",
//                 animation: "pulse 1.5s infinite",
//                 animationDelay: `${i * 0.1}s`,
//               }} />
//             ))}
//           </div>
//         ) : displayed.length === 0 ? (
//           <EmptyState tab={activeTab} />
//         ) : (
//           <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
//             <AnimatePresence>
//               {displayed.map((order, i) => (
//                 <OrderCard
//                   key={order._id}
//                   order={order}
//                   index={i}
//                   onUpdate={handleOrderUpdate}
//                 />
//               ))}
//             </AnimatePresence>
//           </div>
//         )}
//       </div>

//       <style>{`@keyframes pulse { 0%,100%{opacity:1} 50%{opacity:0.5} }`}</style>
//     </div>
//   );
// }

// // ══════════════════════════════════════════════════════════════════════════
// // ORDER CARD
// // ══════════════════════════════════════════════════════════════════════════
// function OrderCard({ order, index, onUpdate }) {
//   const [expanded,   setExpanded]   = useState(order.status === "out_for_delivery" || order.status === "preparing");
//   const [cancelling, setCancelling] = useState(false);
//   const [status,     setStatus]     = useState(order.status);

//   const isActive    = !["delivered", "cancelled"].includes(status);
//   const stepIndex   = STATUS_STEPS.findIndex((s) => s.key === status);
//   const isCancelled = status === "cancelled";

//   // ── Real-time socket updates ─────────────────────────────────────────────
//   const handleSocketUpdate = useCallback((data) => {
//     if (data.status) {
//       setStatus(data.status);
//       onUpdate({ ...order, status: data.status });
//       if (data.status === "delivered") {
//         toast.success("🎉 Order delivered!");
//       } else if (data.status === "out_for_delivery") {
//         toast("🛵 Your order is on the way!");
//       }
//     }
//   }, [order, onUpdate]);

//   useOrderTracking(order._id, handleSocketUpdate);

//   // ── ETA countdown ────────────────────────────────────────────────────────
//   const [eta, setEta] = useState(order.estimatedDelivery ? etaMinutes(order.estimatedDelivery) : null);
//   useEffect(() => {
//     if (!order.estimatedDelivery) return;
//     const id = setInterval(() => setEta(etaMinutes(order.estimatedDelivery)), 30000);
//     return () => clearInterval(id);
//   }, [order.estimatedDelivery]);

//   const handleCancel = async () => {
//     if (!window.confirm("Cancel this order?")) return;
//     setCancelling(true);
//     try {
//       await api.put(`/orders/${order._id}/cancel`, { reason: "Customer request" });
//       setStatus("cancelled");
//       onUpdate({ ...order, status: "cancelled" });
//       toast.success("Order cancelled.");
//     } catch {
//       toast.error("Cannot cancel at this stage.");
//     } finally {
//       setCancelling(false);
//     }
//   };

//   return (
//     <motion.div
//       layout
//       initial={{ opacity: 0, y: 20 }}
//       animate={{ opacity: 1, y: 0 }}
//       exit={{ opacity: 0, height: 0 }}
//       transition={{ delay: index * 0.07, duration: 0.4 }}
//       style={{
//         background: "var(--bg-card)", borderRadius: 20, overflow: "hidden",
//         border: `1px solid ${isActive ? "var(--border-hover)" : "var(--border)"}`,
//       }}>

//       {/* ── Card Header ── */}
//       <div onClick={() => setExpanded(!expanded)}
//         style={{
//           padding: "20px 22px", cursor: "pointer",
//           display: "flex", justifyContent: "space-between", alignItems: "flex-start",
//           gap: 12,
//         }}>
//         <div style={{ display: "flex", gap: 14, alignItems: "flex-start", flex: 1, minWidth: 0 }}>
//           {/* Restaurant icon */}
//           <div style={{
//             width: 52, height: 52, borderRadius: 14, flexShrink: 0,
//             background: "var(--bg-secondary)",
//             display: "flex", alignItems: "center", justifyContent: "center", fontSize: 24,
//           }}>
//             {order.restaurant?.image
//               ? <img src={order.restaurant.image} alt="" style={{ width: "100%", height: "100%", objectFit: "cover", borderRadius: 14 }} />
//               : "🍽️"}
//           </div>

//           <div style={{ minWidth: 0 }}>
//             <div style={{ fontWeight: 800, fontSize: 16, marginBottom: 3 }}>
//               {order.restaurant?.name}
//             </div>
//             <div style={{ fontSize: 12, color: "var(--text-muted)", marginBottom: 5 }}>
//               {order.orderId} · {timeAgo(order.createdAt)}
//             </div>
//             <div style={{ fontSize: 13, color: "var(--text-secondary)", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
//               {order.items?.slice(0, 2).map((i) => `${i.name} ×${i.quantity}`).join(", ")}
//               {order.items?.length > 2 && ` +${order.items.length - 2} more`}
//             </div>
//           </div>
//         </div>

//         <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 6, flexShrink: 0 }}>
//           <StatusBadge status={status} />
//           {isActive && eta !== null && (
//             <div style={{ display: "flex", alignItems: "center", gap: 4, fontSize: 12, color: "var(--accent)", fontWeight: 700 }}>
//               <FiClock size={11} /> {eta} min
//             </div>
//           )}
//           <div style={{ color: "var(--text-muted)", marginTop: 2 }}>
//             {expanded ? <FiChevronUp size={16} /> : <FiChevronDown size={16} />}
//           </div>
//         </div>
//       </div>

//       {/* ── Expanded Content ── */}
//       <AnimatePresence>
//         {expanded && (
//           <motion.div
//             initial={{ height: 0, opacity: 0 }}
//             animate={{ height: "auto", opacity: 1 }}
//             exit={{ height: 0, opacity: 0 }}
//             transition={{ duration: 0.3 }}>
//             <div style={{ borderTop: "1px solid var(--border)", padding: "22px 22px 20px" }}>

//               {/* ── ORDER TRACKER ── */}
//               {!isCancelled && (
//                 <OrderTrackerInline
//                   orderId={order._id}
//                   currentStatus={status}
//                   estimatedDelivery={order.estimatedDelivery}
//                 />
//               )}

//               {/* Cancelled reason */}
//               {isCancelled && order.cancellationReason && (
//                 <div style={{
//                   background: "rgba(239,68,68,0.08)", border: "1px solid rgba(239,68,68,0.2)",
//                   borderRadius: 12, padding: "12px 16px", marginBottom: 20,
//                   fontSize: 13, color: "#ef4444",
//                 }}>
//                   ❌ Cancelled: {order.cancellationReason}
//                 </div>
//               )}

//               {/* Delivery address */}
//               {order.deliveryAddress && (
//                 <div style={{
//                   display: "flex", alignItems: "center", gap: 8,
//                   marginBottom: 20, padding: "12px 14px",
//                   background: "var(--bg-secondary)", borderRadius: 10,
//                   fontSize: 13, color: "var(--text-secondary)",
//                 }}>
//                   <FiMapPin size={14} color="var(--accent)" />
//                   {order.deliveryAddress.street}, {order.deliveryAddress.city}
//                 </div>
//               )}

//               {/* Order Items */}
//               <div style={{ marginBottom: 18 }}>
//                 <div style={{ fontSize: 11, fontWeight: 700, color: "var(--text-muted)", marginBottom: 10, textTransform: "uppercase", letterSpacing: 1 }}>
//                   Items
//                 </div>
//                 {order.items?.map((item, i) => (
//                   <div key={i} style={{
//                     display: "flex", justifyContent: "space-between",
//                     padding: "8px 0", borderBottom: "1px solid var(--border)", fontSize: 14,
//                   }}>
//                     <span style={{ color: "var(--text-secondary)" }}>
//                       {item.name}
//                       <span style={{ color: "var(--text-muted)", marginLeft: 6 }}>×{item.quantity}</span>
//                     </span>
//                     <span style={{ fontWeight: 600 }}>₹{item.price * item.quantity}</span>
//                   </div>
//                 ))}
//               </div>

//               {/* Pricing */}
//               <div style={{ background: "var(--bg-secondary)", borderRadius: 12, padding: "14px 16px", marginBottom: 20 }}>
//                 {[
//                   ["Subtotal",  `₹${order.pricing?.subtotal}`],
//                   ["Delivery",  `₹${order.pricing?.deliveryFee}`],
//                   ["Tax",       `₹${order.pricing?.tax}`],
//                   ...(order.pricing?.discount > 0 ? [["Discount", `-₹${order.pricing.discount}`, true]] : []),
//                 ].map(([label, val, green]) => (
//                   <div key={label} style={{ display: "flex", justifyContent: "space-between", fontSize: 13, marginBottom: 6, color: "var(--text-secondary)" }}>
//                     <span>{label}</span>
//                     <span style={{ color: green ? "var(--success)" : "var(--text-primary)", fontWeight: 500 }}>{val}</span>
//                   </div>
//                 ))}
//                 <div style={{ display: "flex", justifyContent: "space-between", marginTop: 10, paddingTop: 10, borderTop: "1px solid var(--border)" }}>
//                   <span style={{ fontWeight: 800 }}>Total</span>
//                   <span style={{ fontWeight: 800, fontSize: 18, color: "var(--accent)" }}>₹{order.pricing?.total}</span>
//                 </div>
//               </div>

//               {/* Action Buttons */}
//               <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
//                 {status === "delivered" && (
//                   <>
//                     <ActionBtn icon={<FiStar size={14} />} label="Rate Order" primary
//                       onClick={() => toast.success("Rating feature coming soon!")} />
//                     <ActionBtn icon={<FiRepeat size={14} />} label="Reorder"
//                       onClick={() => toast.success("Reorder coming soon!")} />
//                   </>
//                 )}
//                 {["placed", "confirmed"].includes(status) && (
//                   <ActionBtn icon={<FiX size={14} />}
//                     label={cancelling ? "Cancelling..." : "Cancel Order"}
//                     onClick={handleCancel} danger disabled={cancelling} />
//                 )}
//                 <ActionBtn icon={<FiFileText size={14} />} label="Invoice"
//                   onClick={() => window.open(`http://localhost:5000/api/orders/${order._id}/invoice`, "_blank")} />
//               </div>
//             </div>
//           </motion.div>
//         )}
//       </AnimatePresence>
//     </motion.div>
//   );
// }

// // ══════════════════════════════════════════════════════════════════════════
// // ORDER TRACKER (inline inside card)
// // ══════════════════════════════════════════════════════════════════════════
// function OrderTrackerInline({ orderId, currentStatus, estimatedDelivery }) {
//   const [status,     setStatus]     = useState(currentStatus);
//   const [lastUpdate, setLastUpdate] = useState(null);

//   const handleUpdate = useCallback((data) => {
//     if (data.status) {
//       setStatus(data.status);
//       setLastUpdate(new Date());
//     }
//   }, []);

//   useOrderTracking(orderId, handleUpdate);

//   const stepIndex = STATUS_STEPS.findIndex((s) => s.key === status);

//   return (
//     <div style={{ marginBottom: 24 }}>
//       {/* ETA badge */}
//       {estimatedDelivery && !["delivered", "cancelled"].includes(status) && (
//         <div style={{
//           display: "inline-flex", alignItems: "center", gap: 6,
//           background: "var(--accent-soft)", border: "1px solid var(--border-hover)",
//           borderRadius: 10, padding: "7px 14px", marginBottom: 20,
//         }}>
//           <FiClock size={13} color="var(--accent)" />
//           <span style={{ fontWeight: 800, color: "var(--accent)", fontSize: 14 }}>
//             {etaMinutes(estimatedDelivery)} min estimated
//           </span>
//         </div>
//       )}

//       {/* Steps */}
//       <div style={{ position: "relative" }}>
//         {/* Background line */}
//         <div style={{
//           position: "absolute", top: 20, left: 20, right: 20,
//           height: 2, background: "var(--border)", zIndex: 0,
//         }} />
//         {/* Progress fill */}
//         <motion.div
//           initial={{ width: 0 }}
//           animate={{ width: stepIndex <= 0 ? "0%" : `${(stepIndex / (STATUS_STEPS.length - 1)) * 88 + 4}%` }}
//           transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
//           style={{
//             position: "absolute", top: 20, left: 20,
//             height: 2, background: "var(--accent)", zIndex: 1,
//           }}
//         />

//         <div style={{ display: "flex", justifyContent: "space-between", position: "relative", zIndex: 2 }}>
//           {STATUS_STEPS.map((step, i) => {
//             const done    = i < stepIndex;
//             const current = i === stepIndex;
//             const future  = i > stepIndex;
//             return (
//               <div key={step.key} style={{
//                 display: "flex", flexDirection: "column",
//                 alignItems: "center", gap: 8, flex: 1,
//               }}>
//                 <motion.div
//                   animate={current ? {
//                     scale: [1, 1.2, 1],
//                     boxShadow: [
//                       "0 0 0 0 rgba(249,115,22,0)",
//                       "0 0 0 8px rgba(249,115,22,0.2)",
//                       "0 0 0 0 rgba(249,115,22,0)",
//                     ],
//                   } : {}}
//                   transition={{ duration: 2, repeat: current ? Infinity : 0 }}
//                   style={{
//                     width: 40, height: 40, borderRadius: "50%",
//                     background: done || current ? "var(--accent)" : "var(--bg-secondary)",
//                     border: `2px solid ${future ? "var(--border)" : "var(--accent)"}`,
//                     display: "flex", alignItems: "center", justifyContent: "center",
//                     transition: "all 0.4s",
//                   }}>
//                   {done
//                     ? <FiCheck size={16} color="#fff" />
//                     : <span style={{ fontSize: 18, filter: future ? "grayscale(1) opacity(0.4)" : "none" }}>
//                         {step.icon}
//                       </span>
//                   }
//                 </motion.div>
//                 <span style={{
//                   fontSize: 10, textAlign: "center", maxWidth: 60, lineHeight: 1.3,
//                   color: future ? "var(--text-muted)" : done ? "var(--text-secondary)" : "var(--text-primary)",
//                   fontWeight: current ? 700 : 400,
//                 }}>
//                   {step.label}
//                 </span>
//               </div>
//             );
//           })}
//         </div>
//       </div>

//       {/* Live update badge */}
//       <AnimatePresence>
//         {lastUpdate && (
//           <motion.div
//             initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }}
//             exit={{ opacity: 0 }}
//             style={{
//               marginTop: 16, padding: "7px 12px", borderRadius: 8,
//               background: "rgba(34,197,94,0.08)", border: "1px solid rgba(34,197,94,0.2)",
//               fontSize: 12, color: "var(--success)", fontWeight: 600,
//               display: "inline-flex", alignItems: "center", gap: 6,
//             }}>
//             <span style={{ width: 6, height: 6, borderRadius: "50%", background: "var(--success)", display: "inline-block" }} />
//             Live update · {lastUpdate.toLocaleTimeString()}
//           </motion.div>
//         )}
//       </AnimatePresence>
//     </div>
//   );
// }

// // ── Sub-components ─────────────────────────────────────────────────────────
// function StatusBadge({ status }) {
//   const labels = {
//     placed: "Placed", confirmed: "Confirmed", preparing: "Preparing",
//     out_for_delivery: "On the way", delivered: "Delivered", cancelled: "Cancelled",
//   };
//   return (
//     <span style={{
//       fontSize: 12, fontWeight: 700, padding: "4px 10px", borderRadius: 8,
//       background: `${STATUS_COLOR[status]}18`, color: STATUS_COLOR[status],
//       border: `1px solid ${STATUS_COLOR[status]}30`,
//     }}>
//       {labels[status] || status}
//     </span>
//   );
// }

// function ActionBtn({ icon, label, onClick, primary, danger, disabled }) {
//   return (
//     <motion.button
//       whileHover={!disabled ? { scale: 1.02 } : {}}
//       whileTap={!disabled ? { scale: 0.97 } : {}}
//       onClick={onClick} disabled={disabled}
//       style={{
//         display: "flex", alignItems: "center", gap: 6,
//         padding: "9px 16px", borderRadius: 10,
//         border: `1px solid ${danger ? "rgba(239,68,68,0.3)" : primary ? "var(--border-hover)" : "var(--border)"}`,
//         background: primary ? "var(--accent-soft)" : danger ? "rgba(239,68,68,0.08)" : "var(--bg-secondary)",
//         color: primary ? "var(--accent)" : danger ? "#ef4444" : "var(--text-secondary)",
//         fontFamily: "var(--font-body)", fontSize: 13, fontWeight: 600,
//         cursor: disabled ? "not-allowed" : "pointer", opacity: disabled ? 0.5 : 1,
//       }}>
//       {icon} {label}
//     </motion.button>
//   );
// }

// function EmptyState({ tab }) {
//   return (
//     <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
//       style={{ textAlign: "center", padding: "64px 24px" }}>
//       <div style={{ fontSize: 72, marginBottom: 16 }}>
//         {tab === "active" ? "🍽️" : "📦"}
//       </div>
//       <h3 style={{ fontSize: 22, fontWeight: 700, marginBottom: 8 }}>
//         {tab === "active" ? "No active orders" : "No order history yet"}
//       </h3>
//       <p style={{ color: "var(--text-secondary)", marginBottom: 24 }}>
//         {tab === "active" ? "Place your first order now!" : "Your completed orders will appear here."}
//       </p>
//       <Link to="/restaurants">
//         <motion.button
//           whileHover={{ scale: 1.02, boxShadow: "var(--shadow-accent)" }}
//           whileTap={{ scale: 0.97 }}
//           style={{
//             padding: "13px 28px", borderRadius: 12, background: "var(--accent)",
//             color: "#fff", border: "none", fontFamily: "var(--font-body)",
//             fontWeight: 700, fontSize: 15, cursor: "pointer",
//           }}>
//           Browse Restaurants
//         </motion.button>
//       </Link>
//     </motion.div>
//   );
// }










import { useEffect, useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link, useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import toast from "react-hot-toast";
import {
  FiPackage, FiCheck, FiClock, FiX,
  FiChevronDown, FiChevronUp, FiStar,
  FiRepeat, FiFileText, FiMapPin
} from "react-icons/fi";
import api from "../api/axios";
import { useOrderTracking } from "../hooks/useSocket";

// ── Status config ──────────────────────────────────────────────────────────
const STATUS_STEPS = [
  { key: "placed",           label: "Placed",       icon: "📋" },
  { key: "confirmed",        label: "Confirmed",    icon: "✅" },
  { key: "preparing",        label: "Preparing",    icon: "👨‍🍳" },
  { key: "out_for_delivery", label: "On the way",   icon: "🛵" },
  { key: "delivered",        label: "Delivered",    icon: "🎉" },
];

const STATUS_COLOR = {
  placed:           "#f97316",
  confirmed:        "#3b82f6",
  preparing:        "#8b5cf6",
  out_for_delivery: "#f59e0b",
  delivered:        "#22c55e",
  cancelled:        "#ef4444",
};

// ── Mock orders ────────────────────────────────────────────────────────────
const MOCK_ORDERS = [
  {
    _id: "ord1", orderId: "ORD-1716000001-AB1C2",
    status: "out_for_delivery",
    createdAt: new Date(Date.now() - 25 * 60000).toISOString(),
    estimatedDelivery: new Date(Date.now() + 15 * 60000).toISOString(),
    restaurant: { name: "Burger Barn", image: null },
    items: [
      { name: "Classic Smash Burger", quantity: 2, price: 179 },
      { name: "Loaded Cheese Fries",  quantity: 1, price: 129 },
    ],
    pricing: { subtotal: 487, deliveryFee: 30, tax: 24, discount: 0, total: 541 },
    payment: { method: "online", status: "paid" },
    deliveryAddress: { street: "12 MG Road", city: "Bangalore" },
  },
  {
    _id: "ord2", orderId: "ORD-1715800002-XY9Z3",
    status: "delivered",
    createdAt: new Date(Date.now() - 2 * 3600000).toISOString(),
    deliveredAt: new Date(Date.now() - 1.5 * 3600000).toISOString(),
    restaurant: { name: "Pizza Palace", image: null },
    items: [
      { name: "Margherita Pizza", quantity: 1, price: 299 },
      { name: "Garlic Bread",     quantity: 2, price: 89  },
    ],
    pricing: { subtotal: 477, deliveryFee: 30, tax: 24, discount: 50, total: 481 },
    payment: { method: "online", status: "paid" },
    deliveryAddress: { street: "12 MG Road", city: "Bangalore" },
  },
  {
    _id: "ord3", orderId: "ORD-1715600003-MN7P8",
    status: "cancelled",
    createdAt: new Date(Date.now() - 5 * 3600000).toISOString(),
    restaurant: { name: "Spice Route", image: null },
    items: [{ name: "Chicken Biryani", quantity: 1, price: 249 }],
    pricing: { subtotal: 249, deliveryFee: 30, tax: 12, discount: 0, total: 291 },
    payment: { method: "cod", status: "pending" },
    cancellationReason: "Restaurant was too busy",
    deliveryAddress: { street: "12 MG Road", city: "Bangalore" },
  },
];

// ── Helpers ────────────────────────────────────────────────────────────────
function timeAgo(dateStr) {
  const diff = Date.now() - new Date(dateStr).getTime();
  const mins = Math.floor(diff / 60000);
  const hrs  = Math.floor(mins / 60);
  if (mins < 1)  return "Just now";
  if (mins < 60) return `${mins}m ago`;
  if (hrs < 24)  return `${hrs}h ago`;
  return new Date(dateStr).toLocaleDateString("en-IN", { day: "numeric", month: "short" });
}

function etaMinutes(dateStr) {
  const diff = new Date(dateStr).getTime() - Date.now();
  return diff > 0 ? Math.ceil(diff / 60000) : 0;
}

// ══════════════════════════════════════════════════════════════════════════
// MAIN ORDERS PAGE
// ══════════════════════════════════════════════════════════════════════════
export default function Orders() {
  const { user }    = useSelector((s) => s.auth);
  const navigate    = useNavigate();
  const [orders,    setOrders]    = useState([]);
  const [loading,   setLoading]   = useState(true);
  const [activeTab, setActiveTab] = useState("active");

  useEffect(() => {
    if (!user) { navigate("/login"); return; }
    api.get("/orders/my")
      .then(({ data }) => setOrders(data.orders))
      .catch(() => setOrders(MOCK_ORDERS))
      .finally(() => setLoading(false));
  }, [user, navigate]);

  const handleOrderUpdate = useCallback((updatedOrder) => {
    setOrders((prev) =>
      prev.map((o) => o._id === updatedOrder._id ? { ...o, ...updatedOrder } : o)
    );
  }, []);

  const activeOrders  = orders.filter((o) => !["delivered", "cancelled"].includes(o.status));
  const historyOrders = orders.filter((o) => ["delivered", "cancelled"].includes(o.status));
  const displayed     = activeTab === "active" ? activeOrders : historyOrders;

  return (
    <div style={{ paddingTop: "var(--nav-height)", minHeight: "100vh", background: "var(--bg-primary)" }}>
      <div style={{ maxWidth: 760, margin: "0 auto", padding: "40px 5% 100px" }}>

        {/* Header */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          style={{ marginBottom: 32 }}>
          <h1 style={{ fontSize: 36, fontWeight: 800, letterSpacing: "-1.5px", marginBottom: 4 }}>
            My Orders
          </h1>
          <p style={{ color: "var(--text-secondary)" }}>
            {activeOrders.length} active · {historyOrders.length} past
          </p>
        </motion.div>

        {/* Tabs */}
        <div style={{
          display: "flex", background: "var(--bg-card)",
          borderRadius: 14, border: "1px solid var(--border)",
          padding: 4, marginBottom: 28, gap: 4,
        }}>
          {[
            ["active",  "🔴 Active",  activeOrders.length],
            ["history", "📦 History", historyOrders.length],
          ].map(([tab, label, count]) => (
            <motion.button key={tab} whileTap={{ scale: 0.97 }}
              onClick={() => setActiveTab(tab)}
              style={{
                flex: 1, padding: "11px 16px", borderRadius: 10, border: "none",
                background: activeTab === tab ? "var(--accent)" : "transparent",
                color: activeTab === tab ? "#fff" : "var(--text-secondary)",
                fontFamily: "var(--font-body)", fontWeight: 700, fontSize: 14,
                cursor: "pointer", transition: "all 0.2s",
                display: "flex", alignItems: "center", justifyContent: "center", gap: 8,
              }}>
              {label}
              <span style={{
                background: activeTab === tab ? "rgba(255,255,255,0.25)" : "var(--bg-secondary)",
                borderRadius: 99, padding: "1px 8px", fontSize: 12,
              }}>
                {count}
              </span>
            </motion.button>
          ))}
        </div>

        {/* Content */}
        {loading ? (
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            {[...Array(3)].map((_, i) => (
              <div key={i} style={{
                height: 200, borderRadius: 20,
                background: "var(--bg-card)",
                animation: "pulse 1.5s infinite",
                animationDelay: `${i * 0.1}s`,
              }} />
            ))}
          </div>
        ) : displayed.length === 0 ? (
          <EmptyState tab={activeTab} />
        ) : (
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <AnimatePresence>
              {displayed.map((order, i) => (
                <OrderCard
                  key={order._id}
                  order={order}
                  index={i}
                  onUpdate={handleOrderUpdate}
                />
              ))}
            </AnimatePresence>
          </div>
        )}
      </div>

      <style>{`@keyframes pulse { 0%,100%{opacity:1} 50%{opacity:0.5} }`}</style>
    </div>
  );
}

// ══════════════════════════════════════════════════════════════════════════
// ORDER CARD
// ══════════════════════════════════════════════════════════════════════════
function OrderCard({ order, index, onUpdate }) {
  const [expanded,   setExpanded]   = useState(order.status === "out_for_delivery" || order.status === "preparing");
  const [cancelling, setCancelling] = useState(false);
  const [status,     setStatus]     = useState(order.status);

  const isActive    = !["delivered", "cancelled"].includes(status);
  const stepIndex   = STATUS_STEPS.findIndex((s) => s.key === status);
  const isCancelled = status === "cancelled";

  // ── Real-time socket updates ─────────────────────────────────────────────
  const handleSocketUpdate = useCallback((data) => {
    if (data.status) {
      setStatus(data.status);
      onUpdate({ ...order, status: data.status });
      if (data.status === "delivered") {
        toast.success("🎉 Order delivered!");
      } else if (data.status === "out_for_delivery") {
        toast("🛵 Your order is on the way!");
      }
    }
  }, [order, onUpdate]);

  useOrderTracking(order._id, handleSocketUpdate);

  // ── ETA countdown ────────────────────────────────────────────────────────
  const [eta, setEta] = useState(order.estimatedDelivery ? etaMinutes(order.estimatedDelivery) : null);
  useEffect(() => {
    if (!order.estimatedDelivery) return;
    const id = setInterval(() => setEta(etaMinutes(order.estimatedDelivery)), 30000);
    return () => clearInterval(id);
  }, [order.estimatedDelivery]);

  const handleCancel = async () => {
    if (!window.confirm("Cancel this order?")) return;
    setCancelling(true);
    try {
      await api.put(`/orders/${order._id}/cancel`, { reason: "Customer request" });
      setStatus("cancelled");
      onUpdate({ ...order, status: "cancelled" });
      toast.success("Order cancelled.");
    } catch {
      toast.error("Cannot cancel at this stage.");
    } finally {
      setCancelling(false);
    }
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, height: 0 }}
      transition={{ delay: index * 0.07, duration: 0.4 }}
      style={{
        background: "var(--bg-card)", borderRadius: 20, overflow: "hidden",
        border: `1px solid ${isActive ? "var(--border-hover)" : "var(--border)"}`,
      }}>

      {/* ── Card Header ── */}
      <div onClick={() => setExpanded(!expanded)}
        style={{
          padding: "20px 22px", cursor: "pointer",
          display: "flex", justifyContent: "space-between", alignItems: "flex-start",
          gap: 12,
        }}>
        <div style={{ display: "flex", gap: 14, alignItems: "flex-start", flex: 1, minWidth: 0 }}>
          {/* Restaurant icon */}
          <div style={{
            width: 52, height: 52, borderRadius: 14, flexShrink: 0,
            background: "var(--bg-secondary)",
            display: "flex", alignItems: "center", justifyContent: "center", fontSize: 24,
          }}>
            {order.restaurant?.image
              ? <img src={order.restaurant.image} alt="" style={{ width: "100%", height: "100%", objectFit: "cover", borderRadius: 14 }} />
              : "🍽️"}
          </div>

          <div style={{ minWidth: 0 }}>
            <div style={{ fontWeight: 800, fontSize: 16, marginBottom: 3 }}>
              {order.restaurant?.name}
            </div>
            <div style={{ fontSize: 12, color: "var(--text-muted)", marginBottom: 5 }}>
              {order.orderId} · {timeAgo(order.createdAt)}
            </div>
            <div style={{ fontSize: 13, color: "var(--text-secondary)", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
              {order.items?.slice(0, 2).map((i) => `${i.name} ×${i.quantity}`).join(", ")}
              {order.items?.length > 2 && ` +${order.items.length - 2} more`}
            </div>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 6, flexShrink: 0 }}>
          <StatusBadge status={status} />
          {isActive && eta !== null && (
            <div style={{ display: "flex", alignItems: "center", gap: 4, fontSize: 12, color: "var(--accent)", fontWeight: 700 }}>
              <FiClock size={11} /> {eta} min
            </div>
          )}
          <div style={{ color: "var(--text-muted)", marginTop: 2 }}>
            {expanded ? <FiChevronUp size={16} /> : <FiChevronDown size={16} />}
          </div>
        </div>
      </div>

      {/* ── Expanded Content ── */}
      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}>
            <div style={{ borderTop: "1px solid var(--border)", padding: "22px 22px 20px" }}>

              {/* ── ORDER TRACKER ── */}
              {!isCancelled && (
                <OrderTrackerInline
                  orderId={order._id}
                  currentStatus={status}
                  estimatedDelivery={order.estimatedDelivery}
                />
              )}

              {/* Cancelled reason */}
              {isCancelled && order.cancellationReason && (
                <div style={{
                  background: "rgba(239,68,68,0.08)", border: "1px solid rgba(239,68,68,0.2)",
                  borderRadius: 12, padding: "12px 16px", marginBottom: 20,
                  fontSize: 13, color: "#ef4444",
                }}>
                  ❌ Cancelled: {order.cancellationReason}
                </div>
              )}

              {/* Delivery address */}
              {order.deliveryAddress && (
                <div style={{
                  display: "flex", alignItems: "center", gap: 8,
                  marginBottom: 20, padding: "12px 14px",
                  background: "var(--bg-secondary)", borderRadius: 10,
                  fontSize: 13, color: "var(--text-secondary)",
                }}>
                  <FiMapPin size={14} color="var(--accent)" />
                  {order.deliveryAddress.street}, {order.deliveryAddress.city}
                </div>
              )}

              {/* Order Items */}
              <div style={{ marginBottom: 18 }}>
                <div style={{ fontSize: 11, fontWeight: 700, color: "var(--text-muted)", marginBottom: 10, textTransform: "uppercase", letterSpacing: 1 }}>
                  Items
                </div>
                {order.items?.map((item, i) => (
                  <div key={i} style={{
                    display: "flex", justifyContent: "space-between",
                    padding: "8px 0", borderBottom: "1px solid var(--border)", fontSize: 14,
                  }}>
                    <span style={{ color: "var(--text-secondary)" }}>
                      {item.name}
                      <span style={{ color: "var(--text-muted)", marginLeft: 6 }}>×{item.quantity}</span>
                    </span>
                    <span style={{ fontWeight: 600 }}>₹{item.price * item.quantity}</span>
                  </div>
                ))}
              </div>

              {/* Pricing */}
              <div style={{ background: "var(--bg-secondary)", borderRadius: 12, padding: "14px 16px", marginBottom: 20 }}>
                {[
                  ["Subtotal",  `₹${order.pricing?.subtotal}`],
                  ["Delivery",  `₹${order.pricing?.deliveryFee}`],
                  ["Tax",       `₹${order.pricing?.tax}`],
                  ...(order.pricing?.discount > 0 ? [["Discount", `-₹${order.pricing.discount}`, true]] : []),
                ].map(([label, val, green]) => (
                  <div key={label} style={{ display: "flex", justifyContent: "space-between", fontSize: 13, marginBottom: 6, color: "var(--text-secondary)" }}>
                    <span>{label}</span>
                    <span style={{ color: green ? "var(--success)" : "var(--text-primary)", fontWeight: 500 }}>{val}</span>
                  </div>
                ))}
                <div style={{ display: "flex", justifyContent: "space-between", marginTop: 10, paddingTop: 10, borderTop: "1px solid var(--border)" }}>
                  <span style={{ fontWeight: 800 }}>Total</span>
                  <span style={{ fontWeight: 800, fontSize: 18, color: "var(--accent)" }}>₹{order.pricing?.total}</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
                {status === "delivered" && (
                  <>
                    <ActionBtn icon={<FiStar size={14} />} label="Rate Order" primary
                      onClick={() => toast.success("Rating feature coming soon!")} />
                    <ActionBtn icon={<FiRepeat size={14} />} label="Reorder"
                      onClick={() => toast.success("Reorder coming soon!")} />
                  </>
                )}
                {["placed", "confirmed"].includes(status) && (
                  <ActionBtn icon={<FiX size={14} />}
                    label={cancelling ? "Cancelling..." : "Cancel Order"}
                    onClick={handleCancel} danger disabled={cancelling} />
                )}
                <ActionBtn icon={<FiFileText size={14} />} label="Invoice"
                  onClick={async () => {
                    try {
                      const token = localStorage.getItem("accessToken");
                      const res = await fetch(`http://localhost:5000/api/orders/${order._id}/invoice`, {
                        headers: { Authorization: `Bearer ${token}` },
                      });
                      if (!res.ok) { toast.error("Invoice not ready."); return; }
                      const blob = await res.blob();
                      const url  = window.URL.createObjectURL(blob);
                      const a    = document.createElement("a");
                      a.href     = url;
                      a.download = `invoice_${order.orderId}.pdf`;
                      document.body.appendChild(a);
                      a.click();
                      document.body.removeChild(a);
                      window.URL.revokeObjectURL(url);
                      toast.success("Invoice downloaded! 📄");
                    } catch {
                      toast.error("Invoice download failed.");
                    }
                  }} />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

// ══════════════════════════════════════════════════════════════════════════
// ORDER TRACKER (inline inside card)
// ══════════════════════════════════════════════════════════════════════════
function OrderTrackerInline({ orderId, currentStatus, estimatedDelivery }) {
  const [status,     setStatus]     = useState(currentStatus);
  const [lastUpdate, setLastUpdate] = useState(null);

  const handleUpdate = useCallback((data) => {
    if (data.status) {
      setStatus(data.status);
      setLastUpdate(new Date());
    }
  }, []);

  useOrderTracking(orderId, handleUpdate);

  const stepIndex = STATUS_STEPS.findIndex((s) => s.key === status);

  return (
    <div style={{ marginBottom: 24 }}>
      {/* ETA badge */}
      {estimatedDelivery && !["delivered", "cancelled"].includes(status) && (
        <div style={{
          display: "inline-flex", alignItems: "center", gap: 6,
          background: "var(--accent-soft)", border: "1px solid var(--border-hover)",
          borderRadius: 10, padding: "7px 14px", marginBottom: 20,
        }}>
          <FiClock size={13} color="var(--accent)" />
          <span style={{ fontWeight: 800, color: "var(--accent)", fontSize: 14 }}>
            {etaMinutes(estimatedDelivery)} min estimated
          </span>
        </div>
      )}

      {/* Steps */}
      <div style={{ position: "relative" }}>
        {/* Background line */}
        <div style={{
          position: "absolute", top: 20, left: 20, right: 20,
          height: 2, background: "var(--border)", zIndex: 0,
        }} />
        {/* Progress fill */}
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: stepIndex <= 0 ? "0%" : `${(stepIndex / (STATUS_STEPS.length - 1)) * 88 + 4}%` }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          style={{
            position: "absolute", top: 20, left: 20,
            height: 2, background: "var(--accent)", zIndex: 1,
          }}
        />

        <div style={{ display: "flex", justifyContent: "space-between", position: "relative", zIndex: 2 }}>
          {STATUS_STEPS.map((step, i) => {
            const done    = i < stepIndex;
            const current = i === stepIndex;
            const future  = i > stepIndex;
            return (
              <div key={step.key} style={{
                display: "flex", flexDirection: "column",
                alignItems: "center", gap: 8, flex: 1,
              }}>
                <motion.div
                  animate={current ? {
                    scale: [1, 1.2, 1],
                    boxShadow: [
                      "0 0 0 0 rgba(249,115,22,0)",
                      "0 0 0 8px rgba(249,115,22,0.2)",
                      "0 0 0 0 rgba(249,115,22,0)",
                    ],
                  } : {}}
                  transition={{ duration: 2, repeat: current ? Infinity : 0 }}
                  style={{
                    width: 40, height: 40, borderRadius: "50%",
                    background: done || current ? "var(--accent)" : "var(--bg-secondary)",
                    border: `2px solid ${future ? "var(--border)" : "var(--accent)"}`,
                    display: "flex", alignItems: "center", justifyContent: "center",
                    transition: "all 0.4s",
                  }}>
                  {done
                    ? <FiCheck size={16} color="#fff" />
                    : <span style={{ fontSize: 18, filter: future ? "grayscale(1) opacity(0.4)" : "none" }}>
                        {step.icon}
                      </span>
                  }
                </motion.div>
                <span style={{
                  fontSize: 10, textAlign: "center", maxWidth: 60, lineHeight: 1.3,
                  color: future ? "var(--text-muted)" : done ? "var(--text-secondary)" : "var(--text-primary)",
                  fontWeight: current ? 700 : 400,
                }}>
                  {step.label}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Live update badge */}
      <AnimatePresence>
        {lastUpdate && (
          <motion.div
            initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            style={{
              marginTop: 16, padding: "7px 12px", borderRadius: 8,
              background: "rgba(34,197,94,0.08)", border: "1px solid rgba(34,197,94,0.2)",
              fontSize: 12, color: "var(--success)", fontWeight: 600,
              display: "inline-flex", alignItems: "center", gap: 6,
            }}>
            <span style={{ width: 6, height: 6, borderRadius: "50%", background: "var(--success)", display: "inline-block" }} />
            Live update · {lastUpdate.toLocaleTimeString()}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// ── Sub-components ─────────────────────────────────────────────────────────
function StatusBadge({ status }) {
  const labels = {
    placed: "Placed", confirmed: "Confirmed", preparing: "Preparing",
    out_for_delivery: "On the way", delivered: "Delivered", cancelled: "Cancelled",
  };
  return (
    <span style={{
      fontSize: 12, fontWeight: 700, padding: "4px 10px", borderRadius: 8,
      background: `${STATUS_COLOR[status]}18`, color: STATUS_COLOR[status],
      border: `1px solid ${STATUS_COLOR[status]}30`,
    }}>
      {labels[status] || status}
    </span>
  );
}

function ActionBtn({ icon, label, onClick, primary, danger, disabled }) {
  return (
    <motion.button
      whileHover={!disabled ? { scale: 1.02 } : {}}
      whileTap={!disabled ? { scale: 0.97 } : {}}
      onClick={onClick} disabled={disabled}
      style={{
        display: "flex", alignItems: "center", gap: 6,
        padding: "9px 16px", borderRadius: 10,
        border: `1px solid ${danger ? "rgba(239,68,68,0.3)" : primary ? "var(--border-hover)" : "var(--border)"}`,
        background: primary ? "var(--accent-soft)" : danger ? "rgba(239,68,68,0.08)" : "var(--bg-secondary)",
        color: primary ? "var(--accent)" : danger ? "#ef4444" : "var(--text-secondary)",
        fontFamily: "var(--font-body)", fontSize: 13, fontWeight: 600,
        cursor: disabled ? "not-allowed" : "pointer", opacity: disabled ? 0.5 : 1,
      }}>
      {icon} {label}
    </motion.button>
  );
}

function EmptyState({ tab }) {
  return (
    <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
      style={{ textAlign: "center", padding: "64px 24px" }}>
      <div style={{ fontSize: 72, marginBottom: 16 }}>
        {tab === "active" ? "🍽️" : "📦"}
      </div>
      <h3 style={{ fontSize: 22, fontWeight: 700, marginBottom: 8 }}>
        {tab === "active" ? "No active orders" : "No order history yet"}
      </h3>
      <p style={{ color: "var(--text-secondary)", marginBottom: 24 }}>
        {tab === "active" ? "Place your first order now!" : "Your completed orders will appear here."}
      </p>
      <Link to="/restaurants">
        <motion.button
          whileHover={{ scale: 1.02, boxShadow: "var(--shadow-accent)" }}
          whileTap={{ scale: 0.97 }}
          style={{
            padding: "13px 28px", borderRadius: 12, background: "var(--accent)",
            color: "#fff", border: "none", fontFamily: "var(--font-body)",
            fontWeight: 700, fontSize: 15, cursor: "pointer",
          }}>
          Browse Restaurants
        </motion.button>
      </Link>
    </motion.div>
  );
}