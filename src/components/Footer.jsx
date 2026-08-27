
import { Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer
      style={{
        background: "#08080c",
        borderTop: "1px solid rgba(255,255,255,0.07)",
        paddingTop: 48,
        paddingBottom: 32,
      }}
    >
      <div className="container">
        {/* Main Footer */}
        <div
          className="footer-main"
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            gap: 32,
          }}
        >
          {/* Left — Logo & Description */}
          <div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 9,
              }}
            >
              <img
                src="/images/logo.png"
                alt="Clipy"
                width={28}
                height={28}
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
                  color: "#ffffff",
                }}
              >
                Clipy
              </span>
            </div>

            <p
              style={{
                marginTop: 12,
                fontSize: 13.5,
                lineHeight: 1.6,
                color: "#71717b",
                maxWidth: 280,
              }}
            >
              Everything you copy. Nothing forgotten.
              <br />
              A beautifully crafted clipboard manager for Mac.
            </p>
          </div>

          {/* Right — Social Icons */}
          <div
            className="footer-socials"
            style={{
              display: "flex",
              alignItems: "center",
              gap: 12,
            }}
          >
            {/* LinkedIn */}
            <a
              href="https://www.linkedin.com/in/nurul-hasan27/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="footer-icon"
            >
              <svg
                width="19"
                height="19"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.13 1.45-2.13 2.95v5.66H9.35V8.99h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.29zM5.34 7.43a2.07 2.07 0 1 1 0-4.14 2.07 2.07 0 0 1 0 4.14zM3.56 20.45h3.57V8.99H3.56v11.46zM22.22 0H1.78C.8 0 0 .77 0 1.72v20.56C0 23.23.8 24 1.78 24h20.44c.98 0 1.78-.77 1.78-1.72V1.72C24 .77 23.2 0 22.22 0z" />
              </svg>
            </a>

            {/* GitHub */}
            <a
              href="https://github.com/nurul-hasan27"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="footer-icon"
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M12 .5a12 12 0 0 0-3.79 23.39c.6.11.82-.26.82-.58v-2.25c-3.34.73-4.04-1.61-4.04-1.61-.55-1.39-1.34-1.76-1.34-1.76-1.09-.75.08-.74.08-.74 1.2.08 1.84 1.23 1.84 1.23 1.07 1.83 2.8 1.3 3.49.99.11-.77.42-1.3.76-1.6-2.67-.3-5.47-1.34-5.47-5.93 0-1.31.47-2.38 1.23-3.22-.12-.3-.53-1.52.12-3.18 0 0 1-.32 3.3 1.23a11.4 11.4 0 0 1 6 0c2.3-1.55 3.3-1.23 3.3-1.23.65 1.66.24 2.88.12 3.18.76.84 1.23 1.91 1.23 3.22 0 4.6-2.8 5.62-5.48 5.92.43.37.81 1.1.81 2.22v3.29c0 .32.22.69.83.57A12 12 0 0 0 12 .5z" />
              </svg>
            </a>

            {/* Email */}
            <a
              href="mailto:mdnurulhasan1111@gmail.com"
              aria-label="Email"
              className="footer-icon"
            >
              <Mail size={20} />
            </a>
          </div>
        </div>

        {/* Bottom */}
        <div
          style={{
            marginTop: 36,
            paddingTop: 20,
            borderTop: "1px solid rgba(255,255,255,0.07)",
            display: "flex",
            flexWrap: "wrap",
            gap: 12,
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <span
            style={{
              fontSize: 12.5,
              color: "#52525b",
            }}
          >
            Clipy © 2026 · Built for people who copy too much.
          </span>

          <span
            style={{
              fontSize: 12,
              color: "#52525b",
              display: "flex",
              gap: 14,
              alignItems: "center",
            }}
          >
            <span style={{ color: "#52525b" }}>
              Privacy
            </span>

            <span style={{ color: "#52525b" }}>
              Terms
            </span>

            <span>Your clipboard is yours.</span>
          </span>
        </div>
      </div>

      <style>{`
        .footer-icon {
          width: 40px;
          height: 40px;
          display: grid;
          place-items: center;
          border-radius: 10px;
          color: #71717a;
          border: 1px solid rgba(255,255,255,0.08);
          background: rgba(255,255,255,0.03);
          text-decoration: none;
          transition:
            color 0.2s ease,
            background 0.2s ease,
            border-color 0.2s ease,
            transform 0.2s ease;
        }

        .footer-icon:hover {
          color: #ffffff;
          background: rgba(255,255,255,0.08);
          border-color: rgba(255,255,255,0.15);
          transform: translateY(-2px);
        }

        @media (max-width: 600px) {
          .footer-main {
            flex-direction: column;
            align-items: flex-start !important;
          }

          .footer-socials {
            margin-top: 8px;
          }
        }

        @media (max-width: 860px) {
          .footer-main {
            gap: 24px;
          }
        }
      `}</style>
    </footer>
  );
}

