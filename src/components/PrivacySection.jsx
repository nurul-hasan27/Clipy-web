import { ShieldCheck, HardDrive, UserX, Lock } from "lucide-react";

export default function PrivacySection() {
  const privacyItems = [
    {
      Icon: HardDrive,
      title: "Local-first experience",
      desc: "Your history stays on your device. No unnecessary cloud sync.",
    },
    {
      Icon: UserX,
      title: "No account required",
      desc: "Try Clipy without signing up for anything.",
    },
    {
      Icon: Lock,
      title: "You control your data",
      desc: "Clear history, pause capture, or exclude apps — anytime.",
    },
  ];

  return (
    <section
      id="privacy"
      style={{
        paddingBottom: 100,
        background: "white",
        marginTop: -50
      }}
    >
      <div className="container">
        <div
          className="privacy-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "1fr",
            alignItems: "center",
            justifyItems: "center",
          }}
        >
          <div
            style={{
              width: "100%",
              maxWidth: 620,
              textAlign: "center",
            }}
          >
            {/* Badge */}
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                background: "#f0fdf4",
                border: "1px solid #bbf7d0",
                color: "#15803d",
                padding: "5px 12px",
                borderRadius: 999,
                fontSize: 12,
                fontWeight: 700,
                letterSpacing: "0.04em",
              }}
            >
              <ShieldCheck size={14} />
              Privacy first
            </div>

            {/* Heading */}
            <h2
              style={{
                fontSize: "clamp(28px, 4vw, 62px)",
                fontWeight: 700,
                letterSpacing: "-0.03em",
                lineHeight: 1,
                marginTop: 16,
                color: "var(--fg)",
              }}
            >
              Your clipboard
              <br />
              is yours.
            </h2>

            {/* Description */}
            <p
              style={{
                marginTop: 20,
                marginBottom: 50,
                fontSize: 15.5,
                lineHeight: 1.65,
                color: "var(--fg-muted)",
                maxWidth: 460,
                marginLeft: "auto",
                marginRight: "auto",
              }}
            >
              Clipy is designed to keep your clipboard history on your Mac.
              Your copied content shouldn't need to live on someone else's
              server.
            </p>

            {/* Privacy Features */}
            <div
              style={{
                marginTop: 24,
                display: "flex",
                flexDirection: "column",
                gap: 14,
                textAlign: "left",
              }}
            >
              {privacyItems.map((r) => (
                <div
                  key={r.title}
                  style={{
                    display: "flex",
                    gap: 14,
                    alignItems: "flex-start",
                    paddingLeft: "100px"
                  }}
                >
                  <span
                    style={{
                      width: 36,
                      height: 36,
                      borderRadius: 10,
                      background: "#f4f4f5",
                      display: "grid",
                      placeItems: "center",
                      flexShrink: 0,
                      color: "var(--fg)",
                      border: "1px solid var(--border)",
                    }}
                  >
                    <r.Icon size={16} />
                  </span>

                  <span>
                    <span
                      style={{
                        display: "block",
                        fontSize: 14,
                        fontWeight: 600,
                        color: "var(--fg)",
                      }}
                    >
                      {r.title}
                    </span>

                    <span
                      style={{
                        display: "block",
                        fontSize: 13.5,
                        color: "var(--fg-muted)",
                        marginTop: 2,
                        lineHeight: 1.5,
                      }}
                    >
                      {r.desc}
                    </span>
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 860px) {
          .privacy-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}