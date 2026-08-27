import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

function Logo({ size = 32 }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
      <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
        <rect width="32" height="32" rx="9" fill="#0A0A0F" />
        <rect x="8.5" y="7" width="15" height="18" rx="3" fill="white" opacity="0.96" />
        <rect x="8.5" y="7" width="15" height="5" rx="3" fill="#6D5BFF" />
        <rect x="8.5" y="10" width="15" height="3" rx="1" fill="#6D5BFF" opacity="0.9" />
        {/* clip top */}
        <rect x="11.5" y="4.5" width="9" height="6" rx="2" fill="white" stroke="#0A0A0F" strokeWidth="1.2" />
        <rect x="13.5" y="6.5" width="5" height="2" rx="1" fill="#0A0A0F" opacity="0.15" />
        {/* lines */}
        <rect x="11" y="14.5" width="10" height="1.6" rx="0.8" fill="#0A0A0F" opacity="0.12" />
        <rect x="11" y="17.2" width="8" height="1.6" rx="0.8" fill="#0A0A0F" opacity="0.09" />
        <rect x="11" y="19.9" width="9" height="1.6" rx="0.8" fill="#0A0A0F" opacity="0.09" />
        {/* sparkle */}
        <g transform="translate(21.5 21.5)">
          <path d="M0 -4 L1 -1 L4 0 L1 1 L0 4 L-1 1 L-4 0 L-1 -1 Z" fill="#6D5BFF" />
        </g>
      </svg>
      <span style={{ fontWeight: 700, fontSize: 18, letterSpacing: "-0.03em", color: "var(--fg)" }}>Clipy</span>
    </div>
  );
}

export default function Navbar({ onDownload }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  const navLinks = [
    { label: "Features", href: "#features" },
    { label: "How it works", href: "#showcase" },
    { label: "Privacy", href: "#privacy" },
  ];

  return (
    <header
      style={{
        position: "fixed",
        top: scrolled ? 12 : 0,
        left: 0,
        right: 0,
        zIndex: 50,
        transition: "all 0.3s cubic-bezier(0.16,1,0.3,1)",
        paddingInline: scrolled ? 16 : 0,
      }}
    >
      <nav
        style={{
          maxWidth: scrolled ? 1160 : 1280,
          margin: "0 auto",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          height: scrolled ? 56 : 64,
          paddingInline: scrolled ? 20 : 24,
          background: scrolled ? "rgba(255,255,255,0.84)" : "transparent",
          backdropFilter: scrolled ? "blur(20px) saturate(1.4)" : "none",
          WebkitBackdropFilter: scrolled ? "blur(20px) saturate(1.4)" : "none",
          border: scrolled ? "1px solid rgba(0,0,0,0.08)" : "1px solid transparent",
          borderRadius: scrolled ? 999 : 0,
          boxShadow: scrolled ? "0 8px 32px rgba(0,0,0,0.08), 0 2px 8px rgba(0,0,0,0.06)" : "none",
          transition: "all 0.3s cubic-bezier(0.16,1,0.3,1)",
        }}
      >
        <a href="#" aria-label="Clipy home" style={{ display: "flex", alignItems: "center" }}>
          <Logo size={scrolled ? 30 : 32} />
        </a>

        {/* Desktop links */}
        <div className="nav-links" style={{ display: "flex", alignItems: "center", gap: 28 }}>
          {navLinks.map((l) => (
            <a
              key={l.label}
              href={l.href}
              style={{ fontSize: 14, fontWeight: 500, color: "var(--fg-muted)", letterSpacing: "-0.01em" }}
              onMouseEnter={(e) => (e.target.style.color = "var(--fg)")}
              onMouseLeave={(e) => (e.target.style.color = "var(--fg-muted)")}
            >
              {l.label}
            </a>
          ))}
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <a
            href="#download"
            className="nav-cta-secondary"
            style={{
              fontSize: 14, fontWeight: 500, color: "var(--fg-muted)",
              padding: "8px 14px", borderRadius: 99, display: "inline-flex",
            }}
          >
            Download
          </a>
          <button
            onClick={onDownload}
            aria-label="Download Clipy for Mac"
            style={{
              background: "var(--fg)",
              color: "white",
              border: "none",
              borderRadius: 999,
              padding: "9px 18px",
              fontSize: 14,
              fontWeight: 600,
              letterSpacing: "-0.01em",
              display: "inline-flex",
              alignItems: "center",
              gap: 6,
              boxShadow: "0 4px 12px rgba(0,0,0,0.12)",
              transition: "all 0.18s",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.background = "#1a1a22")}
            onMouseLeave={(e) => (e.currentTarget.style.background = "var(--fg)")}
          >
            Download for Mac
          </button>

          {/* Hamburger */}
          <button
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen(!open)}
            className="hamburger"
            style={{
              display: "none",
              background: "var(--bg-muted)",
              border: "1px solid var(--border)",
              borderRadius: 10,
              width: 40, height: 40,
              alignItems: "center", justifyContent: "center",
            }}
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <div
        aria-hidden={!open}
        style={{
          display: open ? "block" : "none",
          position: "fixed",
          inset: 0,
          top: 64,
          background: "rgba(255,255,255,0.98)",
          backdropFilter: "blur(16px)",
          padding: 24,
          zIndex: 49,
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
          {navLinks.map((l) => (
            <a
              key={l.label}
              href={l.href}
              onClick={() => setOpen(false)}
              style={{ fontSize: 18, fontWeight: 500, padding: "14px 0", borderBottom: "1px solid var(--border-subtle)", color: "var(--fg)" }}
            >
              {l.label}
            </a>
          ))}
          <button
            onClick={() => { setOpen(false); onDownload(); }}
            style={{
              marginTop: 20,
              background: "var(--accent-gradient)",
              color: "white",
              border: "none",
              borderRadius: 999,
              padding: "14px 24px",
              fontSize: 16,
              fontWeight: 600,
              width: "100%",
            }}
          >
            Download for Mac
          </button>
          <p style={{ textAlign: "center", fontSize: 13, color: "var(--fg-subtle)", marginTop: 12 }}>Free · macOS 13+ · ~8 MB</p>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .nav-links, .nav-cta-secondary { display: none !important; }
          .hamburger { display: flex !important; }
        }
      `}</style>
    </header>
  );
}

export { Logo };
