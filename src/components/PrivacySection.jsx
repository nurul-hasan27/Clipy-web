import { ShieldCheck, HardDrive, UserX, Lock } from "lucide-react";

export default function PrivacySection() {
  return (
    <section id="privacy" style={{ paddingBlock: 80, background: "white" }}>
      <div className="container">
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 48, alignItems: "center" }} className="privacy-grid">
          <div>
            <div style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "#f0fdf4", border: "1px solid #bbf7d0", color: "#15803d", padding: "5px 12px", borderRadius: 999, fontSize: 12, fontWeight: 700, letterSpacing: "0.04em" }}>
              <ShieldCheck size={14} /> Privacy first
            </div>
            <h2 style={{ fontSize: "clamp(28px, 4vw, 42px)", fontWeight: 700, letterSpacing: "-0.03em", lineHeight: 1, marginTop: 16, color: "var(--fg)" }}>
              Your clipboard<br />is yours.
            </h2>
            <p style={{ marginTop: 14, fontSize: 15.5, lineHeight: 1.65, color: "var(--fg-muted)", maxWidth: 460 }}>
              Clipy is designed to keep your clipboard history on your Mac. Your copied content shouldn't need to live on someone else's server.
            </p>

            <div style={{ marginTop: 24, display: "flex", flexDirection: "column", gap: 14 }}>
              {[
                { Icon: HardDrive, title: "Local-first experience", desc: "Your history stays on your device. No unnecessary cloud sync." },
                { Icon: UserX, title: "No account required", desc: "Try Clipy without signing up for anything." },
                { Icon: Lock, title: "You control your data", desc: "Clear history, pause capture, or exclude apps — anytime." },
              ].map((r) => (
                <div key={r.title} style={{ display: "flex", gap: 14, alignItems: "flex-start" }}>
                  <span style={{ width: 36, height: 36, borderRadius: 10, background: "#f4f4f5", display: "grid", placeItems: "center", flexShrink: 0, color: "var(--fg)", border: "1px solid var(--border)" }}>
                    <r.Icon size={16} />
                  </span>
                  <span>
                    <span style={{ display: "block", fontSize: 14, fontWeight: 600, color: "var(--fg)" }}>{r.title}</span>
                    <span style={{ display: "block", fontSize: 13.5, color: "var(--fg-muted)", marginTop: 2, lineHeight: 1.5 }}>{r.desc}</span>
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Visual */}
          <div style={{ background: "var(--bg-subtle)", border: "1px solid var(--border)", borderRadius: 20, padding: 20, position: "relative", overflow: "hidden" }}>
            <div style={{ background: "white", border: "1px solid var(--border)", borderRadius: 16, overflow: "hidden", boxShadow: "0 8px 24px rgba(0,0,0,0.06)" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8, padding: "12px 14px", borderBottom: "1px solid var(--border-subtle)" }}>
                <div style={{ display: "flex", gap: 6 }}>
                  <span style={{ width: 10, height: 10, borderRadius: 99, background: "#ff5f57", display: "block" }} />
                  <span style={{ width: 10, height: 10, borderRadius: 99, background: "#ffbd2e", display: "block" }} />
                  <span style={{ width: 10, height: 10, borderRadius: 99, background: "#28c840", display: "block" }} />
                </div>
                <span style={{ flex: 1, textAlign: "center", fontSize: 12, fontWeight: 600, color: "var(--fg-muted)" }}>Privacy</span>
                <span style={{ width: 28, height: 28, borderRadius: 8, background: "#f0fdf4", display: "grid", placeItems: "center", color: "#15803d" }}><ShieldCheck size={14} /></span>
              </div>

              <div style={{ padding: 20, display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center" }}>
                <div style={{ width: 64, height: 64, borderRadius: 16, background: "linear-gradient(135deg, #0a0a0f 0%, #2a2a3a 100%)", display: "grid", placeItems: "center", color: "white", boxShadow: "0 8px 24px rgba(0,0,0,0.18)" }}>
                  <HardDrive size={26} />
                </div>
                <div style={{ marginTop: 14, fontSize: 15, fontWeight: 700, color: "var(--fg)" }}>Stored locally on your Mac</div>
                <div style={{ marginTop: 6, fontSize: 13, color: "var(--fg-muted)", lineHeight: 1.5, maxWidth: 260 }}>No cloud upload. Your Mac is the only place your clipboard history lives.</div>

                <div style={{ marginTop: 18, width: "100%", background: "var(--bg-subtle)", border: "1px solid var(--border-subtle)", borderRadius: 12, padding: 12, display: "flex", alignItems: "center", gap: 12, textAlign: "left" }}>
                  <span style={{ width: 32, height: 32, borderRadius: 8, background: "white", border: "1px solid var(--border)", display: "grid", placeItems: "center", flexShrink: 0 }}>🔒</span>
                  <span style={{ flex: 1 }}>
                    <span style={{ display: "block", fontSize: 12.5, fontWeight: 600, color: "var(--fg)" }}>End-to-end on-device</span>
                    <span style={{ display: "block", fontSize: 11.5, color: "var(--fg-subtle)" }}>No account · No tracking · No cloud</span>
                  </span>
                  <span style={{ width: 8, height: 8, borderRadius: 99, background: "#22c55e", boxShadow: "0 0 8px rgba(34,197,94,0.5)" }} />
                </div>

                <div style={{ marginTop: 12, display: "flex", gap: 8, width: "100%" }}>
                  <span style={{ flex: 1, background: "white", border: "1px solid var(--border)", borderRadius: 10, padding: "10px 12px", fontSize: 12, fontWeight: 600, color: "var(--fg)", textAlign: "center" }}>Pause capture</span>
                  <span style={{ flex: 1, background: "white", border: "1px solid var(--border)", borderRadius: 10, padding: "10px 12px", fontSize: 12, fontWeight: 600, color: "var(--fg)", textAlign: "center" }}>Clear history</span>
                </div>
              </div>
            </div>

            <div style={{ marginTop: 12, display: "flex", alignItems: "center", justifyContent: "center", gap: 6, fontSize: 11, color: "var(--fg-subtle)" }}>
              <Lock size={10} /> Your data never leaves your Mac without your permission.
            </div>
          </div>
        </div>
      </div>
      <style>{`
        @media (max-width: 860px) {
          .privacy-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}
