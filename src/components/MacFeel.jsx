export default function MacFeel() {
  return (
    <section style={{ paddingBlock: 80, background: "white" }}>
      <div className="container">
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 48, alignItems: "center" }} className="mac-grid">
          <div>
            <p style={{ fontSize: 12, fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", color: "#6D5BFF" }}>Native experience</p>
            <h2 style={{ fontSize: "clamp(28px, 4vw, 40px)", fontWeight: 700, letterSpacing: "-0.03em", lineHeight: 1, marginTop: 12, color: "var(--fg)" }}>
              Made for the Mac.
            </h2>
            <p style={{ marginTop: 14, fontSize: 15.5, lineHeight: 1.65, color: "var(--fg-muted)", maxWidth: 420 }}>
              Clipy feels at home on macOS — familiar shortcuts, native typography, and the kind of polish you expect from a great Mac utility.
            </p>

            <div style={{ marginTop: 24, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, maxWidth: 420 }}>
              {[
                { k: "⌘ ⇧ V", v: "Open Clipy" },
                { k: "⌘ K", v: "Quick search" },
                { k: "↵", v: "Paste selected" },
                { k: "⌘ ↵", v: "Pin item" },
              ].map((s) => (
                <div key={s.k} style={{ background: "var(--bg-subtle)", border: "1px solid var(--border-subtle)", borderRadius: 12, padding: "14px 16px", display: "flex", alignItems: "center", gap: 12 }}>
                  <span style={{ background: "white", border: "1px solid var(--border)", borderBottomWidth: 2.5, borderRadius: 8, padding: "6px 10px", fontFamily: "var(--font-mono)", fontSize: 12, fontWeight: 700, color: "var(--fg)", boxShadow: "0 1px 2px rgba(0,0,0,0.06)" }}>{s.k}</span>
                  <span style={{ fontSize: 13, fontWeight: 500, color: "var(--fg-muted)" }}>{s.v}</span>
                </div>
              ))}
            </div>

            <div style={{ marginTop: 20, display: "flex", gap: 16, flexWrap: "wrap" }}>
              {["Rounded windows", "Subtle shadows", "System typography", "Familiar controls"].map((t) => (
                <span key={t} style={{ fontSize: 12.5, color: "var(--fg-muted)", display: "inline-flex", alignItems: "center", gap: 6 }}>
                  <span style={{ width: 5, height: 5, borderRadius: 99, background: "#a1a1aa" }} /> {t}
                </span>
              ))}
            </div>
          </div>

          {/* Visual */}
          <div style={{ position: "relative" }}>
            <div
              style={{
                background: "linear-gradient(180deg, #fafafb 0%, white 100%)",
                border: "1px solid var(--border)",
                borderRadius: 20,
                padding: 20,
                boxShadow: "0 20px 60px rgba(0,0,0,0.08)",
              }}
            >
              {/* Fake mac window header */}
              <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 16 }}>
                <div style={{ display: "flex", gap: 6 }}>
                  <span style={{ width: 12, height: 12, borderRadius: 99, background: "#ff5f57", border: "1px solid rgba(0,0,0,0.06)", display: "block" }} />
                  <span style={{ width: 12, height: 12, borderRadius: 99, background: "#ffbd2e", border: "1px solid rgba(0,0,0,0.06)", display: "block" }} />
                  <span style={{ width: 12, height: 12, borderRadius: 99, background: "#28c840", border: "1px solid rgba(0,0,0,0.06)", display: "block" }} />
                </div>
                <span style={{ flex: 1, textAlign: "center", fontSize: 12, fontWeight: 600, color: "var(--fg-muted)" }}>Clipy</span>
                <span style={{ fontSize: 10, color: "var(--fg-subtle)", background: "white", border: "1px solid var(--border)", padding: "3px 8px", borderRadius: 99 }}>macOS 13+</span>
              </div>

              {/* Menu bar mock */}
              <div style={{ display: "flex", gap: 14, padding: "8px 4px", borderBottom: "1px solid var(--border-subtle)", marginBottom: 14 }}>
                {["File", "Edit", "View", "Help"].map((m) => (
                  <span key={m} style={{ fontSize: 12, fontWeight: m === "Edit" ? 600 : 400, color: m === "Edit" ? "var(--fg)" : "var(--fg-muted)" }}>{m}</span>
                ))}
                <span style={{ marginLeft: "auto", fontSize: 11, color: "var(--fg-subtle)" }}>􀍡</span>
              </div>

              {/* Content preview */}
              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                {[
                  { t: "System-style typography", d: "SF Pro / Instrument Sans — crisp at any size" },
                  { t: "Native keyboard shortcuts", d: "Familiar combos you already know" },
                  { t: "Rounded & layered", d: "Soft shadows and rounded corners throughout" },
                ].map((r) => (
                  <div key={r.t} style={{ background: "white", border: "1px solid var(--border-subtle)", borderRadius: 12, padding: "12px 14px", display: "flex", gap: 12, alignItems: "center" }}>
                    <span style={{ width: 32, height: 32, borderRadius: 8, background: "#f5f3ff", display: "grid", placeItems: "center", color: "#6D5BFF", fontSize: 14 }}>✦</span>
                    <span>
                      <span style={{ display: "block", fontSize: 13, fontWeight: 600, color: "var(--fg)" }}>{r.t}</span>
                      <span style={{ display: "block", fontSize: 12, color: "var(--fg-muted)", marginTop: 1 }}>{r.d}</span>
                    </span>
                  </div>
                ))}
              </div>

              <div style={{ marginTop: 14, background: "#0a0a0f", borderRadius: 12, padding: "12px 14px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <span style={{ fontSize: 12, color: "#a1a1aa" }}>Appearance</span>
                <span style={{ display: "flex", gap: 6 }}>
                  <span style={{ background: "white", color: "#0a0a0f", padding: "4px 10px", borderRadius: 99, fontSize: 11, fontWeight: 700 }}>Light</span>
                  <span style={{ background: "rgba(255,255,255,0.12)", color: "white", padding: "4px 10px", borderRadius: 99, fontSize: 11, fontWeight: 600 }}>Dark</span>
                  <span style={{ background: "rgba(255,255,255,0.12)", color: "white", padding: "4px 10px", borderRadius: 99, fontSize: 11, fontWeight: 600 }}>Auto</span>
                </span>
              </div>
            </div>

            {/* Floating badge */}
            <div
              style={{
                position: "absolute", bottom: -12, right: -8,
                background: "white", border: "1px solid var(--border)", borderRadius: 12,
                padding: "8px 12px", boxShadow: "0 8px 24px rgba(0,0,0,0.1)",
                display: "flex", alignItems: "center", gap: 8,
                transform: "rotate(1deg)",
              }}
            >
              <span style={{ width: 22, height: 22, borderRadius: 6, background: "#f5f3ff", display: "grid", placeItems: "center", color: "#6D5BFF", fontSize: 11 }}>◆</span>
              <span style={{ fontSize: 11, fontWeight: 600, color: "var(--fg)" }}>Native. Fast. Private.</span>
            </div>
          </div>
        </div>
      </div>
      <style>{`
        @media (max-width: 860px) {
          .mac-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}
