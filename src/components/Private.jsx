import Cat from "./Cat";
import Icon from "./Icon";

const CLIPS = [
  { kind: "text", body: <b>Oat milk, eggs, coriander</b> },
  {
    kind: "link",
    body: (
      <>
        <b>swift.org</b>
        <em>/documentation</em>
      </>
    ),
  },
  {
    kind: "image",
    body: (
      <svg viewBox="0 0 120 120" preserveAspectRatio="xMidYMid slice">
        <rect width="120" height="120" fill="#FBD9B8" />
        <circle cx="84" cy="36" r="13" fill="#FFF0D2" />
        <path d="M0 62 Q34 50 66 60 T120 56 V120 H0 Z" fill="#7B93C4" />
        <path d="M0 88 Q40 78 72 88 T120 84 V120 H0 Z" fill="#3E5C8E" />
      </svg>
    ),
  },
  {
    kind: "code",
    body: (
      <code>
        git switch
        <br />
        -c glass
      </code>
    ),
  },
  {
    kind: "file",
    body: (
      <>
        <b>Studio lease.pdf</b>
        <em>Finder</em>
      </>
    ),
  },
  { kind: "color", body: <b>#F4B06C</b> },
];

export default function Private() {
  return (
    <section className="wb-dark" id="privacy">
      <h2>
        What you copy
        <br /> stays on your Mac.
      </h2>
      <p className="wb-sub">No account. No cloud. No tracking.</p>
      <a className="wb-more" href="/privacy">
        Read the privacy policy
      </a>
      <div
        className="wb-mac"
        role="img"
        aria-label="Clips floating around inside a Mac. None of them leaves it."
      >
        <img src="/images/mac-night.webp" width="2880" height="1900" alt="" loading="lazy" />
        <div className="wb-float" aria-hidden="true">
          {CLIPS.map(({ kind, body }, i) => (
            <span className="wb-fl" data-i={i} key={kind}>
              <span className="wb-fc" data-k={kind}>
                <i>
                  <Icon name={kind} />
                </i>
                {body}
              </span>
            </span>
          ))}
        </div>
        <span className="wb-cat cat-white" style={{ left: "64%", top: "-7.5%", width: "15.3%" }}>
          <Cat pose="sleep" />
        </span>
      </div>
    </section>
  );
}
