import { ArrowRight, Apple, ShieldCheck, Zap, HardDrive } from "lucide-react";
import { useState } from "react";

export default function DownloadCTA({ onDownload }) {
  const [state, setState] = useState("idle");

  const handle = () => {
    setState("downloading");
    onDownload();
    setTimeout(() => setState("started"), 900);
    setTimeout(() => setState("idle"), 3000);
  };

  return (
    <section id="download" style={{ paddingBlock: 80, background: "#0a0a0f", position: "relative", overflow: "hidden" }}>
      {/* glow */}
      <div aria-hidden="true" style={{ position: "absolute", inset: 0, background: "radial-gradient(700px 500px at 50% 0%, rgba(109,91,255,0.18) 0%, transparent 60%), radial-gradient(600px 400px at 90% 90%, rgba(192,132,252,0.1) 0%, transparent 60%)", pointerEvents: "none" }} />

      <div className="container" style={{ position: "relative", textAlign: "center" }}>
        <div style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.1)", color: "#a1a1aa", padding: "6px 14px", borderRadius: 999, fontSize: 12, fontWeight: 600 }}>
          <span style={{ width: 6, height: 6, borderRadius: 99, background: "#22c55e", boxShadow: "0 0 8px rgba(34,197,94,0.6)" }} />
          Ready to install · No account required
        </div>

        <h2 style={{ fontSize: "clamp(30px, 5vw, 48px)", fontWeight: 700, letterSpacing: "-0.03em", lineHeight: 1, marginTop: 20, color: "white" }}>
          Your clipboard<br />
          deserves a memory.
        </h2>
        <p style={{ marginTop: 14, fontSize: 16, color: "#a1a1aa", maxWidth: 480, marginInline: "auto", lineHeight: 1.6 }}>
          Download Clipy and stop losing the things you copy. Free during the demo period.
        </p>

        <div style={{ marginTop: 28, display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
          <button
            onClick={handle}
            style={{
              background: state === "idle" ? "white" : "#e4e4e7",
              color: "#0a0a0f",
              border: "none",
              borderRadius: 999,
              padding: "14px 26px",
              fontSize: 15,
              fontWeight: 700,
              letterSpacing: "-0.01em",
              display: "inline-flex",
              alignItems: "center",
              gap: 10,
              boxShadow: "0 8px 24px rgba(0,0,0,0.3)",
              cursor: "pointer",
              minWidth: 220,
              justifyContent: "center",
              transition: "all 0.2s",
            }}
          >
            <Apple size={18} />
            {state === "idle" && "Download Clipy for Mac"}
            {state === "downloading" && "Downloading…"}
            {state === "started" && "Download started ✓"}
            {state === "idle" && <ArrowRight size={16} />}
          </button>
        </div>

        <p style={{ marginTop: 12, fontSize: 13, color: "#71717b" }}>It's just a DMG. No ceremony.</p>

        <div style={{ marginTop: 28, display: "flex", gap: 10, justifyContent: "center", flexWrap: "wrap" }}>
          {[
            { Icon: Apple, label: "macOS 13+" },
            { Icon: HardDrive, label: "~8 MB" },
            { Icon: Zap, label: "Apple Silicon & Intel" },
            { Icon: ShieldCheck, label: "Private by design" },
          ].map((b) => (
            <span key={b.label} style={{ display: "inline-flex", alignItems: "center", gap: 6, background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.08)", color: "#a1a1aa", padding: "6px 12px", borderRadius: 999, fontSize: 12, fontWeight: 500 }}>
              <b.Icon size={12} /> {b.label}
            </span>
          ))}
        </div>

        {/* Mobile notice */}
        <p className="mobile-notice" style={{ display: "none", marginTop: 20, fontSize: 12, color: "#71717b", background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.08)", padding: "10px 14px", borderRadius: 12, maxWidth: 420, marginInline: "auto" }}>
          Clipy is built for Mac. Open this page on your Mac to download it.
        </p>
      </div>

      <style>{`
        @media (max-width: 640px) {
          .mobile-notice { display: block !important; }
        }
      `}</style>
    </section>
  );
}
