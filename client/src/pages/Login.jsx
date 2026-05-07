import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { useDispatch } from "react-redux";
import toast from "react-hot-toast";
import { FiMail, FiLock, FiEye, FiEyeOff } from "react-icons/fi";
import { setCredentials } from "../store/slices/authSlice";
import api from "../api/axios";

export default function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const { data } = await api.post("/auth/login", form);
      dispatch(setCredentials(data));
      toast.success(`Welcome back, ${data.user.name}! 👋`);
      navigate("/");
    } catch (err) {
      toast.error(err.response?.data?.message || "Login failed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{
      minHeight: "100vh", display: "flex", alignItems: "center",
      justifyContent: "center", padding: "20px",
      background: "var(--bg-primary)", paddingTop: "var(--nav-height)",
    }}>
      <motion.div
        initial={{ opacity: 0, y: 30, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        style={{
          width: "100%", maxWidth: 440,
          background: "var(--bg-card)", borderRadius: 24,
          border: "1px solid var(--border)", padding: "40px 36px",
          boxShadow: "var(--shadow)",
        }}>
        <div style={{ textAlign: "center", marginBottom: 32 }}>
          <div style={{ fontSize: 44, marginBottom: 12 }}>🍔</div>
          <h1 style={{ fontSize: 28, fontWeight: 800, letterSpacing: "-1px", marginBottom: 8 }}>
            Welcome back
          </h1>
          <p style={{ color: "var(--text-secondary)", fontSize: 15 }}>
            Sign in to continue ordering
          </p>
        </div>

        <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          {/* Email */}
          <div>
            <label style={{ fontSize: 13, fontWeight: 600, color: "var(--text-secondary)",
              display: "block", marginBottom: 8 }}>Email</label>
            <div style={{ position: "relative" }}>
              <FiMail style={{ position: "absolute", left: 14, top: "50%",
                transform: "translateY(-50%)", color: "var(--text-muted)", pointerEvents: "none" }} />
              <input type="email" required placeholder="you@example.com"
                value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })}
                style={{
                  width: "100%", padding: "13px 14px 13px 42px",
                  borderRadius: 12, background: "var(--bg-secondary)",
                  border: "1px solid var(--border)", color: "var(--text-primary)",
                  fontSize: 15, fontFamily: "var(--font-body)", outline: "none",
                  transition: "border-color 0.2s",
                }}
                onFocus={(e) => e.target.style.borderColor = "var(--accent)"}
                onBlur={(e) => e.target.style.borderColor = "var(--border)"}
              />
            </div>
          </div>

          {/* Password */}
          <div>
            <label style={{ fontSize: 13, fontWeight: 600, color: "var(--text-secondary)",
              display: "block", marginBottom: 8 }}>Password</label>
            <div style={{ position: "relative" }}>
              <FiLock style={{ position: "absolute", left: 14, top: "50%",
                transform: "translateY(-50%)", color: "var(--text-muted)", pointerEvents: "none" }} />
              <input type={showPass ? "text" : "password"} required placeholder="••••••••"
                value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })}
                style={{
                  width: "100%", padding: "13px 42px 13px 42px",
                  borderRadius: 12, background: "var(--bg-secondary)",
                  border: "1px solid var(--border)", color: "var(--text-primary)",
                  fontSize: 15, fontFamily: "var(--font-body)", outline: "none",
                  transition: "border-color 0.2s",
                }}
                onFocus={(e) => e.target.style.borderColor = "var(--accent)"}
                onBlur={(e) => e.target.style.borderColor = "var(--border)"}
              />
              <button type="button" onClick={() => setShowPass(!showPass)}
                style={{ position: "absolute", right: 14, top: "50%",
                  transform: "translateY(-50%)", background: "none", border: "none",
                  color: "var(--text-muted)", padding: 0 }}>
                {showPass ? <FiEyeOff size={16} /> : <FiEye size={16} />}
              </button>
            </div>
            <div style={{ textAlign: "right", marginTop: 6 }}>
              <Link to="/forgot-password" style={{ fontSize: 13, color: "var(--accent)" }}>
                Forgot password?
              </Link>
            </div>
          </div>

          <motion.button type="submit" disabled={loading}
            whileHover={!loading ? { scale: 1.02, boxShadow: "var(--shadow-accent)" } : {}}
            whileTap={!loading ? { scale: 0.98 } : {}}
            style={{
              padding: "15px", borderRadius: 14, background: loading ? "var(--text-muted)" : "var(--accent)",
              color: "#fff", border: "none", fontWeight: 700, fontSize: 16,
              fontFamily: "var(--font-body)", transition: "background 0.2s", marginTop: 8,
            }}>
            {loading ? "Signing in..." : "Sign In"}
          </motion.button>
        </form>

        <p style={{ textAlign: "center", marginTop: 24, color: "var(--text-secondary)", fontSize: 14 }}>
          Don't have an account?{" "}
          <Link to="/register" style={{ color: "var(--accent)", fontWeight: 600 }}>
            Sign up free
          </Link>
        </p>
      </motion.div>
    </div>
  );
}







