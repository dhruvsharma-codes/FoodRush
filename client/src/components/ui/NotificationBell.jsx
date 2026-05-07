// // components/ui/NotificationBell.jsx
// import { useState, useEffect } from "react";
// import { motion, AnimatePresence } from "framer-motion";
// import { FiBell, FiX, FiCheck, FiPackage, FiTag } from "react-icons/fi";
// import { usePushNotification } from "../../hooks/usePushNotification";

// // ── Mock notifications ─────────────────────────────────────────────────────
// const MOCK_NOTIFS = [
//   { id: 1, type: "order",  title: "Order Delivered! 🎉",      body: "Your order from Burger Barn has been delivered.",  time: "2m ago",  read: false },
//   { id: 2, type: "offer",  title: "New Offer 🔥",              body: "20% off at Pizza Palace today only! Use RUSH20.",  time: "1h ago",  read: false },
//   { id: 3, type: "order",  title: "Order Confirmed ✅",         body: "Spice Route confirmed your order.",               time: "3h ago",  read: true  },
//   { id: 4, type: "offer",  title: "Weekend Special 🎊",         body: "Free delivery on orders above ₹300 this weekend.", time: "1d ago",  read: true  },
// ];

// export default function NotificationBell() {
//   const { permission, supported, requestPermission } = usePushNotification();
//   const [open,   setOpen]   = useState(false);
//   const [notifs, setNotifs] = useState(MOCK_NOTIFS);

//   const unread = notifs.filter((n) => !n.read).length;

//   const markAllRead = () => setNotifs((prev) => prev.map((n) => ({ ...n, read: true })));
//   const markRead    = (id) => setNotifs((prev) => prev.map((n) => n.id === id ? { ...n, read: true } : n));
//   const deleteNotif = (id) => setNotifs((prev) => prev.filter((n) => n.id !== id));

//   // Close on outside click
//   useEffect(() => {
//     const handler = (e) => {
//       if (!e.target.closest(".notif-panel")) setOpen(false);
//     };
//     if (open) document.addEventListener("mousedown", handler);
//     return () => document.removeEventListener("mousedown", handler);
//   }, [open]);

//   return (
//     <div style={{ position: "relative" }} className="notif-panel">
//       {/* Bell button */}
//       <motion.button
//         whileHover={{ scale: 1.05 }}
//         whileTap={{ scale: 0.95 }}
//         onClick={() => setOpen(!open)}
//         style={{
//           width: 42, height: 42, borderRadius: 12,
//           background: "var(--bg-card)", border: "1px solid var(--border)",
//           display: "flex", alignItems: "center", justifyContent: "center",
//           color: "var(--text-primary)", cursor: "pointer", position: "relative",
//         }}>
//         <motion.div
//           animate={unread > 0 ? { rotate: [0, -15, 15, -10, 10, 0] } : {}}
//           transition={{ duration: 0.5, repeat: Infinity, repeatDelay: 5 }}>
//           <FiBell size={18} />
//         </motion.div>
//         {unread > 0 && (
//           <motion.span
//             initial={{ scale: 0 }} animate={{ scale: 1 }}
//             style={{
//               position: "absolute", top: -4, right: -4,
//               background: "var(--accent)", color: "#fff",
//               width: 18, height: 18, borderRadius: "50%",
//               fontSize: 10, fontWeight: 800,
//               display: "flex", alignItems: "center", justifyContent: "center",
//             }}>
//             {unread}
//           </motion.span>
//         )}
//       </motion.button>

//       {/* Dropdown panel */}
//       <AnimatePresence>
//         {open && (
//           <motion.div
//             initial={{ opacity: 0, y: -8, scale: 0.95 }}
//             animate={{ opacity: 1, y: 0, scale: 1 }}
//             exit={{ opacity: 0, y: -8, scale: 0.95 }}
//             transition={{ duration: 0.2 }}
//             style={{
//               position: "absolute", top: "calc(100% + 12px)", right: 0,
//               width: 340, background: "var(--bg-card)",
//               border: "1px solid var(--border)", borderRadius: 20,
//               boxShadow: "var(--shadow)", zIndex: 200, overflow: "hidden",
//             }}>

//             {/* Header */}
//             <div style={{
//               padding: "16px 18px",
//               borderBottom: "1px solid var(--border)",
//               display: "flex", justifyContent: "space-between", alignItems: "center",
//             }}>
//               <div>
//                 <span style={{ fontWeight: 800, fontSize: 15 }}>Notifications</span>
//                 {unread > 0 && (
//                   <span style={{
//                     marginLeft: 8, fontSize: 11, fontWeight: 700,
//                     background: "var(--accent-soft)", color: "var(--accent)",
//                     padding: "2px 7px", borderRadius: 99,
//                   }}>
//                     {unread} new
//                   </span>
//                 )}
//               </div>
//               {unread > 0 && (
//                 <button onClick={markAllRead}
//                   style={{
//                     background: "none", border: "none",
//                     color: "var(--accent)", fontSize: 12,
//                     fontWeight: 600, cursor: "pointer",
//                     display: "flex", alignItems: "center", gap: 4,
//                   }}>
//                   <FiCheck size={12} /> Mark all read
//                 </button>
//               )}
//             </div>

//             {/* Enable notifications banner */}
//             {supported && permission !== "granted" && (
//               <motion.div
//                 initial={{ opacity: 0 }} animate={{ opacity: 1 }}
//                 style={{
//                   margin: "12px", borderRadius: 12, padding: "12px 14px",
//                   background: "var(--accent-soft)", border: "1px solid var(--border-hover)",
//                   display: "flex", justifyContent: "space-between", alignItems: "center",
//                 }}>
//                 <div>
//                   <div style={{ fontSize: 13, fontWeight: 700, color: "var(--accent)" }}>
//                     🔔 Enable Notifications
//                   </div>
//                   <div style={{ fontSize: 11, color: "var(--text-secondary)", marginTop: 2 }}>
//                     Get live order updates
//                   </div>
//                 </div>
//                 <motion.button
//                   whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
//                   onClick={requestPermission}
//                   style={{
//                     padding: "6px 12px", borderRadius: 8,
//                     background: "var(--accent)", border: "none",
//                     color: "#fff", fontSize: 12, fontWeight: 700,
//                     cursor: "pointer", fontFamily: "var(--font-body)",
//                   }}>
//                   Enable
//                 </motion.button>
//               </motion.div>
//             )}

//             {/* Notification list */}
//             <div style={{ maxHeight: 320, overflowY: "auto" }}>
//               {notifs.length === 0 ? (
//                 <div style={{ textAlign: "center", padding: "32px 16px", color: "var(--text-muted)" }}>
//                   <div style={{ fontSize: 36, marginBottom: 8 }}>🔕</div>
//                   <div style={{ fontSize: 13 }}>No notifications yet</div>
//                 </div>
//               ) : (
//                 notifs.map((n) => (
//                   <motion.div key={n.id}
//                     layout
//                     initial={{ opacity: 0, x: -10 }}
//                     animate={{ opacity: 1, x: 0 }}
//                     exit={{ opacity: 0, height: 0 }}
//                     onClick={() => markRead(n.id)}
//                     style={{
//                       padding: "14px 18px", cursor: "pointer",
//                       borderBottom: "1px solid var(--border)",
//                       background: n.read ? "transparent" : "var(--accent-soft)",
//                       display: "flex", gap: 12, alignItems: "flex-start",
//                       transition: "background 0.2s",
//                     }}
//                     whileHover={{ background: "var(--bg-secondary)" }}>

//                     {/* Icon */}
//                     <div style={{
//                       width: 36, height: 36, borderRadius: 10, flexShrink: 0,
//                       background: n.type === "order" ? "rgba(249,115,22,0.12)" : "rgba(59,130,246,0.12)",
//                       display: "flex", alignItems: "center", justifyContent: "center",
//                     }}>
//                       {n.type === "order"
//                         ? <FiPackage size={16} color="var(--accent)" />
//                         : <FiTag size={16} color="#3b82f6" />
//                       }
//                     </div>

//                     {/* Content */}
//                     <div style={{ flex: 1, minWidth: 0 }}>
//                       <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 3 }}>
//                         <span style={{ fontWeight: n.read ? 500 : 700, fontSize: 13 }}>
//                           {n.title}
//                         </span>
//                         {!n.read && (
//                           <div style={{ width: 7, height: 7, borderRadius: "50%", background: "var(--accent)", flexShrink: 0, marginTop: 3 }} />
//                         )}
//                       </div>
//                       <div style={{ fontSize: 12, color: "var(--text-secondary)", lineHeight: 1.4, marginBottom: 4 }}>
//                         {n.body}
//                       </div>
//                       <div style={{ fontSize: 11, color: "var(--text-muted)" }}>{n.time}</div>
//                     </div>

//                     {/* Delete */}
//                     <motion.button
//                       whileHover={{ scale: 1.1 }}
//                       whileTap={{ scale: 0.9 }}
//                       onClick={(e) => { e.stopPropagation(); deleteNotif(n.id); }}
//                       style={{
//                         background: "none", border: "none",
//                         color: "var(--text-muted)", cursor: "pointer",
//                         padding: 2, flexShrink: 0,
//                       }}>
//                       <FiX size={13} />
//                     </motion.button>
//                   </motion.div>
//                 ))
//               )}
//             </div>

//             {/* Footer */}
//             {notifs.length > 0 && (
//               <div style={{ padding: "12px", borderTop: "1px solid var(--border)", textAlign: "center" }}>
//                 <button
//                   onClick={() => setNotifs([])}
//                   style={{
//                     background: "none", border: "none",
//                     color: "var(--text-muted)", fontSize: 12,
//                     cursor: "pointer", fontFamily: "var(--font-body)",
//                   }}>
//                   Clear all notifications
//                 </button>
//               </div>
//             )}
//           </motion.div>
//         )}
//       </AnimatePresence>
//     </div>
//   );
// }
















// components/ui/NotificationBell.jsx
import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiBell, FiX, FiCheck, FiPackage, FiTag } from "react-icons/fi";
import { useSelector } from "react-redux";
import { usePushNotification } from "../../hooks/usePushNotification";

// ── Per-user storage helpers ───────────────────────────────────────────────
const getKey     = (uid) => `foodrush_notifs_${uid}`;
const loadNotifs = (uid) => {
  try   { return JSON.parse(localStorage.getItem(getKey(uid))) || defaultNotifs(); }
  catch { return defaultNotifs(); }
};
const saveNotifs = (uid, list) => {
  try { localStorage.setItem(getKey(uid), JSON.stringify(list.slice(0, 20))); } catch {}
};
const defaultNotifs = () => [{
  id:   1,
  type: "offer",
  title: "Welcome to FoodRush! 🎉",
  body:  "Use code NEWUSER for ₹80 off your first order.",
  time:  "Just now",
  read:  false,
}];

// ── Public helper: add notification for a specific user ───────────────────
// Import and call this from Checkout / Orders when status changes
export const pushNotifForUser = (userId, notif) => {
  const list    = loadNotifs(userId);
  const updated = [{ id: Date.now(), read: false, time: "Just now", ...notif }, ...list];
  saveNotifs(userId, updated);
  window.dispatchEvent(new CustomEvent("fr_notif", { detail: { userId } }));
};

// ══════════════════════════════════════════════════════════════════════════
export default function NotificationBell() {
  const { user }  = useSelector((s) => s.auth);
  const { permission, supported, requestPermission } = usePushNotification();
  const [open,   setOpen]   = useState(false);
  const [notifs, setNotifs] = useState([]);
  const ref = useRef(null);

  // Load on login
  useEffect(() => {
    if (user?._id) setNotifs(loadNotifs(user._id));
    else           setNotifs([]);
  }, [user?._id]);

  // Listen for new pushes
  useEffect(() => {
    if (!user?._id) return;
    const handler = (e) => {
      if (e.detail?.userId === user._id) setNotifs(loadNotifs(user._id));
    };
    window.addEventListener("fr_notif", handler);
    return () => window.removeEventListener("fr_notif", handler);
  }, [user?._id]);

  // Close on outside click
  useEffect(() => {
    const h = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false); };
    if (open) document.addEventListener("mousedown", h);
    return ()  => document.removeEventListener("mousedown", h);
  }, [open]);

  const update = (list) => { setNotifs(list); if (user?._id) saveNotifs(user._id, list); };
  const markAllRead = () => update(notifs.map((n) => ({ ...n, read: true })));
  const markRead    = (id) => update(notifs.map((n) => n.id === id ? { ...n, read: true } : n));
  const remove      = (id) => update(notifs.filter((n) => n.id !== id));
  const clearAll    = () => update([]);

  const unread = notifs.filter((n) => !n.read).length;

  return (
    <div ref={ref} style={{ position: "relative" }}>
      {/* Bell */}
      <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
        onClick={() => setOpen(!open)}
        style={{
          width: 42, height: 42, borderRadius: 12,
          background: "var(--bg-card)", border: "1px solid var(--border)",
          display: "flex", alignItems: "center", justifyContent: "center",
          color: "var(--text-primary)", cursor: "pointer", position: "relative",
        }}>
        <motion.div
          animate={unread > 0 ? { rotate: [0, -15, 15, -10, 10, 0] } : {}}
          transition={{ duration: 0.5, repeat: Infinity, repeatDelay: 6 }}>
          <FiBell size={18} />
        </motion.div>
        {unread > 0 && (
          <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }}
            style={{
              position: "absolute", top: -4, right: -4,
              background: "var(--accent)", color: "#fff",
              width: 18, height: 18, borderRadius: "50%",
              fontSize: 10, fontWeight: 800,
              display: "flex", alignItems: "center", justifyContent: "center",
            }}>
            {unread > 9 ? "9+" : unread}
          </motion.span>
        )}
      </motion.button>

      {/* Dropdown */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.95 }}
            animate={{ opacity: 1, y: 0,  scale: 1 }}
            exit={{   opacity: 0, y: -8,  scale: 0.95 }}
            transition={{ duration: 0.18 }}
            style={{
              position: "absolute", top: "calc(100% + 12px)", right: 0,
              width: 340, background: "var(--bg-card)",
              border: "1px solid var(--border)", borderRadius: 20,
              boxShadow: "var(--shadow)", zIndex: 200, overflow: "hidden",
            }}>

            {/* Header */}
            <div style={{
              padding: "14px 18px", borderBottom: "1px solid var(--border)",
              display: "flex", justifyContent: "space-between", alignItems: "center",
            }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <span style={{ fontWeight: 800, fontSize: 15 }}>Notifications</span>
                {unread > 0 && (
                  <span style={{ fontSize: 11, fontWeight: 700, padding: "2px 7px", borderRadius: 99, background: "var(--accent-soft)", color: "var(--accent)" }}>
                    {unread} new
                  </span>
                )}
              </div>
              {unread > 0 && (
                <button onClick={markAllRead}
                  style={{ background: "none", border: "none", color: "var(--accent)", fontSize: 12, fontWeight: 600, cursor: "pointer", display: "flex", alignItems: "center", gap: 4 }}>
                  <FiCheck size={12} /> Mark all read
                </button>
              )}
            </div>

            {/* Push enable banner */}
            {supported && permission !== "granted" && (
              <div style={{ margin: "10px 10px 0", borderRadius: 12, padding: "11px 14px", background: "var(--accent-soft)", border: "1px solid var(--border-hover)", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div>
                  <div style={{ fontSize: 12, fontWeight: 700, color: "var(--accent)" }}>🔔 Enable Push Notifications</div>
                  <div style={{ fontSize: 11, color: "var(--text-secondary)", marginTop: 2 }}>Get live order updates</div>
                </div>
                <button onClick={requestPermission}
                  style={{ padding: "6px 12px", borderRadius: 8, background: "var(--accent)", border: "none", color: "#fff", fontSize: 12, fontWeight: 700, cursor: "pointer", fontFamily: "var(--font-body)" }}>
                  Enable
                </button>
              </div>
            )}

            {/* List */}
            <div style={{ maxHeight: 320, overflowY: "auto" }}>
              {notifs.length === 0 ? (
                <div style={{ textAlign: "center", padding: "32px 16px", color: "var(--text-muted)" }}>
                  <div style={{ fontSize: 36, marginBottom: 8 }}>🔕</div>
                  <div style={{ fontSize: 13 }}>No notifications yet</div>
                </div>
              ) : (
                <AnimatePresence>
                  {notifs.map((n) => (
                    <motion.div key={n.id} layout
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, height: 0, overflow: "hidden" }}
                      onClick={() => markRead(n.id)}
                      whileHover={{ background: "var(--bg-secondary)" }}
                      style={{
                        padding: "13px 18px", cursor: "pointer",
                        borderBottom: "1px solid var(--border)",
                        background: n.read ? "transparent" : "var(--accent-soft)",
                        display: "flex", gap: 12, alignItems: "flex-start", transition: "background 0.2s",
                      }}>
                      <div style={{
                        width: 34, height: 34, borderRadius: 10, flexShrink: 0,
                        background: n.type === "order" ? "rgba(249,115,22,0.12)" : n.type === "offer" ? "rgba(59,130,246,0.12)" : "rgba(34,197,94,0.12)",
                        display: "flex", alignItems: "center", justifyContent: "center",
                      }}>
                        {n.type === "order" ? <FiPackage size={15} color="var(--accent)" />
                          : n.type === "offer" ? <FiTag size={15} color="#3b82f6" />
                          : <span style={{ fontSize: 14 }}>🎉</span>}
                      </div>
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 3 }}>
                          <span style={{ fontWeight: n.read ? 500 : 700, fontSize: 13 }}>{n.title}</span>
                          {!n.read && <div style={{ width: 7, height: 7, borderRadius: "50%", background: "var(--accent)", flexShrink: 0, marginTop: 4 }} />}
                        </div>
                        <div style={{ fontSize: 12, color: "var(--text-secondary)", lineHeight: 1.4, marginBottom: 3 }}>{n.body}</div>
                        <div style={{ fontSize: 11, color: "var(--text-muted)" }}>{n.time}</div>
                      </div>
                      <motion.button whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}
                        onClick={(e) => { e.stopPropagation(); remove(n.id); }}
                        style={{ background: "none", border: "none", color: "var(--text-muted)", cursor: "pointer", padding: 2, flexShrink: 0 }}>
                        <FiX size={13} />
                      </motion.button>
                    </motion.div>
                  ))}
                </AnimatePresence>
              )}
            </div>

            {notifs.length > 0 && (
              <div style={{ padding: "10px", borderTop: "1px solid var(--border)", textAlign: "center" }}>
                <button onClick={clearAll} style={{ background: "none", border: "none", color: "var(--text-muted)", fontSize: 12, cursor: "pointer", fontFamily: "var(--font-body)" }}>
                  Clear all
                </button>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}