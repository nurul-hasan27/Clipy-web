import { useEffect, useState, useRef } from "react";

export default function FunnyMoment() {
  const [typed, setTyped] = useState("");
  const target = "unknown";
  const [inView, setInView] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) setInView(true); }, { threshold: 0.5 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!inView) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { setTyped(target); return; }
    let i = 0;
    setTyped("");
    const id = setInterval(() => {
      i++;
      // insert space to create "unk nown" then fix? spec says "unk nown"
      // We'll animate "unk nown" directly
      const spaced = "unk nown";
      setTyped(spaced.slice(0, i));
      if (i >= spaced.length) clearInterval(id);
    }, 120);
    return () => clearInterval(id);
  }, [inView]);

  return (
    <section ref={ref} style={{ paddingBlock: 56, background: "white", borderTop: "1px solid var(--border-subtle)", borderBottom: "1px solid var(--border-subtle)" }}>
      <div className="container" style={{ maxWidth: 640, textAlign: "center" }}>
        <div style={{ display: "inline-flex", alignItems: "center", gap: 6, fontSize: 12, fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", color: "var(--fg-subtle)", marginBottom: 20 }}>
          <span style={{ width: 20, height: 1, background: "var(--border)", display: "inline-block" }} /> A small moment <span style={{ width: 20, height: 1, background: "var(--border)", display: "inline-block" }} />
        </div>

        <p style={{ fontSize: 13, fontWeight: 600, letterSpacing: "0.04em", textTransform: "uppercase", color: "var(--fg-subtle)" }}>“Clipy is the best clipboard manager for Mac.”</p>

        <div style={{ marginTop: 20, display: "inline-flex", alignItems: "center", gap: 10, background: "var(--bg-subtle)", border: "1px solid var(--border)", borderRadius: 14, padding: "14px 20px" }}>
          <span style={{ width: 28, height: 28, borderRadius: 8, background: "white", border: "1px solid var(--border)", display: "grid", placeItems: "center", fontSize: 12 }}>📋</span>
          <span style={{ fontSize: 15, color: "var(--fg-muted)" }}>Clipy:</span>
          <span style={{ fontSize: 18, fontWeight: 700, letterSpacing: "-0.02em", color: "var(--fg)", fontFamily: "var(--font-mono)", minWidth: 96, textAlign: "left" }}>
            “{typed}<span style={{ opacity: typed.length < 8 ? 1 : 0, background: "#6D5BFF", width: 2, height: 16, display: "inline-block", verticalAlign: "middle", marginLeft: 1, animation: "blink 1s step-end infinite" }} />”
          </span>
        </div>

        <p style={{ marginTop: 14, fontSize: 13, color: "var(--fg-subtle)", fontStyle: "italic" }}>The clipboard has decided to remain anonymous.</p>

        <div style={{ marginTop: 20, display: "flex", justifyContent: "center", gap: 8 }}>
          <span style={{ fontSize: 11, background: "#f5f3ff", color: "#6D5BFF", padding: "4px 10px", borderRadius: 99, fontWeight: 600, border: "1px solid #ddd6fe" }}>Easter egg — you found it ✨</span>
        </div>
      </div>
      <style>{`@keyframes blink { 50% { opacity: 0; } }`}</style>
    </section>
  );
}
