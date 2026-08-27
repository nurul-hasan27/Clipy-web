import { useState, useEffect, useRef } from "react";
import { ArrowRight, Command, Sparkles, Search, Pin, Copy, Check } from "lucide-react";

function HeroMockup() {
  const [selected, setSelected] = useState(1);
  const [searchFocus, setSearchFocus] = useState(false);

  const cards = [
    { id: 1, text: "npm install react", sub: "Terminal · 2m ago", type: "code", color: "#6D5BFF" },
    { id: 2, text: "Meeting notes — August 27", sub: "Notes · 14m ago · 3 items", type: "text", color: "#0a0a0f" },
    { id: 3, text: "https://linear.app/features", sub: "Arc · 8m ago", type: "link", color: "#0ea5e9" },
    { id: 4, text: "Design inspiration", sub: "palette-2026.png · 2.4 MB", type: "image", color: "#ec4899" },
    { id: 5, text: "const response = await fetch('/api/clipboard')", sub: "VS Code · 31m ago", type: "code", color: "#10b981" },
  ];

  return (
    <div
      style={{
        background: "white",
        borderRadius: 20,
        border: "1px solid rgba(0,0,0,0.08)",
        boxShadow: "0 24px 64px rgba(0,0,0,0.12), 0 8px 24px rgba(0,0,0,0.08), 0 0 0 1px rgba(0,0,0,0.04)",
        overflow: "hidden",
        maxWidth: 640,
        width: "100%",
        margin: "0 auto",
      }}
    >
      {/* Title bar */}
      <div style={{ display: "flex", alignItems: "center", gap: 12, padding: "14px 16px", borderBottom: "1px solid #f4f4f5" }}>
        <div style={{ display: "flex", gap: 7 }}>
          <span style={{ width: 12, height: 12, borderRadius: 99, background: "#ff5f57", display: "block", border: "1px solid rgba(0,0,0,0.08)" }} />
          <span style={{ width: 12, height: 12, borderRadius: 99, background: "#ffbd2e", display: "block", border: "1px solid rgba(0,0,0,0.08)" }} />
          <span style={{ width: 12, height: 12, borderRadius: 99, background: "#28c840", display: "block", border: "1px solid rgba(0,0,0,0.08)" }} />
        </div>
        <div style={{ flex: 1, textAlign: "center", fontSize: 12.5, fontWeight: 600, color: "#71717b", letterSpacing: "-0.01em" }}>Clipy — Clipboard History</div>
        <div style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 11, color: "#a1a1aa", background: "#f4f4f5", padding: "4px 8px", borderRadius: 6, fontWeight: 500 }}>
          <span style={{ fontFamily: "var(--font-mono)", fontSize: 10 }}>⌘ ⇧ V</span>
        </div>
      </div>

      {/* Search */}
      <div style={{ padding: "14px 16px 0" }}>
        <div
          onClick={() => setSearchFocus(!searchFocus)}
          style={{
            display: "flex", alignItems: "center", gap: 10,
            background: searchFocus ? "white" : "#f9f9fb",
            border: `1.5px solid ${searchFocus ? "#6D5BFF" : "#e4e4e7"}`,
            borderRadius: 12,
            padding: "10px 14px",
            transition: "all 0.18s",
            cursor: "text",
            boxShadow: searchFocus ? "0 0 0 3px rgba(109,91,255,0.12)" : "none",
          }}
        >
          <Search size={16} style={{ color: searchFocus ? "#6D5BFF" : "#a1a1aa", flexShrink: 0 }} />
          <span style={{ fontSize: 14, color: searchFocus ? "#0a0a0f" : "#a1a1aa", flex: 1, textAlign: "left" }}>
            {searchFocus ? "npm install…" : "Search your clipboard"}
          </span>
          <span style={{ fontSize: 11, color: "#a1a1aa", background: "white", border: "1px solid #e4e4e7", padding: "2px 6px", borderRadius: 6, fontFamily: "var(--font-mono)" }}>⌘K</span>
        </div>
      </div>

      {/* Filter pills */}
      <div style={{ display: "flex", gap: 8, padding: "12px 16px 0", overflowX: "auto", scrollbarWidth: "none" }}>
        {["All", "Pinned", "Text", "Links", "Images", "Code"].map((f, i) => (
          <span
            key={f}
            style={{
              fontSize: 12.5, fontWeight: i === 0 ? 600 : 500,
              padding: "5px 12px", borderRadius: 99, whiteSpace: "nowrap",
              background: i === 0 ? "#0a0a0f" : "#f4f4f5",
              color: i === 0 ? "white" : "#71717b",
              border: i === 0 ? "1px solid #0a0a0f" : "1px solid transparent",
            }}
          >
            {f}
          </span>
        ))}
      </div>

      {/* Cards */}
      <div style={{ padding: 16, display: "flex", flexDirection: "column", gap: 10 }}>
        {cards.map((c) => (
          <button
            key={c.id}
            onClick={() => setSelected(c.id)}
            style={{
              display: "flex", alignItems: "flex-start", gap: 12,
              textAlign: "left",
              background: selected === c.id ? "#f5f3ff" : "white",
              border: `1.5px solid ${selected === c.id ? "#ddd6fe" : "#f4f4f5"}`,
              borderRadius: 14,
              padding: 14,
              width: "100%",
              transition: "all 0.18s",
              cursor: "pointer",
              transform: selected === c.id ? "scale(1.01)" : "scale(1)",
              boxShadow: selected === c.id ? "0 4px 16px rgba(109,91,255,0.12)" : "none",
            }}
            onMouseEnter={(e) => { if (selected !== c.id) e.currentTarget.style.borderColor = "#e4e4e7"; }}
            onMouseLeave={(e) => { if (selected !== c.id) e.currentTarget.style.borderColor = "#f4f4f5"; }}
          >
            <span
              style={{
                width: 32, height: 32, borderRadius: 9, display: "grid", placeItems: "center", flexShrink: 0,
                background: selected === c.id ? c.color : "#f4f4f5",
                color: selected === c.id ? "white" : "#71717b",
                transition: "all 0.18s",
                fontSize: 14,
              }}
            >
              {c.type === "code" ? "⌁" : c.type === "link" ? "↗" : c.type === "image" ? "◐" : "≡"}
            </span>
            <span style={{ flex: 1, minWidth: 0 }}>
              <span style={{
                display: "block", fontSize: 13.5, fontWeight: 600, letterSpacing: "-0.01em",
                color: selected === c.id ? "#0a0a0f" : "#18181b",
                whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis",
                fontFamily: c.type === "code" ? "var(--font-mono)" : "var(--font-sans)",
              }}>
                {c.text}
              </span>
              <span style={{ display: "block", fontSize: 12, color: "#a1a1aa", marginTop: 2 }}>{c.sub}</span>
            </span>
            <span style={{ display: "flex", alignItems: "center", gap: 6, flexShrink: 0 }}>
              {c.id === 1 && <Pin size={12} style={{ color: "#6D5BFF" }} />}
              {selected === c.id && <span style={{ width: 20, height: 20, borderRadius: 99, background: "#6D5BFF", display: "grid", placeItems: "center" }}><Check size={11} color="white" /></span>}
            </span>
          </button>
        ))}
      </div>

      {/* Footer hint */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "10px 16px", borderTop: "1px solid #f4f4f5", background: "#fafafb" }}>
        <span style={{ fontSize: 11.5, color: "#a1a1aa", display: "flex", alignItems: "center", gap: 6 }}>
          <kbd style={{ background: "white", border: "1px solid #e4e4e7", borderBottomWidth: 2, padding: "1px 6px", borderRadius: 5, fontFamily: "var(--font-mono)", fontSize: 11 }}>↵</kbd> to paste
          <span style={{ marginInline: 4, opacity: 0.4 }}>·</span>
          <kbd style={{ background: "white", border: "1px solid #e4e4e7", borderBottomWidth: 2, padding: "1px 6px", borderRadius: 5, fontFamily: "var(--font-mono)", fontSize: 11 }}>⌘↵</kbd> to pin
        </span>
        <span style={{ fontSize: 11, color: "#a1a1aa" }}>5 of 127 items</span>
      </div>
    </div>
  );
}

export default function Hero({ onDownload }) {
  const [downloading, setDownloading] = useState(false);
  const ref = useRef(null);
  const [parallax, setParallax] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const onMove = (e) => {
      const rect = el.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      setParallax({ x: (e.clientX - cx) / 40, y: (e.clientY - cy) / 40 });
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  const handleDownload = () => {
    setDownloading(true);
    onDownload();
    setTimeout(() => setDownloading(false), 1800);
  };

  return (
    <section style={{ paddingTop: 96, paddingBottom: 48, overflow: "hidden", position: "relative" }}>
      {/* subtle gradient bg */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute", inset: 0, pointerEvents: "none",
          background: "radial-gradient(900px 600px at 50% -10%, rgba(109,91,255,0.08) 0%, transparent 60%), radial-gradient(700px 500px at 90% 30%, rgba(192,132,252,0.06) 0%, transparent 55%)",
        }}
      />

      <div className="container" style={{ position: "relative" }}>
        {/* Eyebrow */}
        <div style={{ display: "flex", justifyContent: "center", marginBottom: 28 }}>
          <span
            style={{
              display: "inline-flex", alignItems: "center", gap: 8,
              background: "white", border: "1px solid #e4e4e7", borderRadius: 999,
              padding: "6px 14px 6px 6px",
              boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
              fontSize: 13, fontWeight: 500, color: "#52525b", letterSpacing: "-0.01em",
            }}
          >
            <span style={{ background: "var(--accent-gradient)", color: "white", padding: "3px 9px", borderRadius: 999, fontSize: 11, fontWeight: 700, letterSpacing: "0.04em", textTransform: "uppercase" }}>New</span>
            Clipy 2.0 — now with instant search
            <ArrowRight size={14} style={{ color: "#a1a1aa" }} />
          </span>
        </div>

        {/* Headline */}
        <h1
          style={{
            fontSize: "clamp(42px, 7vw, 84px)",
            fontWeight: 700,
            lineHeight: 0.95,
            letterSpacing: "-0.04em",
            textAlign: "center",
            color: "#0a0a0f",
          }}
        >
          Everything you copy.
          <br />
          <span
            style={{
              background: "var(--accent-gradient)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            Nothing forgotten.
          </span>
        </h1>

        <p
          style={{
            maxWidth: 560,
            margin: "20px auto 0",
            textAlign: "center",
            fontSize: "clamp(16px, 2vw, 18px)",
            lineHeight: 1.6,
            color: "#71717b",
            letterSpacing: "-0.01em",
          }}
        >
          Clipy keeps your clipboard history beautifully organized, so the thing you copied five minutes ago — or five days ago — is always within reach.
        </p>

        {/* CTAs */}
        <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap", marginTop: 32 }}>
          <button
            onClick={handleDownload}
            style={{
              background: downloading ? "#1a1a22" : "var(--fg)",
              color: "white",
              border: "none",
              borderRadius: 999,
              padding: "14px 24px",
              fontSize: 15,
              fontWeight: 600,
              letterSpacing: "-0.01em",
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              boxShadow: "0 8px 24px rgba(0,0,0,0.16)",
              transition: "all 0.2s",
              minWidth: 184,
              justifyContent: "center",
            }}
          >
            {downloading ? "Downloading…" : "Download Clipy"}
            {!downloading && <ArrowRight size={16} />}
          </button>
          <a
            href="#features"
            style={{
              background: "white",
              color: "#0a0a0f",
              border: "1px solid #e4e4e7",
              borderRadius: 999,
              padding: "14px 24px",
              fontSize: 15,
              fontWeight: 600,
              letterSpacing: "-0.01em",
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
            }}
          >
            See how it works
          </a>
        </div>

        <p style={{ textAlign: "center", fontSize: 13, color: "#a1a1aa", marginTop: 14, letterSpacing: "-0.01em" }}>
          Free download · macOS 13+ · Lightweight · Private
        </p>

        {/* Mockup */}
        <div
          ref={ref}
          style={{
            marginTop: 56,
            transform: `translate3d(${parallax.x}px, ${parallax.y}px, 0)`,
            transition: "transform 0.6s cubic-bezier(0.16,1,0.3,1)",
          }}
        >
          {/* Glow behind */}
          <div
            aria-hidden="true"
            style={{
              position: "absolute",
              left: "50%",
              top: "55%",
              transform: "translate(-50%, -50%)",
              width: "90%",
              maxWidth: 720,
              height: 420,
              background: "radial-gradient(ellipse at center, rgba(109,91,255,0.14) 0%, rgba(167,139,250,0.08) 35%, transparent 70%)",
              filter: "blur(24px)",
              pointerEvents: "none",
            }}
          />
          <div style={{ position: "relative" }}>
            <HeroMockup />
          </div>
        </div>

        {/* Floating badges - desktop only */}
        <div className="hero-badges" style={{ position: "relative", height: 0 }}>
          <div
            style={{
              position: "absolute", left: "2%", top: -320,
              background: "white", border: "1px solid #e4e4e7", borderRadius: 14,
              padding: "10px 14px", boxShadow: "0 8px 24px rgba(0,0,0,0.08)",
              display: "flex", alignItems: "center", gap: 10, transform: "rotate(-2deg)",
            }}
          >
            <span style={{ width: 28, height: 28, borderRadius: 8, background: "#f5f3ff", display: "grid", placeItems: "center", color: "#6D5BFF" }}><Copy size={14} /></span>
            <span>
              <span style={{ display: "block", fontSize: 12, fontWeight: 700, color: "#0a0a0f" }}>127 items saved</span>
              <span style={{ display: "block", fontSize: 11, color: "#a1a1aa" }}>this week</span>
            </span>
          </div>
          <div
            style={{
              position: "absolute", right: "3%", top: -260,
              background: "#0a0a0f", color: "white", borderRadius: 14,
              padding: "10px 14px", boxShadow: "0 12px 32px rgba(0,0,0,0.18)",
              display: "flex", alignItems: "center", gap: 10, transform: "rotate(1.5deg)",
            }}
          >
            <span style={{ width: 28, height: 28, borderRadius: 8, background: "rgba(255,255,255,0.12)", display: "grid", placeItems: "center" }}><Command size={14} /></span>
            <span>
              <span style={{ display: "block", fontSize: 12, fontWeight: 600 }}>⌘ ⇧ V</span>
              <span style={{ display: "block", fontSize: 11, color: "#a1a1aa" }}>to open Clipy</span>
            </span>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 1100px) {
          .hero-badges { display: none; }
        }
      `}</style>
    </section>
  );
}
