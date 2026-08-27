import { useState } from "react";
import { Search, Pin, Hash, Link2, Type, Image as ImageIcon, Code2, Clock, Star } from "lucide-react";
import { showcaseItems } from "../data/features";

export default function ProductShowcase() {
  const [filter, setFilter] = useState("All Items");
  const [selected, setSelected] = useState(0);

  const filters = ["All Items", "Pinned", "Links", "Text", "Images", "Code"];
  const filtered = showcaseItems.filter((it) => {
    if (filter === "All Items") return true;
    if (filter === "Pinned") return it.pinned;
    if (filter === "Links") return it.type === "link";
    if (filter === "Text") return it.type === "text";
    if (filter === "Images") return it.type === "image";
    if (filter === "Code") return it.type === "code";
    return true;
  });

  const typeIcon = (t) => {
    if (t === "code") return <Code2 size={14} />;
    if (t === "link") return <Link2 size={14} />;
    if (t === "image") return <ImageIcon size={14} />;
    return <Type size={14} />;
  };

  return (
    <section id="showcase" style={{ background: "#0a0a0f", paddingBlock: 80, overflow: "hidden" }}>
      <div className="container">
        <div style={{ maxWidth: 640, margin: "0 auto", textAlign: "center", marginBottom: 48 }}>
          <h2 style={{ fontSize: "clamp(30px, 5vw, 46px)", fontWeight: 700, letterSpacing: "-0.03em", lineHeight: 1, color: "white" }}>
            Your clipboard<br />
            <span style={{ background: "linear-gradient(135deg, #a78bfa 0%, #c084fc 60%, #f0abfc 100%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>finally has a memory.</span>
          </h2>
          <p style={{ marginTop: 14, fontSize: 15, color: "#a1a1aa", lineHeight: 1.6 }}>Everything you copy — text, links, images, code — organized and instantly searchable.</p>
        </div>

        {/* Window */}
        <div
          style={{
            maxWidth: 960,
            margin: "0 auto",
            background: "#14141c",
            borderRadius: 20,
            border: "1px solid rgba(255,255,255,0.08)",
            overflow: "hidden",
            boxShadow: "0 24px 80px rgba(0,0,0,0.5), 0 0 0 1px rgba(255,255,255,0.04)",
          }}
        >
          {/* Title bar */}
          <div style={{ display: "flex", alignItems: "center", gap: 12, padding: "14px 16px", borderBottom: "1px solid rgba(255,255,255,0.07)" }}>
            <div style={{ display: "flex", gap: 7 }}>
              <span style={{ width: 12, height: 12, borderRadius: 99, background: "#ff5f57", display: "block" }} />
              <span style={{ width: 12, height: 12, borderRadius: 99, background: "#ffbd2e", display: "block" }} />
              <span style={{ width: 12, height: 12, borderRadius: 99, background: "#28c840", display: "block" }} />
            </div>
            <span style={{ flex: 1, textAlign: "center", fontSize: 13, fontWeight: 600, color: "#a1a1aa" }}>Clipy</span>
            <span style={{ display: "inline-flex", alignItems: "center", gap: 6, background: "rgba(109,91,255,0.18)", border: "1px solid rgba(109,91,255,0.3)", color: "#a78bfa", padding: "4px 10px", borderRadius: 99, fontSize: 12, fontWeight: 600, fontFamily: "var(--font-mono)" }}>
              ⌘ ⇧ V
            </span>
          </div>

          <div style={{ display: "flex", minHeight: 420 }}>
            {/* Sidebar — hidden on mobile */}
            <div className="showcase-sidebar" style={{ width: 200, borderRight: "1px solid rgba(255,255,255,0.07)", padding: 16, display: "flex", flexDirection: "column", gap: 4, background: "#0f0f14" }}>
              <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", color: "#52525b", marginBottom: 8, marginTop: 4 }}>Library</div>
              {filters.map((f) => (
                <button
                  key={f}
                  onClick={() => setFilter(f)}
                  style={{
                    display: "flex", alignItems: "center", gap: 10,
                    padding: "8px 10px", borderRadius: 10, border: "none",
                    background: filter === f ? "rgba(109,91,255,0.18)" : "transparent",
                    color: filter === f ? "#a78bfa" : "#a1a1aa",
                    fontSize: 13.5, fontWeight: filter === f ? 600 : 500,
                    textAlign: "left", width: "100%", cursor: "pointer",
                  }}
                >
                  <span style={{ opacity: filter === f ? 1 : 0.6 }}>
                    {f === "All Items" ? <Hash size={14} /> : f === "Pinned" ? <Star size={14} /> : f === "Links" ? <Link2 size={14} /> : f === "Text" ? <Type size={14} /> : f === "Images" ? <ImageIcon size={14} /> : <Code2 size={14} />}
                  </span>
                  {f}
                  {f === "Pinned" && <span style={{ marginLeft: "auto", fontSize: 11, background: "rgba(255,255,255,0.08)", padding: "1px 6px", borderRadius: 99 }}>3</span>}
                </button>
              ))}

              <div style={{ marginTop: "auto", background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.06)", borderRadius: 12, padding: 12 }}>
                <div style={{ fontSize: 12, fontWeight: 600, color: "white" }}>Pro tip</div>
                <div style={{ fontSize: 12, color: "#a1a1aa", lineHeight: 1.5, marginTop: 4 }}>Press <span style={{ color: "white", fontFamily: "var(--font-mono)", fontSize: 11 }}>↵</span> to paste, <span style={{ color: "white", fontFamily: "var(--font-mono)", fontSize: 11 }}>⌘↵</span> to pin.</div>
              </div>
            </div>

            {/* Main */}
            <div style={{ flex: 1, minWidth: 0, display: "flex", flexDirection: "column" }}>
              {/* Search + filter pills */}
              <div style={{ padding: "14px 16px", borderBottom: "1px solid rgba(255,255,255,0.06)", display: "flex", flexDirection: "column", gap: 12 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 10, background: "#1c1c28", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 12, padding: "9px 12px" }}>
                  <Search size={14} style={{ color: "#71717b" }} />
                  <input
                    placeholder="Search your clipboard…"
                    aria-label="Search clipboard"
                    style={{ flex: 1, background: "transparent", border: "none", outline: "none", color: "white", fontSize: 13.5 }}
                  />
                  <span style={{ fontSize: 11, color: "#52525b", border: "1px solid rgba(255,255,255,0.1)", padding: "2px 6px", borderRadius: 6, fontFamily: "var(--font-mono)" }}>⌘K</span>
                </div>
                {/* mobile filter pills */}
                <div className="showcase-pills" style={{ display: "none", gap: 8, overflowX: "auto" }}>
                  {filters.map((f) => (
                    <button
                      key={f}
                      onClick={() => setFilter(f)}
                      style={{
                        fontSize: 12, fontWeight: 600, padding: "6px 12px", borderRadius: 99, whiteSpace: "nowrap",
                        background: filter === f ? "white" : "rgba(255,255,255,0.08)",
                        color: filter === f ? "#0a0a0f" : "#a1a1aa",
                        border: "none", cursor: "pointer",
                      }}
                    >
                      {f}
                    </button>
                  ))}
                </div>
              </div>

              {/* List */}
              <div style={{ flex: 1, overflowY: "auto", padding: 12, display: "flex", flexDirection: "column", gap: 8, maxHeight: 380 }}>
                {filtered.length === 0 ? (
                  <div style={{ textAlign: "center", padding: 32, color: "#52525b", fontSize: 13 }}>No items in this filter.</div>
                ) : filtered.map((it, i) => (
                  <button
                    key={it.title + i}
                    onClick={() => setSelected(i)}
                    style={{
                      display: "flex", alignItems: "center", gap: 12,
                      background: selected === i ? "rgba(109,91,255,0.14)" : "rgba(255,255,255,0.04)",
                      border: `1px solid ${selected === i ? "rgba(109,91,255,0.3)" : "rgba(255,255,255,0.06)"}`,
                      borderRadius: 12,
                      padding: "12px 14px",
                      textAlign: "left",
                      width: "100%",
                      cursor: "pointer",
                      transition: "all 0.15s",
                    }}
                  >
                    <span style={{
                      width: 32, height: 32, borderRadius: 8, display: "grid", placeItems: "center", flexShrink: 0,
                      background: selected === i ? "#6D5BFF" : "rgba(255,255,255,0.08)",
                      color: selected === i ? "white" : "#a1a1aa",
                    }}>
                      {typeIcon(it.type)}
                    </span>
                    <span style={{ flex: 1, minWidth: 0 }}>
                      <span style={{
                        display: "block", fontSize: 13, fontWeight: 600, color: "white",
                        whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis",
                        fontFamily: it.type === "code" ? "var(--font-mono)" : "var(--font-sans)",
                      }}>
                        {it.title}
                      </span>
                      <span style={{ display: "block", fontSize: 11.5, color: "#71717b", marginTop: 2, display: "flex", gap: 6, alignItems: "center" }}>
                        <Clock size={10} /> {it.time} · {it.app}
                      </span>
                    </span>
                    {it.pinned && <Pin size={12} style={{ color: "#a78bfa", flexShrink: 0 }} />}
                  </button>
                ))}
              </div>

              <div style={{ padding: "10px 16px", borderTop: "1px solid rgba(255,255,255,0.06)", display: "flex", justifyContent: "space-between", alignItems: "center", background: "rgba(255,255,255,0.02)" }}>
                <span style={{ fontSize: 11, color: "#52525b" }}>{filtered.length} items · {showcaseItems.length} total</span>
                <span style={{ fontSize: 11, color: "#52525b", display: "flex", gap: 8 }}>
                  <span><kbd style={{ background: "rgba(255,255,255,0.08)", padding: "1px 5px", borderRadius: 4, fontFamily: "var(--font-mono)" }}>↵</kbd> paste</span>
                  <span><kbd style={{ background: "rgba(255,255,255,0.08)", padding: "1px 5px", borderRadius: 4, fontFamily: "var(--font-mono)" }}>⌘↵</kbd> pin</span>
                </span>
              </div>
            </div>
          </div>
        </div>

        <div style={{ textAlign: "center", marginTop: 20 }}>
          <span style={{ display: "inline-flex", alignItems: "center", gap: 8, fontSize: 13, color: "#52525b" }}>
            <span style={{ width: 6, height: 6, borderRadius: 99, background: "#22c55e", boxShadow: "0 0 8px rgba(34,197,94,0.6)" }} />
            Live preview — try the filters and selection above
          </span>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .showcase-sidebar { display: none !important; }
          .showcase-pills { display: flex !important; }
        }
      `}</style>
    </section>
  );
}
