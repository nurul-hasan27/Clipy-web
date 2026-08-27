import { useState } from "react";
import { Pin, Terminal, Mail, Code2 } from "lucide-react";
const Github = Code2;

const pinned = [
  { label: "GitHub", value: "github.com/clipy/app", sub: "Pinned · always on top", Icon: Github },
  { label: "Terminal", value: "npm run dev", sub: "Pinned · 12 uses this week", Icon: Terminal },
  { label: "Email", value: "hello@clipy.app", sub: "Pinned · tap to copy", Icon: Mail },
  { label: "Code", value: "const app = express()", sub: "Pinned · from VS Code", Icon: Code2 },
];

export default function PinningSection() {
  const [pinnedState, setPinnedState] = useState([true, true, true, false]);

  return (
    <section style={{ paddingBlock: 80, background: "white" }}>
      <div className="container">
        <div style={{ display: "grid", gridTemplateColumns: "1.1fr 0.9fr", gap: 48, alignItems: "center" }} className="pin-grid">
          {/* Cards */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
            {pinned.map((p, i) => (
              <button
                key={p.label}
                onClick={() => setPinnedState((s) => s.map((v, idx) => (idx === i ? !v : v)))}
                aria-label={`${pinnedState[i] ? "Unpin" : "Pin"} ${p.label}`}
                style={{
                  textAlign: "left",
                  background: pinnedState[i] ? "white" : "#fafafb",
                  border: `1.5px solid ${pinnedState[i] ? "#ddd6fe" : "#f4f4f5"}`,
                  borderRadius: 16,
                  padding: 18,
                  position: "relative",
                  overflow: "hidden",
                  cursor: "pointer",
                  transition: "all 0.2s",
                  opacity: pinnedState[i] ? 1 : 0.7,
                  transform: pinnedState[i] ? "translateY(0)" : "translateY(2px)",
                  boxShadow: pinnedState[i] ? "0 8px 24px rgba(109,91,255,0.08)" : "none",
                }}
                onMouseEnter={(e) => { e.currentTarget.style.transform = "translateY(-2px)"; e.currentTarget.style.boxShadow = "0 12px 32px rgba(0,0,0,0.08)"; }}
                onMouseLeave={(e) => { e.currentTarget.style.transform = pinnedState[i] ? "translateY(0)" : "translateY(2px)"; e.currentTarget.style.boxShadow = pinnedState[i] ? "0 8px 24px rgba(109,91,255,0.08)" : "none"; }}
              >
                {pinnedState[i] && <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 3, background: "var(--accent-gradient)" }} />}
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                  <span style={{ width: 32, height: 32, borderRadius: 9, background: pinnedState[i] ? "#f5f3ff" : "#f4f4f5", display: "grid", placeItems: "center", color: pinnedState[i] ? "#6D5BFF" : "#a1a1aa" }}>
                    <p.Icon size={15} />
                  </span>
                  <span
                    style={{
                      width: 26, height: 26, borderRadius: 99, display: "grid", placeItems: "center",
                      background: pinnedState[i] ? "#6D5BFF" : "white",
                      border: `1px solid ${pinnedState[i] ? "#6D5BFF" : "#e4e4e7"}`,
                      color: pinnedState[i] ? "white" : "#a1a1aa",
                      transition: "all 0.2s",
                    }}
                  >
                    <Pin size={12} style={{ transform: pinnedState[i] ? "rotate(0)" : "rotate(18deg)", opacity: pinnedState[i] ? 1 : 0.5 }} />
                  </span>
                </div>
                <div style={{ marginTop: 12, fontSize: 11, fontWeight: 700, letterSpacing: "0.07em", textTransform: "uppercase", color: pinnedState[i] ? "#6D5BFF" : "#a1a1aa" }}>{p.label}</div>
                <div style={{ marginTop: 4, fontSize: 13, fontWeight: 600, color: "var(--fg)", wordBreak: "break-all", fontFamily: p.label === "Code" || p.label === "Terminal" ? "var(--font-mono)" : "var(--font-sans)" }}>{p.value}</div>
                <div style={{ marginTop: 6, fontSize: 11.5, color: "var(--fg-subtle)" }}>{p.sub}</div>
              </button>
            ))}
          </div>

          <div>
            <p style={{ fontSize: 12, fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", color: "#6D5BFF" }}>Pinning</p>
            <h2 style={{ fontSize: "clamp(28px, 4vw, 40px)", fontWeight: 700, letterSpacing: "-0.03em", lineHeight: 1, marginTop: 12, color: "var(--fg)" }}>
              Keep your<br />essentials close.
            </h2>
            <p style={{ marginTop: 14, fontSize: 15.5, lineHeight: 1.6, color: "var(--fg-muted)" }}>
              Pin the snippets you reuse every day — email signatures, API keys, addresses, commands — so they're always one keystroke away. Click the pins to try it.
            </p>
            <div style={{ marginTop: 20, display: "flex", gap: 10, flexWrap: "wrap" }}>
              <span style={{ fontSize: 12, fontWeight: 600, background: "#f5f3ff", color: "#6D5BFF", padding: "6px 12px", borderRadius: 999, border: "1px solid #ddd6fe" }}>📌 Tap a card to pin / unpin</span>
            </div>
          </div>
        </div>
      </div>
      <style>{`
        @media (max-width: 860px) {
          .pin-grid { grid-template-columns: 1fr !important; }
          .pin-grid > div:last-child { order: -1; }
        }
      `}</style>
    </section>
  );
}
