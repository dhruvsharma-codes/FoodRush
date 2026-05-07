import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer style={{
      background: "var(--bg-secondary)",
      borderTop: "1px solid var(--border)",
      padding: "48px 5% 32px",
    }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <div style={{
          display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1fr",
          gap: 40, marginBottom: 48,
        }}>
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
              <div style={{
                width: 32, height: 32, borderRadius: 8,
                background: "var(--accent)",
                display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16,
              }}>🍔</div>
              <span style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 18 }}>
                Food<span style={{ color: "var(--accent)" }}>Rush</span>
              </span>
            </div>
            <p style={{ color: "var(--text-secondary)", fontSize: 14, lineHeight: 1.7, maxWidth: 280 }}>
              Delivering happiness to your doorstep. Fresh food, fast delivery, every time.
            </p>
          </div>

          {[
            { title: "Company", links: [{ to: "/", label: "Home" }, { to: "/restaurants", label: "Restaurants" }] },
            { title: "Account", links: [{ to: "/login", label: "Sign In" }, { to: "/register", label: "Register" }, { to: "/orders", label: "My Orders" }] },
            { title: "Support", links: [{ to: "/", label: "Help Center" }, { to: "/", label: "Track Order" }] },
          ].map((col) => (
            <div key={col.title}>
              <h4 style={{ fontWeight: 700, marginBottom: 16, fontSize: 14 }}>{col.title}</h4>
              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                {col.links.map((l) => (
                  <Link key={l.label} to={l.to}
                    style={{ color: "var(--text-secondary)", fontSize: 14,
                      transition: "color 0.2s" }}
                    onMouseEnter={(e) => e.target.style.color = "var(--accent)"}
                    onMouseLeave={(e) => e.target.style.color = "var(--text-secondary)"}>
                    {l.label}
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div style={{
          borderTop: "1px solid var(--border)", paddingTop: 24,
          display: "flex", justifyContent: "space-between",
          alignItems: "center", flexWrap: "wrap", gap: 12,
        }}>
          <p style={{ color: "var(--text-muted)", fontSize: 13 }}>
            © 2025 FoodRush. All rights reserved.
          </p>
          <p style={{ color: "var(--text-muted)", fontSize: 13 }}>
            Made with ❤️ for food lovers
          </p>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          footer > div > div:first-child {
            grid-template-columns: 1fr 1fr !important;
          }
        }
        @media (max-width: 480px) {
          footer > div > div:first-child {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </footer>
  );
}