// components/OrderTracker.jsx
import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useOrderTracking } from "../hooks/useSocket";
import { FiCheck, FiClock } from "react-icons/fi";

const STATUS_STEPS = [
  { key: "placed",           label: "Order Placed",     icon: "📋", desc: "We received your order" },
  { key: "confirmed",        label: "Confirmed",        icon: "✅", desc: "Restaurant confirmed" },
  { key: "preparing",        label: "Preparing",        icon: "👨‍🍳", desc: "Chef is cooking your food" },
  { key: "out_for_delivery", label: "On the way",       icon: "🛵", desc: "Delivery partner is coming" },
  { key: "delivered",        label: "Delivered",        icon: "🎉", desc: "Enjoy your meal!" },
];

export default function OrderTracker({ orderId, initialStatus = "placed", estimatedDelivery }) {
  const [currentStatus, setCurrentStatus] = useState(initialStatus);
  const [lastUpdate, setLastUpdate]       = useState(null);
  const [pulse, setPulse]                 = useState(false);

  // Real-time update via socket
  const handleUpdate = useCallback((data) => {
    if (data.status) {
      setCurrentStatus(data.status);
      setLastUpdate(new Date());
      setPulse(true);
      setTimeout(() => setPulse(false), 2000);
    }
  }, []);

  useOrderTracking(orderId, handleUpdate);

  const stepIndex = STATUS_STEPS.findIndex((s) => s.key === currentStatus);
  const isCancelled = currentStatus === "cancelled";

  // ETA countdown
  const [eta, setEta] = useState(null);
  useEffect(() => {
    if (!estimatedDelivery) return;
    const update = () => {
      const diff = new Date(estimatedDelivery).getTime() - Date.now();
      setEta(diff > 0 ? Math.ceil(diff / 60000) : 0);
    };
    update();
    const interval = setInterval(update, 30000);
    return () => clearInterval(interval);
  }, [estimatedDelivery]);

  if (isCancelled) return (
    <div style={{
      background: "rgba(239,68,68,0.08)", borderRadius: 16,
      border: "1px solid rgba(239,68,68,0.2)", padding: "20px 24px",
      textAlign: "center",
    }}>
      <div style={{ fontSize: 36, marginBottom: 8 }}>❌</div>
      <div style={{ fontWeight: 700, color: "#ef4444", fontSize: 16 }}>Order Cancelled</div>
    </div>
  );

  return (
    <div style={{
      background: "var(--bg-card)", borderRadius: 20,
      border: `1px solid ${pulse ? "var(--border-hover)" : "var(--border)"}`,
      padding: "24px", transition: "border-color 0.4s",
    }}>
      {/* Header */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 28 }}>
        <div>
          <div style={{ fontWeight: 800, fontSize: 16, marginBottom: 2 }}>
            {STATUS_STEPS[stepIndex]?.icon} {STATUS_STEPS[stepIndex]?.label}
          </div>
          <div style={{ fontSize: 13, color: "var(--text-secondary)" }}>
            {STATUS_STEPS[stepIndex]?.desc}
          </div>
        </div>

        {eta !== null && currentStatus !== "delivered" && (
          <div style={{
            display: "flex", alignItems: "center", gap: 6,
            background: "var(--accent-soft)", border: "1px solid var(--border-hover)",
            borderRadius: 10, padding: "8px 14px",
          }}>
            <FiClock size={14} color="var(--accent)" />
            <span style={{ fontWeight: 800, color: "var(--accent)", fontSize: 15 }}>
              {eta} min
            </span>
          </div>
        )}
      </div>

      {/* Progress Steps */}
      <div style={{ position: "relative" }}>
        {/* Background line */}
        <div style={{
          position: "absolute", top: 20, left: 20, right: 20,
          height: 2, background: "var(--border)", zIndex: 0,
        }} />

        {/* Progress fill */}
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: stepIndex === 0 ? "0%" : `${(stepIndex / (STATUS_STEPS.length - 1)) * 88 + 6}%` }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          style={{
            position: "absolute", top: 20, left: 20,
            height: 2, background: "var(--accent)", zIndex: 1,
          }}
        />

        {/* Steps */}
        <div style={{ display: "flex", justifyContent: "space-between", position: "relative", zIndex: 2 }}>
          {STATUS_STEPS.map((step, i) => {
            const done    = i < stepIndex;
            const current = i === stepIndex;
            const future  = i > stepIndex;

            return (
              <div key={step.key} style={{
                display: "flex", flexDirection: "column",
                alignItems: "center", gap: 10, flex: 1,
              }}>
                {/* Circle */}
                <motion.div
                  animate={current ? {
                    scale: [1, 1.15, 1],
                    boxShadow: ["0 0 0 0 rgba(249,115,22,0)", "0 0 0 8px rgba(249,115,22,0.2)", "0 0 0 0 rgba(249,115,22,0)"],
                  } : {}}
                  transition={{ duration: 2, repeat: current ? Infinity : 0 }}
                  style={{
                    width: 40, height: 40, borderRadius: "50%",
                    background: done ? "var(--accent)" : current ? "var(--accent)" : "var(--bg-secondary)",
                    border: `2px solid ${future ? "var(--border)" : "var(--accent)"}`,
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontSize: done ? 16 : 20,
                    transition: "all 0.4s",
                  }}>
                  {done
                    ? <FiCheck size={16} color="#fff" />
                    : <span style={{ fontSize: current ? 20 : 16, filter: future ? "grayscale(1) opacity(0.4)" : "none" }}>
                        {step.icon}
                      </span>
                  }
                </motion.div>

                {/* Label */}
                <span style={{
                  fontSize: 11, textAlign: "center", maxWidth: 64,
                  color: future ? "var(--text-muted)" : done ? "var(--text-secondary)" : "var(--text-primary)",
                  fontWeight: current ? 700 : 400,
                  lineHeight: 1.3,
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
            initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            style={{
              marginTop: 20, padding: "8px 14px", borderRadius: 10,
              background: "rgba(34,197,94,0.08)", border: "1px solid rgba(34,197,94,0.2)",
              fontSize: 12, color: "var(--success)", fontWeight: 600,
              display: "flex", alignItems: "center", gap: 6,
            }}>
            <span style={{ width: 6, height: 6, borderRadius: "50%", background: "var(--success)", display: "inline-block" }} />
            Status updated at {lastUpdate.toLocaleTimeString()}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}