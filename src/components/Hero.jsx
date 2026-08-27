import { useState, useEffect, useRef } from "react";

export default function Hero() {
  const [downloading, setDownloading] = useState(false);
  const [showDark, setShowDark] = useState(false);
  const [isHovering, setIsHovering] = useState(false);
  const stageRef = useRef(null);

  // Auto demo: briefly show dark mode after 2.5s then revert, to showcase the hover
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t1 = setTimeout(() => setShowDark(true), 2600);
    const t2 = setTimeout(() => setShowDark(false), 4200);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, []);

  const handleDownload = () => {
    setDownloading(true);

    window.location.href =
      "https://github.com/nurul-hasan27/Clipy/releases/latest/download/Clipy.dmg";

    setTimeout(() => setDownloading(false), 1800);
  };

  const activeDark = isHovering || showDark;

  return (
    <section
      style={{
        // background: "#fbfbfd",
        paddingTop: 120,
        paddingBottom: 48,
        overflow: "hidden",
        position: "relative",
        paddingBottom: 200,
      }}
    >
      {/* very subtle Apple-like top glow */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          pointerEvents: "none",
          // background:
          //   "radial-gradient(1000px 500px at 50% -8%, rgba(0,113,227,0.07) 0%, transparent 62%), radial-gradient(800px 400px at 85% 10%, rgba(255,120,40,0.04) 0%, transparent 60%), radial-gradient(700px 380px at 12% 18%, rgba(120,130,255,0.05) 0%, transparent 60%)",
        }}
      />
      {/* hairline top */}
      <div aria-hidden="true" style={{ position: "absolute", top: 0, left: 0, right: 0, height: 1, background: "rgba(0,0,0,0.06)" }} />

      <div
        className="container"
        style={{
          position: "relative",
          maxWidth: 980,
          margin: "0 auto",
          paddingInline: 24,
          textAlign: "center",
        }}
      >

        {/* Headline — Apple SF Pro like */}
        <h1
          style={{
            fontFamily:
              '-apple-system, BlinkMacSystemFont, "SF Pro Display", "Helvetica Neue", Helvetica, Arial, sans-serif',
            fontSize: "clamp(40px, 6.2vw, 71.5px)",
            fontWeight: 700,
            lineHeight: 1.15,
            letterSpacing: "0.01em",
            color: "#1d1d1f",
            textWrap: "balance",
          }}
        >
          The clipboard
          <br />
          <span style={{ color: "#1d1d1f" }}>macOS forgot to build.</span>
        </h1>

        {/* Subheadline — spec copy, Apple style */}
        <p
          style={{
            maxWidth: 640,
            margin: "16px auto 0",
            fontFamily:
              '-apple-system, BlinkMacSystemFont, "SF Pro Text", "Helvetica Neue", Helvetica, Arial, sans-serif',
            fontSize: "clamp(30.25px, 12vw, 30.25px)",
            lineHeight: 1.43,
            fontWeight: 400,
            letterSpacing: "-0.022em",
            color: "#6e6e73",
            textWrap: "balance",
          }}
        >
        Clipy keeps your clipboard history organized, 
        <br className="hero-br" />
        so everything you copy is always within reach.

        </p>

        {/* CTAs — Apple blue pills */}
        <div
          style={{
            display: "flex",
            gap: 30,
            justifyContent: "center",
            flexWrap: "wrap",
            marginTop: 48,
          }}
        >
          <a
            href="https://github.com/nurul-hasan27/Clipy/releases/latest/download/Clipy.dmg"
            aria-label="Download Clipy for Mac"
            style={{
              appearance: "none",
              background: "#0071e3",
              color: "white",
              border: "none",
              borderRadius: 980,
              padding: "19px 35px",
              fontSize: 27.5,
              lineHeight: 1,
              fontWeight: 600,
              fontFamily:
                '-apple-system, BlinkMacSystemFont, "SF Pro Text", "Helvetica Neue", Helvetica, Arial, sans-serif',
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              minWidth: 164,
              cursor: "pointer",
              textDecoration: "none",
              transition: "all 0.18s ease",
              boxShadow: "0 1px 2px rgba(0,0,0,0.06)",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.background = "#0077ed")}
            onMouseLeave={(e) => (e.currentTarget.style.background = "#0071e3")}
          >
            Download
          </a>

          <a
            href="https://github.com/nurul-hasan27/Clipy" 
            target="_blank"
            style={{
              background: "white",
              color: "#0071e3",
              border: "1px solid #0071e3",
              borderRadius: 980,
              padding: "19px 35px",
              fontSize: 20,
              lineHeight: 1,
              fontWeight: 400,
              fontFamily:
                '-apple-system, BlinkMacSystemFont, "SF Pro Text", "Helvetica Neue", Helvetica, Arial, sans-serif',
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              minWidth: 168,
              transition: "all 0.18s ease",
              boxShadow: "0 1px 2px rgba(0,0,0,0.04)",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = "#f5f7ff";
              e.currentTarget.style.borderColor = "#0071e3";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = "white";
              e.currentTarget.style.borderColor = "rgba(0,113,227,0.28)";
            }}
          >
            See how it works
          </a>
        </div>

        <p
          style={{
            marginTop: 5,
            fontSize: 12,
            lineHeight: 1.33,
            color: "#6e6e73",
            fontFamily:
              '-apple-system, BlinkMacSystemFont, "SF Pro Text", "Helvetica Neue", Helvetica, Arial, sans-serif',
            letterSpacing: "-0.01em",
          }}
        >
          Free download · macOS 13+ · ~3 MB · Private by design
        </p>

        {/* Visual stage */}
        <div
          ref={stageRef}
          onMouseEnter={() => setIsHovering(true)}
          onMouseLeave={() => setIsHovering(false)}
          // onClick={() => setShowDark((v) => !v)}
          role="button"
          tabIndex={0}
          aria-label="Toggle between light and dark mode preview. Hover to see dark mode."
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              setShowDark((v) => !v);
            }
          }}
          style={{
            position: "relative",
            marginTop: 58,
            width: "100%",
            maxWidth: 1100,
            marginInline: "auto",
            cursor: "pointer",
            outline: "none",
            // Apple-like floating shadow container
            filter: "drop-shadow(0 40px 80px rgba(0,0,0,0.16)) drop-shadow(0 12px 24px rgba(0,0,0,0.10))",
            borderRadius: 18,
          }}
        >
          {/* Glow behind laptop */}
          <div
            aria-hidden="true"
            style={{
              position: "absolute",
              left: "50%",
              top: "56%",
              transform: "translate(-50%, -50%)",
              width: "92%",
              height: "78%",
              // background:
              //   "radial-gradient(ellipse at 50% 55%, rgba(0,113,227,0.10) 0%, rgba(0,113,227,0.05) 35%, transparent 68%)",
              filter: "blur(28px)",
              pointerEvents: "none",
              zIndex: 0,
            }}
          />

          {/* Image stack */}
          <div
            style={{
              position: "relative",
              width: "100%",
              aspectRatio: "2400 / 1600",
              borderRadius: 18,
              overflow: "hidden",
              // background: "#f5f5f7",
              transform: "translateZ(0)",
              zIndex: 1,
            }}
          >
            {/* Light — primary */}
            <img
              src="/images/light.png"
              alt="Clipy on MacBook Pro — light mode showing clipboard grid with search and categories"
              width={2400}
              height={1600}
              loading="eager"
              decoding="async"
              draggable={false}
              onError={(e) => {
                // fallback if image missing
                e.currentTarget.style.display = "none";
              }}
              style={{
                position: "absolute",
                inset: 0,
                width: "100%",
                height: "100%",
                objectFit: "cover",
                objectPosition: "center top",
                opacity: activeDark ? 0 : 1,
                // transform: activeDark ? "scale(0.985)" : "scale(1)",
                // filter: activeDark ? "blur(6px) saturate(0.9)" : "blur(0)",
                // transition:
                  // "opacity 0.75s cubic-bezier(0.16,1,0.3,1), transform 0.75s cubic-bezier(0.16,1,0.3,1), filter 0.75s ease",
                // willChange: "opacity, transform, filter",
              }}
            />

            {/* Dark — reveals on hover */}
            <img
              src="/images/dark.png"
              alt="Clipy on MacBook Pro — dark mode showing clipboard grid"
              width={2400}
              height={1600}
              loading="eager"
              decoding="async"
              draggable={false}
              onError={(e) => {
                e.currentTarget.style.display = "none";
              }}
              style={{
                position: "absolute",
                inset: 0,
                width: "100%",
                height: "100%",
                objectFit: "cover",
                objectPosition: "center top",
                opacity: activeDark ? 1 : 0,
                // transform: activeDark ? "scale(1)" : "scale(1.02)",
                filter: activeDark ? "blur(0) saturate(1)" : "blur(8px) saturate(0.85)",
                // transition:
                  // "opacity 0.75s cubic-bezier(0.16,1,0.3,1), transform 0.85s cubic-bezier(0.16,1,0.3,1), filter 0.75s ease",
                // willChange: "opacity, transform, filter",
              }}
            />

            {/* Top sheen on hover */}
            <div
              aria-hidden="true"
              style={{
                position: "absolute",
                inset: 0,
                // background:
                //   "linear-gradient(105deg, transparent 30%, rgba(255,255,255,0.18) 46%, rgba(255,255,255,0.08) 52%, transparent 62%)",
                opacity: activeDark ? 0 : isHovering ? 1 : 0,
                // transform: `translateX(${activeDark ? "100%" : isHovering ? "0%" : "-36%"})`,
                transition: "transform 1.1s cubic-bezier(0.16,1,0.3,1), opacity 0.5s ease",
                pointerEvents: "none",
                mixBlendMode: "overlay",
              }}
            />
          </div>

          {/* Reflection — subtle Apple product page reflection */}
          <div
            aria-hidden="true"
            style={{
              position: "absolute",
              left: "5%",
              right: "5%",
              bottom: -18,
              height: 28,
              // background:
              //   "linear-gradient(to bottom, rgba(0,0,0,0.08) 0%, rgba(0,0,0,0.02) 45%, transparent 100%)",
              filter: "blur(8px)",
              borderRadius: "50%",
              pointerEvents: "none",
              opacity: 0.7,
              transform: "scaleX(0.98)",
              zIndex: 0,
            }}
          />
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .hero-br { display: none; }
        }
        @media (prefers-reduced-motion: reduce) {
          img { transition: none !important; }
        }
      `}</style>
    </section>
  );
}
