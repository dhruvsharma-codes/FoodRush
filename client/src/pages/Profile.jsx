// import { useState } from "react";
// import { useSelector, useDispatch } from "react-redux";
// import { motion } from "framer-motion";
// import { useNavigate } from "react-router-dom";
// import toast from "react-hot-toast";
// import { FiUser, FiMail, FiPhone, FiMapPin, FiEdit2, FiSave, FiLogOut, FiStar, FiPackage } from "react-icons/fi";
// import { setCredentials, logout } from "../store/slices/authSlice";
// import api from "../api/axios";

// export default function Profile() {
//   const { user } = useSelector((s) => s.auth);
//   const dispatch = useDispatch();
//   const navigate = useNavigate();
//   const [editing, setEditing] = useState(false);
//   const [form, setForm] = useState({ name: user?.name || "", phone: user?.phone || "" });
//   const [saving, setSaving] = useState(false);

//   if (!user) { navigate("/login"); return null; }

//   const handleSave = async () => {
//     setSaving(true);
//     try {
//       const { data } = await api.put("/users/profile", form);
//       dispatch(setCredentials({ user: data.user, accessToken: localStorage.getItem("accessToken") }));
//       toast.success("Profile updated!");
//       setEditing(false);
//     } catch {
//       toast.error("Update failed.");
//     } finally {
//       setSaving(false);
//     }
//   };

//   const handleLogout = async () => {
//     try { await api.post("/auth/logout"); } catch {}
//     dispatch(logout());
//     navigate("/");
//   };

//   const stats = [
//     { label: "Total Orders", value: "12", icon: <FiPackage size={18} /> },
//     { label: "Loyalty Points", value: user.loyaltyPoints || "240", icon: <FiStar size={18} /> },
//     { label: "Saved Addresses", value: user.addresses?.length || "1", icon: <FiMapPin size={18} /> },
//   ];

//   return (
//     <div style={{ paddingTop: "var(--nav-height)", minHeight: "100vh", background: "var(--bg-primary)" }}>
//       <div style={{ maxWidth: 640, margin: "0 auto", padding: "40px 5% 80px" }}>

//         {/* Header card */}
//         <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
//           style={{ background: "var(--bg-card)", borderRadius: 24, border: "1px solid var(--border)", padding: "32px 28px", marginBottom: 20 }}>

//           <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 24 }}>
//             {/* Avatar */}
//             <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
//               <div style={{
//                 width: 72, height: 72, borderRadius: 20,
//                 background: "var(--accent-soft)", border: "2px solid var(--border-hover)",
//                 display: "flex", alignItems: "center", justifyContent: "center",
//                 fontSize: 30, fontWeight: 800, color: "var(--accent)",
//               }}>
//                 {user.name?.charAt(0)?.toUpperCase()}
//               </div>
//               <div>
//                 <h2 style={{ fontSize: 22, fontWeight: 800, letterSpacing: "-0.5px" }}>{user.name}</h2>
//                 <p style={{ fontSize: 13, color: "var(--text-muted)", marginTop: 2 }}>{user.email}</p>
//                 <span style={{
//                   display: "inline-block", marginTop: 6, fontSize: 11, fontWeight: 700,
//                   padding: "3px 10px", borderRadius: 6,
//                   background: "var(--accent-soft)", color: "var(--accent)", textTransform: "capitalize",
//                 }}>
//                   {user.role}
//                 </span>
//               </div>
//             </div>

//             <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
//               onClick={() => setEditing(!editing)}
//               style={{
//                 width: 40, height: 40, borderRadius: 12,
//                 background: "var(--bg-secondary)", border: "1px solid var(--border)",
//                 color: "var(--text-secondary)", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer",
//               }}>
//               <FiEdit2 size={16} />
//             </motion.button>
//           </div>

//           {/* Stats */}
//           <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 12 }}>
//             {stats.map((s) => (
//               <div key={s.label} style={{
//                 background: "var(--bg-secondary)", borderRadius: 14,
//                 border: "1px solid var(--border)", padding: "14px 12px", textAlign: "center",
//               }}>
//                 <div style={{ color: "var(--accent)", marginBottom: 6, display: "flex", justifyContent: "center" }}>{s.icon}</div>
//                 <div style={{ fontSize: 22, fontWeight: 900, fontFamily: "var(--font-display)" }}>{s.value}</div>
//                 <div style={{ fontSize: 11, color: "var(--text-muted)", marginTop: 2 }}>{s.label}</div>
//               </div>
//             ))}
//           </div>
//         </motion.div>

//         {/* Edit form */}
//         {editing && (
//           <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
//             style={{ background: "var(--bg-card)", borderRadius: 20, border: "1px solid var(--border-hover)", padding: "24px 24px", marginBottom: 20 }}>
//             <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 18 }}>Edit Profile</h3>
//             {[
//               { key: "name", label: "Full Name", icon: <FiUser size={14} />, type: "text" },
//               { key: "phone", label: "Phone", icon: <FiPhone size={14} />, type: "tel" },
//             ].map((f) => (
//               <div key={f.key} style={{ marginBottom: 14 }}>
//                 <label style={{ fontSize: 12, fontWeight: 600, color: "var(--text-muted)", display: "block", marginBottom: 6 }}>{f.label}</label>
//                 <div style={{ position: "relative" }}>
//                   <span style={{ position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)", color: "var(--text-muted)" }}>{f.icon}</span>
//                   <input type={f.type} value={form[f.key]}
//                     onChange={(e) => setForm({ ...form, [f.key]: e.target.value })}
//                     style={{
//                       width: "100%", padding: "11px 12px 11px 36px",
//                       borderRadius: 10, background: "var(--bg-secondary)",
//                       border: "1px solid var(--border)", color: "var(--text-primary)",
//                       fontSize: 14, fontFamily: "var(--font-body)", outline: "none",
//                     }}
//                     onFocus={(e) => e.target.style.borderColor = "var(--accent)"}
//                     onBlur={(e) => e.target.style.borderColor = "var(--border)"}
//                   />
//                 </div>
//               </div>
//             ))}
//             <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
//               onClick={handleSave} disabled={saving}
//               style={{
//                 width: "100%", padding: "13px", borderRadius: 12,
//                 background: saving ? "var(--text-muted)" : "var(--accent)",
//                 color: "#fff", border: "none", fontFamily: "var(--font-body)",
//                 fontWeight: 700, fontSize: 15, cursor: "pointer",
//                 display: "flex", alignItems: "center", justifyContent: "center", gap: 8,
//               }}>
//               <FiSave size={15} /> {saving ? "Saving..." : "Save Changes"}
//             </motion.button>
//           </motion.div>
//         )}

//         {/* Account info */}
//         <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
//           style={{ background: "var(--bg-card)", borderRadius: 20, border: "1px solid var(--border)", padding: "24px", marginBottom: 16 }}>
//           <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 16 }}>Account Details</h3>
//           {[
//             { icon: <FiMail size={14} />, label: "Email", value: user.email },
//             { icon: <FiUser size={14} />, label: "Account Status", value: user.isVerified ? "✅ Verified" : "⚠️ Unverified" },
//           ].map((row) => (
//             <div key={row.label} style={{ display: "flex", justifyContent: "space-between", padding: "10px 0", borderBottom: "1px solid var(--border)", fontSize: 13 }}>
//               <span style={{ color: "var(--text-muted)", display: "flex", alignItems: "center", gap: 8 }}>{row.icon} {row.label}</span>
//               <span style={{ fontWeight: 600, color: "var(--text-secondary)" }}>{row.value}</span>
//             </div>
//           ))}
//         </motion.div>

//         {/* Logout */}
//         <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }}
//           onClick={handleLogout}
//           style={{
//             width: "100%", padding: "14px", borderRadius: 14,
//             background: "rgba(239,68,68,0.08)", border: "1px solid rgba(239,68,68,0.2)",
//             color: "#ef4444", fontFamily: "var(--font-body)", fontWeight: 700, fontSize: 15,
//             cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: 8,
//           }}>
//           <FiLogOut size={16} /> Sign Out
//         </motion.button>
//       </div>
//     </div>
//   );
// }








import { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import {
  FiUser, FiMail, FiPhone, FiMapPin, FiEdit2,
  FiSave, FiLogOut, FiStar, FiPackage, FiPlus,
  FiTrash2, FiX, FiCheck, FiHome, FiBriefcase,
  FiLock, FiEye, FiEyeOff, FiHeart
} from "react-icons/fi";
import { setCredentials, logout } from "../store/slices/authSlice";
import api from "../api/axios";

// ── Tabs config ────────────────────────────────────────────────────────────
const TABS = [
  { id: "overview",  label: "Overview",  icon: <FiUser size={15} /> },
  { id: "addresses", label: "Addresses", icon: <FiMapPin size={15} /> },
  { id: "security",  label: "Security",  icon: <FiLock size={15} /> },
  { id: "favorites", label: "Favorites", icon: <FiHeart size={15} /> },
];

export default function Profile() {
  const { user }   = useSelector((s) => s.auth);
  const dispatch   = useDispatch();
  const navigate   = useNavigate();
  const [activeTab, setActiveTab] = useState("overview");

  useEffect(() => {
    if (!user) navigate("/login");
  }, [user, navigate]);

  if (!user) return null;

  const handleLogout = async () => {
    try { await api.post("/auth/logout"); } catch {}
    dispatch(logout());
    navigate("/");
    toast.success("Logged out!");
  };

  return (
    <div style={{ paddingTop: "var(--nav-height)", minHeight: "100vh", background: "var(--bg-primary)" }}>
      <div style={{ maxWidth: 860, margin: "0 auto", padding: "40px 5% 80px" }}>

        {/* ── Profile Hero ── */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          style={{
            background: "var(--bg-card)", borderRadius: 24,
            border: "1px solid var(--border)", padding: "28px 28px 0",
            marginBottom: 24, overflow: "hidden",
          }}>
          {/* Top banner */}
          <div style={{
            height: 80, margin: "-28px -28px 0",
            background: "linear-gradient(135deg, var(--accent) 0%, #c2410c 100%)",
            position: "relative", marginBottom: 0,
          }} />

          {/* Avatar + info */}
          <div style={{ display: "flex", alignItems: "flex-end", gap: 20, marginTop: -28, marginBottom: 20 }}>
            <motion.div
              whileHover={{ scale: 1.05 }}
              style={{
                width: 72, height: 72, borderRadius: 20, flexShrink: 0,
                background: "var(--bg-secondary)",
                border: "3px solid var(--bg-card)",
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: 28, fontWeight: 800, color: "var(--accent)",
              }}>
              {user.name?.charAt(0)?.toUpperCase()}
            </motion.div>
            <div style={{ paddingBottom: 4 }}>
              <h2 style={{ fontSize: 22, fontWeight: 800, letterSpacing: "-0.5px" }}>{user.name}</h2>
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginTop: 4 }}>
                <span style={{ fontSize: 13, color: "var(--text-muted)" }}>{user.email}</span>
                <span style={{
                  fontSize: 11, fontWeight: 700, padding: "2px 8px", borderRadius: 6,
                  background: "var(--accent-soft)", color: "var(--accent)", textTransform: "capitalize",
                }}>
                  {user.role}
                </span>
                {user.isVerified
                  ? <span style={{ fontSize: 11, color: "var(--success)", display: "flex", alignItems: "center", gap: 3 }}><FiCheck size={11} /> Verified</span>
                  : <span style={{ fontSize: 11, color: "#f59e0b" }}>⚠ Unverified</span>
                }
              </div>
            </div>
            <motion.button whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
              onClick={handleLogout}
              style={{
                marginLeft: "auto", display: "flex", alignItems: "center", gap: 6,
                padding: "9px 16px", borderRadius: 10,
                background: "rgba(239,68,68,0.08)", border: "1px solid rgba(239,68,68,0.2)",
                color: "#ef4444", fontFamily: "var(--font-body)", fontSize: 13,
                fontWeight: 600, cursor: "pointer",
              }}>
              <FiLogOut size={14} /> Sign Out
            </motion.button>
          </div>

          {/* Stats row */}
          <div style={{
            display: "grid", gridTemplateColumns: "repeat(3, 1fr)",
            borderTop: "1px solid var(--border)",
          }}>
            {[
              { icon: <FiPackage size={16} />, value: "12",                         label: "Orders" },
              { icon: <FiStar size={16} />,    value: user.loyaltyPoints || "240",   label: "Points" },
              { icon: <FiMapPin size={16} />,  value: user.addresses?.length || "0", label: "Addresses" },
            ].map((s, i) => (
              <div key={s.label} style={{
                padding: "16px", textAlign: "center",
                borderRight: i < 2 ? "1px solid var(--border)" : "none",
              }}>
                <div style={{ color: "var(--accent)", display: "flex", justifyContent: "center", marginBottom: 6 }}>{s.icon}</div>
                <div style={{ fontSize: 22, fontWeight: 900, fontFamily: "var(--font-display)" }}>{s.value}</div>
                <div style={{ fontSize: 11, color: "var(--text-muted)", marginTop: 2 }}>{s.label}</div>
              </div>
            ))}
          </div>

          {/* Tab bar */}
          <div style={{
            display: "flex", borderTop: "1px solid var(--border)",
            margin: "0 -28px", padding: "0 28px",
          }}>
            {TABS.map((tab) => (
              <button key={tab.id} onClick={() => setActiveTab(tab.id)}
                style={{
                  display: "flex", alignItems: "center", gap: 7,
                  padding: "14px 18px", border: "none", background: "none",
                  color: activeTab === tab.id ? "var(--accent)" : "var(--text-muted)",
                  fontFamily: "var(--font-body)", fontSize: 13, fontWeight: activeTab === tab.id ? 700 : 400,
                  cursor: "pointer", position: "relative", whiteSpace: "nowrap",
                  borderBottom: `2px solid ${activeTab === tab.id ? "var(--accent)" : "transparent"}`,
                  transition: "all 0.2s",
                }}>
                {tab.icon} {tab.label}
              </button>
            ))}
          </div>
        </motion.div>

        {/* ── Tab Content ── */}
        <AnimatePresence mode="wait">
          {activeTab === "overview"  && <OverviewTab  key="overview"  user={user} dispatch={dispatch} />}
          {activeTab === "addresses" && <AddressesTab key="addresses" user={user} dispatch={dispatch} />}
          {activeTab === "security"  && <SecurityTab  key="security" />}
          {activeTab === "favorites" && <FavoritesTab key="favorites" />}
        </AnimatePresence>
      </div>

      <style>{`
        @media (max-width: 480px) {
          div[style*="grid-template-columns: repeat(3"] { grid-template-columns: repeat(3,1fr) !important; }
        }
      `}</style>
    </div>
  );
}

// ══════════════════════════════════════════════════════════════════════════
// OVERVIEW TAB
// ══════════════════════════════════════════════════════════════════════════
function OverviewTab({ user, dispatch }) {
  const [editing, setEditing] = useState(false);
  const [saving,  setSaving]  = useState(false);
  const [form,    setForm]    = useState({ name: user.name || "", phone: user.phone || "" });

  const handleSave = async () => {
    setSaving(true);
    try {
      const { data } = await api.put("/users/profile", form);
      dispatch(setCredentials({ user: data.user, accessToken: localStorage.getItem("accessToken") }));
      toast.success("Profile updated!");
      setEditing(false);
    } catch {
      toast.error("Update failed.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
      <div style={{
        background: "var(--bg-card)", borderRadius: 20,
        border: "1px solid var(--border)", padding: "24px",
      }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
          <h3 style={{ fontSize: 17, fontWeight: 800 }}>Personal Information</h3>
          <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
            onClick={() => setEditing(!editing)}
            style={{
              display: "flex", alignItems: "center", gap: 6,
              padding: "8px 14px", borderRadius: 10,
              background: editing ? "var(--accent-soft)" : "var(--bg-secondary)",
              border: `1px solid ${editing ? "var(--border-hover)" : "var(--border)"}`,
              color: editing ? "var(--accent)" : "var(--text-secondary)",
              fontFamily: "var(--font-body)", fontSize: 13, fontWeight: 600, cursor: "pointer",
            }}>
            <FiEdit2 size={13} /> {editing ? "Cancel" : "Edit"}
          </motion.button>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
          {[
            { label: "Full Name",  key: "name",  icon: <FiUser size={14} />,  type: "text",  editable: true },
            { label: "Phone",      key: "phone", icon: <FiPhone size={14} />, type: "tel",   editable: true },
            { label: "Email",      value: user.email, icon: <FiMail size={14} />,             editable: false },
            { label: "Member Since", value: new Date(user.createdAt || Date.now()).toLocaleDateString("en-IN", { month: "long", year: "numeric" }), icon: <FiStar size={14} />, editable: false },
          ].map((f) => (
            <div key={f.label}>
              <label style={{ fontSize: 11, fontWeight: 700, color: "var(--text-muted)", display: "block", marginBottom: 6, textTransform: "uppercase", letterSpacing: 0.8 }}>
                {f.label}
              </label>
              {editing && f.editable ? (
                <div style={{ position: "relative" }}>
                  <span style={{ position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)", color: "var(--text-muted)" }}>{f.icon}</span>
                  <input type={f.type} value={form[f.key]}
                    onChange={(e) => setForm({ ...form, [f.key]: e.target.value })}
                    style={{
                      width: "100%", padding: "10px 12px 10px 36px",
                      borderRadius: 10, background: "var(--bg-secondary)",
                      border: "1px solid var(--accent)", color: "var(--text-primary)",
                      fontSize: 14, fontFamily: "var(--font-body)", outline: "none",
                    }}
                  />
                </div>
              ) : (
                <div style={{
                  display: "flex", alignItems: "center", gap: 8,
                  padding: "10px 12px", borderRadius: 10,
                  background: "var(--bg-secondary)", border: "1px solid var(--border)",
                  fontSize: 14, color: "var(--text-primary)",
                }}>
                  <span style={{ color: "var(--text-muted)" }}>{f.icon}</span>
                  {f.value || form[f.key] || <span style={{ color: "var(--text-muted)" }}>Not set</span>}
                </div>
              )}
            </div>
          ))}
        </div>

        <AnimatePresence>
          {editing && (
            <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
              style={{ marginTop: 20 }}>
              <motion.button whileHover={{ scale: 1.02, boxShadow: "var(--shadow-accent)" }}
                whileTap={{ scale: 0.97 }} onClick={handleSave} disabled={saving}
                style={{
                  padding: "12px 28px", borderRadius: 12,
                  background: saving ? "var(--text-muted)" : "var(--accent)",
                  color: "#fff", border: "none", fontFamily: "var(--font-body)",
                  fontWeight: 700, fontSize: 15, cursor: saving ? "not-allowed" : "pointer",
                  display: "flex", alignItems: "center", gap: 8,
                }}>
                <FiSave size={15} /> {saving ? "Saving..." : "Save Changes"}
              </motion.button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}

// ══════════════════════════════════════════════════════════════════════════
// ADDRESSES TAB
// ══════════════════════════════════════════════════════════════════════════
const ADDR_LABELS = [
  { id: "Home",   icon: <FiHome size={14} /> },
  { id: "Work",   icon: <FiBriefcase size={14} /> },
  { id: "Other",  icon: <FiMapPin size={14} /> },
];

const EMPTY_ADDR = { label: "Home", street: "", city: "", state: "", pincode: "" };

function AddressesTab({ user, dispatch }) {
  const [addresses,   setAddresses]   = useState(user.addresses || []);
  const [showForm,    setShowForm]    = useState(false);
  const [editingId,   setEditingId]   = useState(null);
  const [form,        setForm]        = useState(EMPTY_ADDR);
  const [saving,      setSaving]      = useState(false);
  const [deletingId,  setDeletingId]  = useState(null);

  const openAdd = () => {
    setForm(EMPTY_ADDR);
    setEditingId(null);
    setShowForm(true);
  };

  const openEdit = (addr) => {
    setForm({ label: addr.label || "Home", street: addr.street || "", city: addr.city || "", state: addr.state || "", pincode: addr.pincode || "" });
    setEditingId(addr._id);
    setShowForm(true);
  };

  const handleSave = async () => {
    if (!form.street || !form.city) { toast.error("Street and city are required."); return; }
    setSaving(true);
    try {
      let res;
      if (editingId) {
        res = await api.put(`/users/addresses/${editingId}`, form);
      } else {
        res = await api.post("/users/addresses", form);
      }
      setAddresses(res.data.addresses);
      // Update redux user
      const { data } = await api.get("/users/profile");
      dispatch(setCredentials({ user: data.user, accessToken: localStorage.getItem("accessToken") }));
      toast.success(editingId ? "Address updated!" : "Address added!");
      setShowForm(false);
      setEditingId(null);
    } catch {
      toast.error("Failed to save address.");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (addressId) => {
    if (!window.confirm("Delete this address?")) return;
    setDeletingId(addressId);
    try {
      const res = await api.delete(`/users/addresses/${addressId}`);
      setAddresses(res.data.addresses);
      toast.success("Address deleted.");
    } catch {
      toast.error("Failed to delete.");
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
      {/* Header */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
        <h3 style={{ fontSize: 17, fontWeight: 800 }}>
          Saved Addresses <span style={{ color: "var(--text-muted)", fontWeight: 400, fontSize: 14 }}>({addresses.length})</span>
        </h3>
        <motion.button whileHover={{ scale: 1.03, boxShadow: "var(--shadow-accent)" }}
          whileTap={{ scale: 0.97 }} onClick={openAdd}
          style={{
            display: "flex", alignItems: "center", gap: 6,
            padding: "10px 18px", borderRadius: 12,
            background: "var(--accent)", border: "none", color: "#fff",
            fontFamily: "var(--font-body)", fontWeight: 700, fontSize: 13, cursor: "pointer",
          }}>
          <FiPlus size={14} /> Add Address
        </motion.button>
      </div>

      {/* Address list */}
      <div style={{ display: "flex", flexDirection: "column", gap: 12, marginBottom: 16 }}>
        <AnimatePresence>
          {addresses.length === 0 && !showForm && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}
              style={{
                textAlign: "center", padding: "48px 24px",
                background: "var(--bg-card)", borderRadius: 20,
                border: "1px dashed var(--border)",
              }}>
              <div style={{ fontSize: 48, marginBottom: 12 }}>📍</div>
              <h4 style={{ fontSize: 18, fontWeight: 700, marginBottom: 8 }}>No addresses saved</h4>
              <p style={{ color: "var(--text-secondary)", fontSize: 14, marginBottom: 20 }}>
                Add a delivery address for faster checkout
              </p>
              <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }}
                onClick={openAdd}
                style={{
                  padding: "11px 24px", borderRadius: 12,
                  background: "var(--accent)", border: "none", color: "#fff",
                  fontFamily: "var(--font-body)", fontWeight: 700, cursor: "pointer",
                  display: "inline-flex", alignItems: "center", gap: 6,
                }}>
                <FiPlus size={14} /> Add First Address
              </motion.button>
            </motion.div>
          )}

          {addresses.map((addr, i) => (
            <motion.div key={addr._id || i}
              layout
              initial={{ opacity: 0, x: -16 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -16, height: 0 }}
              transition={{ delay: i * 0.06 }}
              style={{
                background: "var(--bg-card)", borderRadius: 16,
                border: "1px solid var(--border)", padding: "18px 20px",
                display: "flex", gap: 14, alignItems: "flex-start",
              }}>
              {/* Icon */}
              <div style={{
                width: 44, height: 44, borderRadius: 12, flexShrink: 0,
                background: "var(--accent-soft)", border: "1px solid var(--border-hover)",
                display: "flex", alignItems: "center", justifyContent: "center",
                color: "var(--accent)", fontSize: 18,
              }}>
                {addr.label === "Home" ? "🏠" : addr.label === "Work" ? "💼" : "📍"}
              </div>

              {/* Info */}
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 4 }}>
                  <span style={{ fontWeight: 700, fontSize: 15 }}>{addr.label || "Home"}</span>
                  {i === 0 && (
                    <span style={{ fontSize: 11, fontWeight: 700, padding: "2px 7px", borderRadius: 6, background: "var(--accent-soft)", color: "var(--accent)" }}>
                      Default
                    </span>
                  )}
                </div>
                <p style={{ fontSize: 13, color: "var(--text-secondary)", lineHeight: 1.5 }}>
                  {addr.street}
                  {addr.city && `, ${addr.city}`}
                  {addr.state && `, ${addr.state}`}
                  {addr.pincode && ` - ${addr.pincode}`}
                </p>
              </div>

              {/* Actions */}
              <div style={{ display: "flex", gap: 8, flexShrink: 0 }}>
                <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
                  onClick={() => openEdit(addr)}
                  style={{
                    width: 34, height: 34, borderRadius: 9,
                    background: "var(--bg-secondary)", border: "1px solid var(--border)",
                    color: "var(--text-secondary)", display: "flex",
                    alignItems: "center", justifyContent: "center", cursor: "pointer",
                  }}>
                  <FiEdit2 size={14} />
                </motion.button>
                <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
                  onClick={() => handleDelete(addr._id)}
                  disabled={deletingId === addr._id}
                  style={{
                    width: 34, height: 34, borderRadius: 9,
                    background: "rgba(239,68,68,0.08)", border: "1px solid rgba(239,68,68,0.2)",
                    color: "#ef4444", display: "flex",
                    alignItems: "center", justifyContent: "center", cursor: "pointer",
                    opacity: deletingId === addr._id ? 0.5 : 1,
                  }}>
                  <FiTrash2 size={14} />
                </motion.button>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Add / Edit Form */}
      <AnimatePresence>
        {showForm && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            style={{
              background: "var(--bg-card)", borderRadius: 20,
              border: "1px solid var(--border-hover)", padding: "24px",
            }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
              <h4 style={{ fontSize: 16, fontWeight: 800 }}>
                {editingId ? "Edit Address" : "Add New Address"}
              </h4>
              <button onClick={() => setShowForm(false)}
                style={{ background: "none", border: "none", color: "var(--text-muted)", cursor: "pointer" }}>
                <FiX size={18} />
              </button>
            </div>

            {/* Label selector */}
            <div style={{ marginBottom: 16 }}>
              <label style={labelStyle}>Label</label>
              <div style={{ display: "flex", gap: 10 }}>
                {ADDR_LABELS.map((l) => (
                  <button key={l.id} onClick={() => setForm({ ...form, label: l.id })}
                    style={{
                      display: "flex", alignItems: "center", gap: 6,
                      padding: "8px 16px", borderRadius: 10,
                      border: `1px solid ${form.label === l.id ? "var(--accent)" : "var(--border)"}`,
                      background: form.label === l.id ? "var(--accent-soft)" : "var(--bg-secondary)",
                      color: form.label === l.id ? "var(--accent)" : "var(--text-secondary)",
                      fontFamily: "var(--font-body)", fontSize: 13, fontWeight: 600, cursor: "pointer",
                    }}>
                    {l.icon} {l.id}
                  </button>
                ))}
              </div>
            </div>

            {/* Address fields */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
              {[
                { key: "street",  label: "Street / Area *", span: 2, placeholder: "e.g. 12 MG Road, Indiranagar" },
                { key: "city",    label: "City *",           placeholder: "e.g. Bangalore" },
                { key: "state",   label: "State",            placeholder: "e.g. Karnataka" },
                { key: "pincode", label: "Pincode",          placeholder: "e.g. 560001" },
              ].map((f) => (
                <div key={f.key} style={{ gridColumn: f.span === 2 ? "1 / -1" : "auto" }}>
                  <label style={labelStyle}>{f.label}</label>
                  <input
                    value={form[f.key]}
                    onChange={(e) => setForm({ ...form, [f.key]: e.target.value })}
                    placeholder={f.placeholder}
                    style={inputStyle}
                    onFocus={(e) => e.target.style.borderColor = "var(--accent)"}
                    onBlur={(e) => e.target.style.borderColor = "var(--border)"}
                  />
                </div>
              ))}
            </div>

            <div style={{ display: "flex", gap: 10, marginTop: 20 }}>
              <button onClick={() => setShowForm(false)}
                style={{
                  flex: 1, padding: "12px", borderRadius: 12,
                  background: "var(--bg-secondary)", border: "1px solid var(--border)",
                  color: "var(--text-secondary)", fontFamily: "var(--font-body)",
                  fontWeight: 600, cursor: "pointer",
                }}>
                Cancel
              </button>
              <motion.button whileHover={{ scale: 1.02, boxShadow: "var(--shadow-accent)" }}
                whileTap={{ scale: 0.97 }} onClick={handleSave} disabled={saving}
                style={{
                  flex: 2, padding: "12px", borderRadius: 12,
                  background: saving ? "var(--text-muted)" : "var(--accent)",
                  border: "none", color: "#fff", fontFamily: "var(--font-body)",
                  fontWeight: 700, fontSize: 15, cursor: saving ? "not-allowed" : "pointer",
                  display: "flex", alignItems: "center", justifyContent: "center", gap: 8,
                }}>
                <FiSave size={15} /> {saving ? "Saving..." : editingId ? "Update Address" : "Save Address"}
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

// ══════════════════════════════════════════════════════════════════════════
// SECURITY TAB
// ══════════════════════════════════════════════════════════════════════════
function SecurityTab() {
  const [form,    setForm]    = useState({ currentPassword: "", newPassword: "", confirmPassword: "" });
  const [saving,  setSaving]  = useState(false);
  const [show,    setShow]    = useState({ current: false, new: false, confirm: false });

  const handleSubmit = async () => {
    if (form.newPassword !== form.confirmPassword) {
      toast.error("New passwords don't match!"); return;
    }
    if (form.newPassword.length < 8) {
      toast.error("Password must be at least 8 characters."); return;
    }
    setSaving(true);
    try {
      await api.put("/users/change-password", {
        currentPassword: form.currentPassword,
        newPassword: form.newPassword,
      });
      toast.success("Password changed successfully! 🔒");
      setForm({ currentPassword: "", newPassword: "", confirmPassword: "" });
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to change password.");
    } finally {
      setSaving(false);
    }
  };

  const fields = [
    { key: "currentPassword", label: "Current Password", showKey: "current" },
    { key: "newPassword",     label: "New Password",     showKey: "new" },
    { key: "confirmPassword", label: "Confirm Password", showKey: "confirm" },
  ];

  return (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
      <div style={{ background: "var(--bg-card)", borderRadius: 20, border: "1px solid var(--border)", padding: "24px" }}>
        <h3 style={{ fontSize: 17, fontWeight: 800, marginBottom: 20 }}>Change Password</h3>
        <div style={{ display: "flex", flexDirection: "column", gap: 14, maxWidth: 400 }}>
          {fields.map((f) => (
            <div key={f.key}>
              <label style={labelStyle}>{f.label}</label>
              <div style={{ position: "relative" }}>
                <FiLock style={{ position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)", color: "var(--text-muted)" }} size={14} />
                <input
                  type={show[f.showKey] ? "text" : "password"}
                  value={form[f.key]}
                  onChange={(e) => setForm({ ...form, [f.key]: e.target.value })}
                  placeholder="••••••••"
                  style={{ ...inputStyle, padding: "11px 40px 11px 36px" }}
                  onFocus={(e) => e.target.style.borderColor = "var(--accent)"}
                  onBlur={(e) => e.target.style.borderColor = "var(--border)"}
                />
                <button type="button"
                  onClick={() => setShow({ ...show, [f.showKey]: !show[f.showKey] })}
                  style={{ position: "absolute", right: 12, top: "50%", transform: "translateY(-50%)", background: "none", border: "none", color: "var(--text-muted)", cursor: "pointer" }}>
                  {show[f.showKey] ? <FiEyeOff size={14} /> : <FiEye size={14} />}
                </button>
              </div>
            </div>
          ))}
        </div>
        <motion.button whileHover={{ scale: 1.02, boxShadow: "var(--shadow-accent)" }}
          whileTap={{ scale: 0.97 }} onClick={handleSubmit} disabled={saving}
          style={{
            marginTop: 20, padding: "12px 28px", borderRadius: 12,
            background: saving ? "var(--text-muted)" : "var(--accent)",
            color: "#fff", border: "none", fontFamily: "var(--font-body)",
            fontWeight: 700, fontSize: 15, cursor: saving ? "not-allowed" : "pointer",
            display: "flex", alignItems: "center", gap: 8,
          }}>
          <FiLock size={15} /> {saving ? "Updating..." : "Update Password"}
        </motion.button>
      </div>
    </motion.div>
  );
}

// ══════════════════════════════════════════════════════════════════════════
// FAVORITES TAB
// ══════════════════════════════════════════════════════════════════════════
function FavoritesTab() {
  const [favorites, setFavorites] = useState([]);
  const [loading,   setLoading]   = useState(true);

  useEffect(() => {
    api.get("/users/favorites")
      .then(({ data }) => setFavorites(data.favorites))
      .catch(() => setFavorites([]))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return (
    <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
      {[...Array(3)].map((_, i) => (
        <div key={i} style={{ height: 80, borderRadius: 16, background: "var(--bg-card)", animation: "pulse 1.5s infinite" }} />
      ))}
      <style>{`@keyframes pulse{0%,100%{opacity:1}50%{opacity:0.5}}`}</style>
    </div>
  );

  if (favorites.length === 0) return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}
      style={{ textAlign: "center", padding: "48px 24px", background: "var(--bg-card)", borderRadius: 20, border: "1px solid var(--border)" }}>
      <div style={{ fontSize: 48, marginBottom: 12 }}>❤️</div>
      <h4 style={{ fontSize: 18, fontWeight: 700, marginBottom: 8 }}>No favorites yet</h4>
      <p style={{ color: "var(--text-secondary)", fontSize: 14 }}>
        Tap the heart icon on any restaurant to save it here
      </p>
    </motion.div>
  );

  return (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
        {favorites.map((r, i) => (
          <motion.div key={r._id}
            initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.07 }}
            style={{ background: "var(--bg-card)", borderRadius: 16, border: "1px solid var(--border)", padding: "16px", display: "flex", gap: 12, alignItems: "center" }}>
            <div style={{ width: 48, height: 48, borderRadius: 12, background: "var(--bg-secondary)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22 }}>🍽️</div>
            <div>
              <div style={{ fontWeight: 700, fontSize: 14 }}>{r.name}</div>
              <div style={{ fontSize: 12, color: "var(--text-muted)" }}>{r.cuisine?.join(", ")}</div>
              <div style={{ fontSize: 12, color: "var(--accent)", fontWeight: 600 }}>⭐ {r.rating}</div>
            </div>
          </motion.div>
        ))}
      </div>
      <style>{`@media(max-width:480px){div[style*="grid-template-columns: 1fr 1fr"]{grid-template-columns:1fr!important}}`}</style>
    </motion.div>
  );
}

// ── Shared styles ──────────────────────────────────────────────────────────
const labelStyle = {
  fontSize: 11, fontWeight: 700, color: "var(--text-muted)",
  display: "block", marginBottom: 6,
  textTransform: "uppercase", letterSpacing: 0.8,
};

const inputStyle = {
  width: "100%", padding: "11px 14px", borderRadius: 10,
  background: "var(--bg-secondary)", border: "1px solid var(--border)",
  color: "var(--text-primary)", fontSize: 14,
  fontFamily: "var(--font-body)", outline: "none",
  transition: "border-color 0.2s",
};