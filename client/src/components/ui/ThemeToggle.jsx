// components/ui/ThemeToggle.jsx
import { motion, AnimatePresence } from "framer-motion";
import { useTheme } from "../../context/ThemeContext";

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";

  return (
    <motion.button
      onClick={toggleTheme}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.90 }}
      title={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
      style={{
        width: 42, height: 42, borderRadius: 12,
        background: "var(--bg-card)",
        border: "1px solid var(--border)",
        display: "flex", alignItems: "center", justifyContent: "center",
        cursor: "pointer", position: "relative", overflow: "hidden",
      }}>
      <AnimatePresence mode="wait">
        {isDark ? (
          <motion.span key="moon"
            initial={{ rotate: -90, opacity: 0, scale: 0.5 }}
            animate={{ rotate: 0,   opacity: 1, scale: 1 }}
            exit={{   rotate:  90, opacity: 0, scale: 0.5 }}
            transition={{ duration: 0.2 }}
            style={{ fontSize: 18, lineHeight: 1 }}>
            🌙
          </motion.span>
        ) : (
          <motion.span key="sun"
            initial={{ rotate: 90,  opacity: 0, scale: 0.5 }}
            animate={{ rotate: 0,   opacity: 1, scale: 1 }}
            exit={{   rotate: -90, opacity: 0, scale: 0.5 }}
            transition={{ duration: 0.2 }}
            style={{ fontSize: 18, lineHeight: 1 }}>
            ☀️
          </motion.span>
        )}
      </AnimatePresence>
    </motion.button>
  );
}