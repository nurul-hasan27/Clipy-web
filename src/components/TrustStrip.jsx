export default function TrustStrip() {
  return (
    <section aria-label="Trust indicators" style={{ borderTop: "1px solid var(--border-subtle)", borderBottom: "1px solid var(--border-subtle)", background: "#fafafb" }}>
      <div className="container" style={{ paddingBlock: 20 }}>
        <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "center", gap: "8px 24px", textAlign: "center" }}>
          <p style={{ fontSize: 14, color: "var(--fg-muted)", letterSpacing: "-0.01em" }}>
            Built for <strong style={{ color: "var(--fg)", fontWeight: 600 }}>developers, designers, writers</strong> and anyone who copies things all day.
          </p>
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 12, justifyContent: "center", marginTop: 16 }}>
          {[
            "10,000+ snippets saved",
            "Instant search",
            "Native Mac experience",
            "Private by design",
          ].map((t) => (
            <span key={t} style={{
              fontSize: 12.5, fontWeight: 600, letterSpacing: "-0.01em",
              background: "white", border: "1px solid var(--border)", borderRadius: 999,
              padding: "6px 14px", color: "var(--fg)",
              display: "inline-flex", alignItems: "center", gap: 6,
            }}>
              <span style={{ width: 6, height: 6, borderRadius: 99, background: "#6D5BFF", display: "inline-block" }} />
              {t}
            </span>
          ))}
        </div>
        <p style={{ textAlign: "center", fontSize: 11, color: "var(--fg-subtle)", marginTop: 10, letterSpacing: "0.02em" }}>Illustrative metrics — for demo purposes</p>
      </div>
    </section>
  );
}
