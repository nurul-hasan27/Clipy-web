import { testimonials } from "../data/testimonials";
import { Quote } from "lucide-react";

export default function Testimonials() {
  return (
    <section style={{ paddingBlock: 80, background: "var(--bg-subtle)", borderTop: "1px solid var(--border-subtle)" }}>
      <div className="container">
        <div style={{ maxWidth: 640, margin: "0 auto", textAlign: "center", marginBottom: 36 }}>
          <p style={{ fontSize: 12, fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", color: "#6D5BFF" }}>Early feedback</p>
          <h2 style={{ fontSize: "clamp(28px, 4vw, 38px)", fontWeight: 700, letterSpacing: "-0.03em", lineHeight: 1, marginTop: 12, color: "var(--fg)" }}>
            People who copy a lot,<br />love Clipy.
          </h2>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 16, maxWidth: 960, margin: "0 auto" }}>
          {testimonials.map((t) => (
            <div
              key={t.quote}
              style={{
                background: "white",
                border: "1px solid var(--border)",
                borderRadius: 16,
                padding: 22,
                display: "flex",
                flexDirection: "column",
                gap: 16,
                transition: "all 0.2s",
              }}
              onMouseEnter={(e) => { e.currentTarget.style.transform = "translateY(-3px)"; e.currentTarget.style.boxShadow = "0 12px 32px rgba(0,0,0,0.08)"; }}
              onMouseLeave={(e) => { e.currentTarget.style.transform = "none"; e.currentTarget.style.boxShadow = "none"; }}
            >
              <span style={{ width: 32, height: 32, borderRadius: 8, background: "#f5f3ff", display: "grid", placeItems: "center", color: "#6D5BFF" }}>
                <Quote size={14} />
              </span>
              <p style={{ fontSize: 15, lineHeight: 1.6, color: "var(--fg)", fontWeight: 500, letterSpacing: "-0.01em" }}>“{t.quote}”</p>
              <div style={{ marginTop: "auto", paddingTop: 14, borderTop: "1px solid var(--border-subtle)", display: "flex", alignItems: "center", gap: 10 }}>
                <span style={{ width: 32, height: 32, borderRadius: 99, background: "linear-gradient(135deg, #6D5BFF 0%, #a78bfa 100%)", display: "grid", placeItems: "center", color: "white", fontSize: 11, fontWeight: 700 }}>
                  {t.author[0]}
                </span>
                <span>
                  <span style={{ display: "block", fontSize: 13, fontWeight: 600, color: "var(--fg)" }}>— {t.author}</span>
                  <span style={{ display: "block", fontSize: 12, color: "var(--fg-muted)" }}>{t.role}</span>
                </span>
              </div>
            </div>
          ))}
        </div>

        <p style={{ textAlign: "center", fontSize: 11, color: "var(--fg-subtle)", marginTop: 16, letterSpacing: "0.02em" }}>Illustrative feedback from early demo users — not real endorsements.</p>
      </div>
    </section>
  );
}
