import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

function Logo({ size = 28 }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 9 }}>
      <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
        <rect width="32" height="32" rx="8" fill="#1d1d1f" />
        <rect x="8.5" y="7" width="15" height="18" rx="3" fill="white" opacity="0.96" />
        <rect x="8.5" y="7" width="15" height="5" rx="3" fill="#0071e3" />
        <rect x="8.5" y="10" width="15" height="3" rx="1" fill="#0071e3" opacity="0.9" />
        <rect x="11.5" y="4.5" width="9" height="6" rx="2" fill="white" stroke="#1d1d1f" strokeWidth="1.2" />
        <rect x="13.5" y="6.5" width="5" height="2" rx="1" fill="#1d1d1f" opacity="0.14" />
        <rect x="11" y="14.5" width="10" height="1.5" rx="0.8" fill="#1d1d1f" opacity="0.11" />
        <rect x="11" y="17" width="8" height="1.5" rx="0.8" fill="#1d1d1f" opacity="0.08" />
        <rect x="11" y="19.5" width="9" height="1.5" rx="0.8" fill="#1d1d1f" opacity="0.08" />
        <g transform="translate(21.5 21.5)">
          <path d="M0 -4 L1 -1 L4 0 L1 1 L0 4 L-1 1 L-4 0 L-1 -1 Z" fill="#0071e3" />
        </g>
      </svg>
      <span
        style={{
          fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Display", sans-serif',
          fontWeight: 600,
          fontSize: 19,
          letterSpacing: "-0.03em",
          color: "#1d1d1f",
        }}
      >
        Clipy
      </span>
    </div>
  );
}

export default function Navbar({ onDownload }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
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
        top: 0,
        left: 0,
        right: 0,
        zIndex: 50,
        transition: "all 0.22s ease",
      }}
    >
      <nav
        aria-label="Primary"
        style={{
          maxWidth: 1280,
          margin: "0 auto",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          height: 44,
          paddingInline: 22,
          background: scrolled ? "rgba(251,251,253,0.82)" : "rgba(251,251,253,0.6)",
          backdropFilter: "saturate(180%) blur(20px)",
          WebkitBackdropFilter: "saturate(180%) blur(20px)",
          borderBottom: scrolled ? "1px solid rgba(0,0,0,0.08)" : "1px solid rgba(0,0,0,0.04)",
          transition: "all 0.22s ease",
        }}
      >
        <a href="#" aria-label="Clipy home" style={{ display: "flex", alignItems: "center", height: 44 }}>
          <Logo size={28} />
        </a>

        <div className="nav-links" style={{ display: "flex", alignItems: "center", gap: 28 }}>
          {navLinks.map((l) => (
            <a
              key={l.label}
              href={l.href}
              style={{
                fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif',
                fontSize: 12,
                fontWeight: 400,
                color: "#1d1d1f",
                opacity: 0.8,
                letterSpacing: "-0.01em",
                padding: "6px 0",
                transition: "opacity 0.15s",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.opacity = "1")}
              onMouseLeave={(e) => (e.currentTarget.style.opacity = "0.8")}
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
              fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif',
              fontSize: 12,
              fontWeight: 400,
              color: "#1d1d1f",
              opacity: 0.8,
              padding: "4px 8px",
              display: "inline-flex",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.opacity = "1")}
            onMouseLeave={(e) => (e.currentTarget.style.opacity = "0.8")}
          >
            Download
          </a>
          <button
            onClick={onDownload}
            aria-label="Download Clipy for Mac"
            style={{
              background: "#0071e3",
              color: "white",
              border: "none",
              borderRadius: 980,
              padding: "6px 14px",
              fontSize: 12,
              fontWeight: 400,
              letterSpacing: "-0.01em",
              fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif',
              display: "inline-flex",
              alignItems: "center",
              gap: 6,
              cursor: "pointer",
              transition: "all 0.15s ease",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.background = "#0077ed")}
            onMouseLeave={(e) => (e.currentTarget.style.background = "#0071e3")}
          >
            Download for Mac
          </button>

          <button
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen(!open)}
            className="hamburger"
            style={{
              display: "none",
              background: "transparent",
              border: "none",
              width: 44,
              height: 44,
              alignItems: "center",
              justifyContent: "center",
              color: "#1d1d1f",
              marginRight: -8,
            }}
          >
            {open ? <X size={18} strokeWidth={1.8} /> : <Menu size={18} strokeWidth={1.8} />}
          </button>
        </div>
      </nav>

      {/* Mobile */}
      <div
        aria-hidden={!open}
        style={{
          display: open ? "block" : "none",
          position: "fixed",
          inset: 0,
          top: 44,
          background: "rgba(251,251,253,0.98)",
          backdropFilter: "blur(20px)",
          WebkitBackdropFilter: "blur(20px)",
          padding: 24,
          zIndex: 49,
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
          {navLinks.map((l) => (
            <a
              key={l.label}
              href={l.href}
              onClick={() => setOpen(false)}
              style={{
                fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif',
                fontSize: 17,
                fontWeight: 400,
                letterSpacing: "-0.022em",
                padding: "16px 0",
                borderBottom: "1px solid rgba(0,0,0,0.06)",
                color: "#1d1d1f",
              }}
            >
              {l.label}
            </a>
          ))}
          <button
            onClick={() => {
              setOpen(false);
              onDownload();
            }}
            style={{
              marginTop: 20,
              background: "#0071e3",
              color: "white",
              border: "none",
              borderRadius: 980,
              padding: "12px 24px",
              fontSize: 17,
              fontWeight: 400,
              fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif',
              width: "100%",
              cursor: "pointer",
            }}
          >
            Download for Mac
          </button>
          <p
            style={{
              textAlign: "center",
              fontSize: 12,
              color: "#6e6e73",
              marginTop: 12,
              fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif',
            }}
          >
            Free · macOS 13+ · ~8 MB
          </p>
        </div>
      </div>

      <style>{`
        @media (max-width: 860px) {
          .nav-links, .nav-cta-secondary { display: none !important; }
          .hamburger { display: flex !important; }
        }
      `}</style>
    </header>
  );
}

export { Logo };
