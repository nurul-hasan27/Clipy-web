import { useEffect, useRef, useState } from "react";
import { Search, Pin, Layers, Sparkles } from "lucide-react";

function useReveal() {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVisible(true); }, { threshold: 0.2 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return [ref, visible];
}

function StackVisual() {
  return (
    <div style={{ position: "relative", height: 280, display: "grid", placeItems: "center" }}>
      {[0, 1, 2, 3].map((i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            width: 200, height: 56,
            background: i === 3 ? "white" : i === 2 ? "#f5f3ff" : i === 1 ? "#fafafb" : "#f4f4f5",
            border: `1px solid ${i === 3 ? "#e4e4e7" : "#f4f4f5"}`,
            borderRadius: 14,
            boxShadow: i === 3 ? "0 8px 24px rgba(0,0,0,0.08)" : "none",
            display: "flex", alignItems: "center", gap: 10, padding: "0 14px",
            transform: `translateY(${i * -14}px) rotate(${i === 3 ? 0 : (i - 1.5) * 1.2}deg) scale(${1 - i * 0.03})`,
            zIndex: 4 - i,
          }}
        >
          <span style={{ width: 32, height: 32, borderRadius: 9, background: i === 3 ? "#6D5BFF" : "#e4e4e7", display: "grid", placeItems: "center", color: i === 3 ? "white" : "#71717b", fontSize: 12 }}>{i === 3 ? "✓" : "≡"}</span>
          <span style={{ flex: 1 }}>
            <span style={{ display: "block", height: 8, width: i === 3 ? 120 : 100 - i * 8, background: i === 3 ? "#18181b" : "#d4d4d8", borderRadius: 99, opacity: i === 3 ? 1 : 0.6 }} />
            <span style={{ display: "block", height: 6, width: 70, background: "#e4e4e7", borderRadius: 99, marginTop: 6 }} />
          </span>
          {i === 3 && <span style={{ fontSize: 10, fontWeight: 700, color: "#6D5BFF", background: "#ede9ff", padding: "3px 8px", borderRadius: 99 }}>NEW</span>}
        </div>
      ))}
    </div>
  );
}

function SearchVisual() {
  const [q, setQ] = useState("");
  const examples = ["react", "npm", "meeting", ""];
  const [idx, setIdx] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setIdx((i) => (i + 1) % examples.length), 2200);
    return () => clearInterval(id);
  }, []);
  const display = examples[idx];
  return (
    <div style={{ padding: 20 }}>
      <div style={{ background: "white", border: "1.5px solid #e4e4e7", borderRadius: 14, padding: "10px 14px", display: "flex", alignItems: "center", gap: 10, boxShadow: "0 4px 16px rgba(0,0,0,0.06)" }}>
        <Search size={16} style={{ color: "#6D5BFF" }} />
        <span style={{ fontSize: 14, color: display ? "#0a0a0f" : "#a1a1aa", minHeight: 20, display: "inline-flex", alignItems: "center" }}>
          {display || "Search your clipboard…"}
          <span style={{ width: 2, height: 16, background: "#6D5BFF", marginLeft: 2, animation: "blink 1s step-end infinite" }} />
        </span>
      </div>
      <div style={{ marginTop: 12, display: "flex", flexDirection: "column", gap: 8 }}>
        {(display === "react" ? ["npm install react", "React component — Button.tsx", "React deployment notes"] : display === "npm" ? ["npm install react", "npm run dev"] : display === "meeting" ? ["Meeting notes — Aug 27"] : ["npm install react", "Meeting notes — Aug 27", "https://linear.app"]).map((t) => (
          <div key={t} style={{ background: "white", border: "1px solid #f4f4f5", borderRadius: 10, padding: "10px 12px", fontSize: 13, fontWeight: 500, color: "#18181b", fontFamily: t.startsWith("npm") ? "var(--font-mono)" : "var(--font-sans)" }}>{t}</div>
        ))}
      </div>
      <style>{`@keyframes blink { 50% { opacity: 0; } }`}</style>
    </div>
  );
}

function PinnedVisual() {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, padding: 20 }}>
      {[
        { label: "Pinned", value: "github.com/clipy/app", icon: "📌" },
        { label: "Pinned", value: "npm run dev", icon: "▶" },
        { label: "Pinned", value: "hello@clipy.app", icon: "✉" },
        { label: "Pinned", value: "const app = express()", icon: "⌁" },
      ].map((c) => (
        <div key={c.value} style={{ background: "white", border: "1px solid #e4e4e7", borderRadius: 14, padding: 14, position: "relative", overflow: "hidden" }}>
          <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 3, background: "var(--accent-gradient)" }} />
          <div style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 11, fontWeight: 700, letterSpacing: "0.06em", textTransform: "uppercase", color: "#6D5BFF" }}>
            <Pin size={10} /> PINNED
          </div>
          <div style={{ marginTop: 8, width: 28, height: 28, borderRadius: 8, background: "#f5f3ff", display: "grid", placeItems: "center", color: "#6D5BFF", fontSize: 13 }}>{c.icon}</div>
          <div style={{ marginTop: 8, fontSize: 12.5, fontWeight: 600, color: "#0a0a0f", wordBreak: "break-all", fontFamily: c.value.includes("const") ? "var(--font-mono)" : "var(--font-sans)" }}>{c.value}</div>
        </div>
      ))}
    </div>
  );
}

function WorkflowVisual() {
  return (
    <div style={{ padding: 20, display: "flex", flexDirection: "column", gap: 10 }}>
      {[
        { k: "Code", v: "const res = await fetch('/api')", c: "#10b981" },
        { k: "Link", v: "figma.com/file/rebrand-2026", c: "#0ea5e9" },
        { k: "Text", v: "Q4 planning — key results", c: "#f59e0b" },
        { k: "Image", v: "Screenshot 2026-08-27.png", c: "#ec4899" },
      ].map((r) => (
        <div key={r.k} style={{ display: "flex", alignItems: "center", gap: 12, background: "white", border: "1px solid #f4f4f5", borderRadius: 12, padding: "12px 14px" }}>
          <span style={{ width: 36, height: 36, borderRadius: 10, background: `${r.c}18`, color: r.c, display: "grid", placeItems: "center", fontSize: 12, fontWeight: 700, border: `1px solid ${r.c}22` }}>{r.k[0]}</span>
          <span style={{ flex: 1 }}>
            <span style={{ display: "block", fontSize: 11, fontWeight: 700, letterSpacing: "0.06em", textTransform: "uppercase", color: r.c }}>{r.k}</span>
            <span style={{ display: "block", fontSize: 13, fontWeight: 500, color: "#18181b", fontFamily: r.k === "Code" ? "var(--font-mono)" : "var(--font-sans)", marginTop: 2 }}>{r.v}</span>
          </span>
          <span style={{ fontSize: 11, color: "#a1a1aa" }}>⌘1</span>
        </div>
      ))}
    </div>
  );
}

const featureDefs = [
  { id: "history", title: "Never lose\nsomething you copied.", desc: "Clipy automatically keeps your clipboard history so copying something new never destroys something important.", Visual: StackVisual },
  { id: "search", title: "Find it\nin seconds.", desc: "Search through your clipboard history instead of trying to remember where you originally copied something.", Visual: SearchVisual },
  { id: "pin", title: "Keep your\nessentials close.", desc: "Pin frequently reused snippets, links, commands, addresses and notes.", Visual: PinnedVisual },
  { id: "workflow", title: "Designed for\nyour workflow.", desc: "Whether you're coding, writing, designing or researching, Clipy keeps the things you copy one shortcut away.", Visual: WorkflowVisual },
];

function FeatureCard({ title, desc, Visual, index }) {
  const [ref, visible] = useReveal();
  return (
    <div
      ref={ref}
      className={`reveal ${visible ? "in-view" : ""}`}
      style={{
        background: "var(--bg-subtle)",
        border: "1px solid var(--border)",
        borderRadius: 24,
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
        transitionDelay: `${index * 0.08}s`,
      }}
    >
      <div style={{ flex: 1, minHeight: 300, background: "white", borderBottom: "1px solid var(--border-subtle)", display: "grid", placeItems: "stretch" }}>
        <Visual />
      </div>
      <div style={{ padding: 28 }}>
        <h3 style={{ fontSize: 22, fontWeight: 700, lineHeight: 1.2, letterSpacing: "-0.02em", whiteSpace: "pre-line", color: "var(--fg)" }}>{title}</h3>
        <p style={{ marginTop: 10, fontSize: 14.5, lineHeight: 1.6, color: "var(--fg-muted)", maxWidth: 340 }}>{desc}</p>
      </div>
    </div>
  );
}

export default function FeatureSection() {
  return (
    <section id="features" style={{ paddingBlock: 80, background: "white" }}>
      <div className="container">
        <div style={{ maxWidth: 640, margin: "0 auto", textAlign: "center", marginBottom: 48 }}>
          <p style={{ fontSize: 12, fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", color: "#6D5BFF" }}>Capabilities</p>
          <h2 style={{ fontSize: "clamp(32px, 5vw, 48px)", fontWeight: 700, letterSpacing: "-0.03em", lineHeight: 0.95, marginTop: 12, color: "var(--fg)" }}>
            More than a<br />clipboard.
          </h2>
          <p style={{ marginTop: 14, fontSize: 16, color: "var(--fg-muted)", lineHeight: 1.6 }}>Four essential tools that turn every copy into something you can actually find again.</p>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 20 }}>
          {featureDefs.map((f, i) => (
            <FeatureCard key={f.id} title={f.title} desc={f.desc} Visual={f.Visual} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
