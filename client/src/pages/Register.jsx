import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import toast from "react-hot-toast";
import { FiUser, FiMail, FiLock, FiPhone } from "react-icons/fi";
import api from "../api/axios";

export default function Register() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", password: "" });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await api.post("/auth/register", form);
      toast.success("Account created! Please check your email to verify.");
      navigate("/login");
    } catch (err) {
      toast.error(err.response?.data?.message || "Registration failed.");
    } finally {
      setLoading(false);
    }
  };

  const fields = [
    { key: "name", label: "Full Name", type: "text", icon: <FiUser />, placeholder: "John Doe" },
    { key: "email", label: "Email", type: "email", icon: <FiMail />, placeholder: "you@example.com" },
    { key: "phone", label: "Phone", type: "tel", icon: <FiPhone />, placeholder: "+91 98765 43210" },
    { key: "password", label: "Password", type: "password", icon: <FiLock />, placeholder: "Min 8 characters" },
  ];

  return (
    <div style={{
      minHeight: "100vh", display: "flex", alignItems: "center",
      justifyContent: "center", padding: "20px",
      paddingTop: "calc(var(--nav-height) + 20px)",
    }}>
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        style={{
          width: "100%", maxWidth: 440,
          background: "var(--bg-card)", borderRadius: 24,
          border: "1px solid var(--border)", padding: "40px 36px",
        }}>
        <div style={{ textAlign: "center", marginBottom: 32 }}>
          <div style={{ fontSize: 44, marginBottom: 12 }}>🚀</div>
          <h1 style={{ fontSize: 28, fontWeight: 800, letterSpacing: "-1px", marginBottom: 8 }}>
            Create account
          </h1>
          <p style={{ color: "var(--text-secondary)", fontSize: 15 }}>
            Join FoodRush — it's free!
          </p>
        </div>

        <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          {fields.map((f) => (
            <div key={f.key}>
              <label style={{ fontSize: 13, fontWeight: 600,
                color: "var(--text-secondary)", display: "block", marginBottom: 8 }}>
                {f.label}
              </label>
              <div style={{ position: "relative" }}>
                <span style={{ position: "absolute", left: 14, top: "50%",
                  transform: "translateY(-50%)", color: "var(--text-muted)", pointerEvents: "none" }}>
                  {f.icon}
                </span>
                <input type={f.type} required placeholder={f.placeholder}
                  value={form[f.key]}
                  onChange={(e) => setForm({ ...form, [f.key]: e.target.value })}
                  style={{
                    width: "100%", padding: "13px 14px 13px 42px",
                    borderRadius: 12, background: "var(--bg-secondary)",
                    border: "1px solid var(--border)", color: "var(--text-primary)",
                    fontSize: 15, fontFamily: "var(--font-body)", outline: "none",
                  }}
                  onFocus={(e) => e.target.style.borderColor = "var(--accent)"}
                  onBlur={(e) => e.target.style.borderColor = "var(--border)"}
                />
              </div>
            </div>
          ))}

          <motion.button type="submit" disabled={loading}
            whileHover={!loading ? { scale: 1.02, boxShadow: "var(--shadow-accent)" } : {}}
            whileTap={!loading ? { scale: 0.98 } : {}}
            style={{
              padding: "15px", borderRadius: 14,
              background: loading ? "var(--text-muted)" : "var(--accent)",
              color: "#fff", border: "none", fontWeight: 700,
              fontSize: 16, fontFamily: "var(--font-body)", marginTop: 8,
            }}>
            {loading ? "Creating account..." : "Create Account"}
          </motion.button>
        </form>

        <p style={{ textAlign: "center", marginTop: 24,
          color: "var(--text-secondary)", fontSize: 14 }}>
          Already have an account?{" "}
          <Link to="/login" style={{ color: "var(--accent)", fontWeight: 600 }}>
            Sign in
          </Link>
        </p>
      </motion.div>
    </div>
  );
}