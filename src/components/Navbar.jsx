import { useState, useEffect } from "react";

function Logo({ size = 28 }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 9 }}>
      <img
        src="/images/logo.png"
        alt="Clipy"
        width={size}
        height={size}
        style={{
          display: "block",
          objectFit: "contain",
        }}
      />

      <span
        style={{
          fontFamily:
            '-apple-system, BlinkMacSystemFont, "SF Pro Display", sans-serif',
          fontWeight: 600,
          fontSize: 35,
          letterSpacing: "0.01em",
          color: "#1d1d1f",
        }}
      >
        Clipy
      </span>
    </div>
  );
}

export default function Navbar() {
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
          height: 70,
          paddingInline: 55,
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

        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <a
            href="https://github.com/nurul-hasan27/Clipy/releases/latest/download/Clipy.dmg"
            download
            aria-label="Download Clipy for Mac"
            style={{
              background: "#0071e3",
              color: "white",
              border: "none",
              borderRadius: 980,
              padding: "6px 14px",
              fontSize: 20,
              fontWeight: 400,
              letterSpacing: "-0.01em",
              fontFamily:
                '-apple-system, BlinkMacSystemFont, "SF Pro Text", sans-serif',
              display: "inline-flex",
              alignItems: "center",
              gap: 6,
              cursor: "pointer",
              textDecoration: "none",
              transition: "all 0.15s ease",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.background = "#0077ed")}
            onMouseLeave={(e) => (e.currentTarget.style.background = "#0071e3")}
          >
            Download for Mac
          </a>
        </div>
      </nav>

      {/* Mobile */}
      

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
