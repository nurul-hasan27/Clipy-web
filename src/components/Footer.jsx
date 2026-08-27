export default function Footer() {
  return (
    <footer style={{ background: "#08080c", borderTop: "1px solid rgba(255,255,255,0.07)", paddingTop: 48, paddingBottom: 32 }}>
      <div className="container">
        <div style={{ display: "grid", gridTemplateColumns: "1.4fr 1fr 1fr 1fr", gap: 32 }} className="footer-grid">
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <svg width="28" height="28" viewBox="0 0 32 32" fill="none" aria-hidden="true">
                <rect width="32" height="32" rx="9" fill="white" />
                <rect x="8.5" y="7" width="15" height="18" rx="3" fill="#0A0A0F" opacity="0.95" />
                <rect x="8.5" y="7" width="15" height="5" rx="3" fill="#6D5BFF" />
                <rect x="8.5" y="10" width="15" height="3" rx="1" fill="#6D5BFF" opacity="0.9" />
                <rect x="11.5" y="4.5" width="9" height="6" rx="2" fill="white" stroke="#0A0A0F" strokeWidth="1.2" />
                <rect x="13.5" y="6.5" width="5" height="2" rx="1" fill="#0A0A0F" opacity="0.15" />
                <rect x="11" y="14.5" width="10" height="1.6" rx="0.8" fill="white" opacity="0.18" />
                <rect x="11" y="17.2" width="8" height="1.6" rx="0.8" fill="white" opacity="0.14" />
                <rect x="11" y="19.9" width="9" height="1.6" rx="0.8" fill="white" opacity="0.14" />
                <g transform="translate(21.5 21.5)"><path d="M0 -4 L1 -1 L4 0 L1 1 L0 4 L-1 1 L-4 0 L-1 -1 Z" fill="#6D5BFF" /></g>
              </svg>
              <span style={{ fontWeight: 700, fontSize: 17, letterSpacing: "-0.03em", color: "white" }}>Clipy</span>
            </div>
            <p style={{ marginTop: 12, fontSize: 13.5, lineHeight: 1.6, color: "#71717b", maxWidth: 280 }}>
              Everything you copy. Nothing forgotten.<br />A beautifully crafted clipboard manager for Mac.
            </p>
            <div style={{ marginTop: 16, display: "flex", gap: 8 }}>
              <a href="/download" aria-label="Download Clipy" style={{ background: "white", color: "#0a0a0f", padding: "7px 14px", borderRadius: 999, fontSize: 12, fontWeight: 700 }}>Download</a>
              <span style={{ background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.08)", color: "white", padding: "7px 12px", borderRadius: 999, fontSize: 12, fontWeight: 600 }}>macOS 13+ · ~8 MB</span>
            </div>
          </div>

          {[
            { title: "Product", links: [{ label: "Features", href: "#features" }, { label: "Download", href: "#download" }, { label: "Privacy", href: "#privacy" }, { label: "Changelog", href: "#" }] },
            { title: "Resources", links: [{ label: "Documentation", href: "#" }, { label: "Support", href: "#" }, { label: "GitHub", href: "#" }] },
            { title: "Company", links: [{ label: "About", href: "#" }, { label: "Contact", href: "#" }] },
          ].map((col) => (
            <div key={col.title}>
              <div style={{ fontSize: 12, fontWeight: 700, letterSpacing: "0.07em", textTransform: "uppercase", color: "white", marginBottom: 14 }}>{col.title}</div>
              <ul style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                {col.links.map((l) => (
                  <li key={l.label}>
                    <a href={l.href} style={{ fontSize: 13.5, color: "#71717b" }} onMouseEnter={(e) => (e.target.style.color = "white")} onMouseLeave={(e) => (e.target.style.color = "#71717b")}>
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div style={{ marginTop: 36, paddingTop: 20, borderTop: "1px solid rgba(255,255,255,0.07)", display: "flex", flexWrap: "wrap", gap: 12, justifyContent: "space-between", alignItems: "center" }}>
          <span style={{ fontSize: 12.5, color: "#52525b" }}>Clipy © 2026 · Built for people who copy too much.</span>
          <span style={{ fontSize: 12, color: "#52525b", display: "flex", gap: 14 }}>
            <a href="#" style={{ color: "#52525b" }}>Privacy</a>
            <a href="#" style={{ color: "#52525b" }}>Terms</a>
            <span>Your clipboard is yours.</span>
          </span>
        </div>
      </div>
      <style>{`
        @media (max-width: 860px) {
          .footer-grid { grid-template-columns: 1fr 1fr !important; }
          .footer-grid > div:first-child { grid-column: 1 / -1; }
        }
      `}</style>
    </footer>
  );
}
