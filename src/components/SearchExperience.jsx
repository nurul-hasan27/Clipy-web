import { useState, useMemo, useRef, useEffect } from "react";
import { Search, X } from "lucide-react";
import { searchDemoItems } from "../data/features";

export default function SearchExperience() {
  const [query, setQuery] = useState("");
  const inputRef = useRef(null);

  const results = useMemo(() => {
    if (!query.trim()) return searchDemoItems.slice(0, 4);
    const q = query.toLowerCase();
    return searchDemoItems.filter((it) => it.text.toLowerCase().includes(q));
  }, [query]);

  // demo typing animation on mount
  const [demoTyping, setDemoTyping] = useState(false);
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;
    const t = setTimeout(() => {
      setDemoTyping(true);
      let cur = "";
      const target = "react";
      let i = 0;
      const id = setInterval(() => {
        cur += target[i];
        setQuery(cur);
        i++;
        if (i >= target.length) {
          clearInterval(id);
          setTimeout(() => { setQuery(""); setDemoTyping(false); }, 1800);
        }
      }, 180);
      return () => clearInterval(id);
    }, 1200);
    return () => clearTimeout(t);
  }, []);

  return (
    <section style={{ paddingBlock: 80, background: "var(--bg-subtle)", borderTop: "1px solid var(--border-subtle)", borderBottom: "1px solid var(--border-subtle)" }}>
      <div className="container">
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1.05fr", gap: 48, alignItems: "center" }} className="search-grid">
          <div>
            <p style={{ fontSize: 12, fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", color: "#6D5BFF" }}>Instant search</p>
            <h2 style={{ fontSize: "clamp(28px, 4vw, 40px)", fontWeight: 700, letterSpacing: "-0.03em", lineHeight: 1, marginTop: 12, color: "var(--fg)" }}>
              Remember what you copied.<br />
              <span style={{ color: "var(--fg-muted)", fontWeight: 500 }}>Not where you copied it.</span>
            </h2>
            <p style={{ marginTop: 14, fontSize: 15.5, lineHeight: 1.6, color: "var(--fg-muted)", maxWidth: 440 }}>
              Type a word, a fragment, a half-remembered phrase — Clipy finds it. No folders, no tags, no organizing required.
            </p>
            <div style={{ marginTop: 20, display: "flex", flexWrap: "wrap", gap: 8 }}>
              {["react", "meeting", "npm"].map((chip) => (
                <button
                  key={chip}
                  onClick={() => setQuery(chip)}
                  style={{
                    fontSize: 13, fontWeight: 600,
                    padding: "6px 14px", borderRadius: 999,
                    background: query === chip ? "#0a0a0f" : "white",
                    color: query === chip ? "white" : "var(--fg-muted)",
                    border: `1px solid ${query === chip ? "#0a0a0f" : "var(--border)"}`,
                    cursor: "pointer",
                  }}
                >
                  Try “{chip}”
                </button>
              ))}
              {query && (
                <button
                  onClick={() => setQuery("")}
                  style={{ fontSize: 13, fontWeight: 500, padding: "6px 14px", borderRadius: 999, background: "transparent", color: "var(--fg-subtle)", border: "1px solid transparent", cursor: "pointer", display: "inline-flex", alignItems: "center", gap: 4 }}
                >
                  <X size={12} /> Clear
                </button>
              )}
            </div>
          </div>

          {/* Interactive demo */}
          <div
            style={{
              background: "white",
              border: "1px solid var(--border)",
              borderRadius: 20,
              boxShadow: "0 12px 40px rgba(0,0,0,0.08)",
              overflow: "hidden",
            }}
          >
            <div style={{ padding: 20, borderBottom: "1px solid var(--border-subtle)" }}>
              <div
                style={{
                  display: "flex", alignItems: "center", gap: 10,
                  background: "var(--bg-subtle)",
                  border: `1.5px solid ${query ? "#6D5BFF" : "var(--border)"}`,
                  borderRadius: 12,
                  padding: "12px 14px",
                  boxShadow: query ? "0 0 0 3px rgba(109,91,255,0.12)" : "none",
                  transition: "all 0.18s",
                }}
              >
                <Search size={16} style={{ color: query ? "#6D5BFF" : "#a1a1aa", flexShrink: 0 }} />
                <input
                  ref={inputRef}
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search your clipboard…"
                  aria-label="Search clipboard history"
                  style={{
                    flex: 1, background: "transparent", border: "none", outline: "none",
                    fontSize: 14.5, color: "var(--fg)",
                  }}
                />
                {query && (
                  <button
                    onClick={() => setQuery("")}
                    aria-label="Clear search"
                    style={{ background: "#f4f4f5", border: "none", borderRadius: 99, width: 22, height: 22, display: "grid", placeItems: "center", color: "#71717b", cursor: "pointer" }}
                  >
                    <X size={12} />
                  </button>
                )}
              </div>
              <div style={{ display: "flex", gap: 6, marginTop: 10 }}>
                <span style={{ fontSize: 11, color: "var(--fg-subtle)", background: "var(--bg-muted)", padding: "3px 8px", borderRadius: 99 }}>{results.length} results</span>
                {query && <span style={{ fontSize: 11, color: "#6D5BFF", background: "#f5f3ff", padding: "3px 8px", borderRadius: 99, fontWeight: 600 }}>for “{query}”</span>}
              </div>
            </div>

            <div style={{ padding: 12, display: "flex", flexDirection: "column", gap: 8, minHeight: 220 }}>
              {results.length === 0 ? (
                <div style={{ textAlign: "center", padding: "32px 16px", color: "var(--fg-subtle)" }}>
                  <div style={{ fontSize: 14, fontWeight: 600, color: "var(--fg-muted)" }}>No matches for “{query}”</div>
                  <div style={{ fontSize: 13, marginTop: 4 }}>Try “react”, “npm”, or “meeting”.</div>
                </div>
              ) : results.map((it, i) => (
                <div
                  key={it.id}
                  style={{
                    display: "flex", alignItems: "center", gap: 12,
                    background: i === 0 && query ? "#f5f3ff" : "white",
                    border: `1px solid ${i === 0 && query ? "#ddd6fe" : "var(--border-subtle)"}`,
                    borderRadius: 12,
                    padding: "12px 14px",
                    animation: `slideIn 0.3s ease ${i * 0.04}s both`,
                  }}
                >
                  <span style={{
                    fontSize: 10, fontWeight: 700, letterSpacing: "0.06em", textTransform: "uppercase",
                    background: i === 0 && query ? "#6D5BFF" : "#f4f4f5",
                    color: i === 0 && query ? "white" : "#71717b",
                    padding: "3px 7px", borderRadius: 6, flexShrink: 0,
                  }}>
                    {it.type}
                  </span>
                  <span style={{ flex: 1, fontSize: 13.5, fontWeight: 500, color: "var(--fg)", fontFamily: it.type === "Command" || it.type === "Code" ? "var(--font-mono)" : "var(--font-sans)" }}>
                    {(() => {
                      if (!query.trim()) return it.text;
                      const idx = it.text.toLowerCase().indexOf(query.toLowerCase());
                      if (idx === -1) return it.text;
                      return (
                        <>
                          {it.text.slice(0, idx)}
                          <mark style={{ background: "#ede9ff", color: "#6D5BFF", padding: "1px 2px", borderRadius: 4, fontWeight: 700 }}>{it.text.slice(idx, idx + query.length)}</mark>
                          {it.text.slice(idx + query.length)}
                        </>
                      );
                    })()}
                  </span>
                  <span style={{ fontSize: 11, color: "var(--fg-subtle)", flexShrink: 0 }}>{it.time}</span>
                </div>
              ))}
            </div>

            <div style={{ padding: "10px 16px", borderTop: "1px solid var(--border-subtle)", background: "var(--bg-subtle)", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span style={{ fontSize: 11, color: "var(--fg-subtle)" }}>Interactive demo — type to filter</span>
              <span style={{ fontSize: 11, color: "var(--fg-subtle)", fontFamily: "var(--font-mono)" }}>{searchDemoItems.length} items indexed</span>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes slideIn { from { opacity:0; transform: translateY(6px); } to { opacity:1; transform: translateY(0); } }
        @media (max-width: 860px) {
          .search-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}
