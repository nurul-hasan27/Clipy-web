import { useState } from "react";
import { useCases } from "../data/testimonials";

const keys = Object.keys(useCases);

export default function UseCases() {
  const [active, setActive] = useState("developers");
  const data = useCases[active];

  return (
    <section style={{ paddingBlock: 80, background: "var(--bg-subtle)", borderTop: "1px solid var(--border-subtle)", borderBottom: "1px solid var(--border-subtle)" }}>
      <div className="container">
        <div style={{ maxWidth: 640, margin: "0 auto", textAlign: "center", marginBottom: 32 }}>
          <p style={{ fontSize: 12, fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", color: "#6D5BFF" }}>Use cases</p>
          <h2 style={{ fontSize: "clamp(28px, 4vw, 40px)", fontWeight: 700, letterSpacing: "-0.03em", lineHeight: 1, marginTop: 12, color: "var(--fg)" }}>
            One shortcut.<br />Any workflow.
          </h2>
        </div>

        {/* Tabs */}
        <div style={{ display: "flex", gap: 8, justifyContent: "center", flexWrap: "wrap", marginBottom: 32 }}>
          {keys.map((k) => (
            <button
              key={k}
              onClick={() => setActive(k)}
              aria-pressed={active === k}
              style={{
                padding: "9px 18px",
                borderRadius: 999,
                border: `1.5px solid ${active === k ? "#0a0a0f" : "var(--border)"}`,
                background: active === k ? "#0a0a0f" : "white",
                color: active === k ? "white" : "var(--fg-muted)",
                fontSize: 14,
                fontWeight: 600,
                cursor: "pointer",
                transition: "all 0.18s",
                letterSpacing: "-0.01em",
              }}
            >
              {useCases[k].label}
            </button>
          ))}
        </div>

        {/* Content */}
        <div
          style={{
            maxWidth: 760,
            margin: "0 auto",
            background: "white",
            border: "1px solid var(--border)",
            borderRadius: 20,
            overflow: "hidden",
            boxShadow: "0 12px 40px rgba(0,0,0,0.08)",
          }}
        >
          <div style={{ padding: 28, minHeight: 260 }}>
            <h3
              key={active + "-h"}
              style={{
                fontSize: 20, fontWeight: 700, letterSpacing: "-0.02em", lineHeight: 1.3, color: "var(--fg)",
                animation: "fadeUp 0.35s ease both",
              }}
            >
              {data.headline}
            </h3>
            <p
              key={active + "-p"}
              style={{
                marginTop: 10, fontSize: 14.5, lineHeight: 1.6, color: "var(--fg-muted)",
                animation: "fadeUp 0.35s 0.06s ease both",
              }}
            >
              {data.desc}
            </p>

            <div style={{ marginTop: 20, display: "flex", flexDirection: "column", gap: 8 }}>
              {data.items.map((it, i) => (
                <div
                  key={it}
                  style={{
                    background: "var(--bg-subtle)",
                    border: "1px solid var(--border-subtle)",
                    borderRadius: 12,
                    padding: "12px 14px",
                    fontSize: 13.5,
                    fontWeight: 500,
                    color: "var(--fg)",
                    fontFamily: "var(--font-mono)",
                    animation: `fadeUp 0.35s ${0.1 + i * 0.06}s ease both`,
                    display: "flex",
                    alignItems: "center",
                    gap: 10,
                  }}
                >
                  <span style={{ width: 6, height: 6, borderRadius: 99, background: "#6D5BFF", flexShrink: 0 }} />
                  {it}
                </div>
              ))}
            </div>
          </div>

          <div style={{ padding: "12px 20px", borderTop: "1px solid var(--border-subtle)", background: "var(--bg-subtle)", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <span style={{ fontSize: 12, color: "var(--fg-subtle)" }}>Switch tabs to explore each workflow</span>
            <span style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.06em", textTransform: "uppercase", color: "#6D5BFF" }}>{data.label}</span>
          </div>
        </div>
      </div>
      <style>{`
        @keyframes fadeUp { from { opacity:0; transform: translateY(8px); } to { opacity:1; transform: translateY(0); } }
      `}</style>
    </section>
  );
}
