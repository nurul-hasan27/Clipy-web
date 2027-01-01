import { useEffect, useRef, useState } from "react";
import { EMAIL, GITHUB, LINKEDIN } from "../lib/site";
import Cat from "./Cat";
import StoreButton from "./StoreButton";

function Wordmark() {
  const [said, setSaid] = useState("");
  const timer = useRef(0);

  useEffect(() => () => clearTimeout(timer.current), []);

  const copy = async () => {
    let message = "Copied. Now press ⌘V";
    try {
      await navigator.clipboard.writeText("Clipurr");
    } catch {
      message = "Could not copy here";
    }
    setSaid(message);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setSaid(""), 1800);
  };

  return (
    <button
      type="button"
      className="cs-word"
      data-said={said ? "yes" : "no"}
      aria-label="Copy the word Clipurr"
      onClick={copy}
    >
      <img src="/images/wordmark.webp" width="2880" height="1110" alt="" loading="lazy" />
      <span className="cs-cat">
        <Cat pose="sleep" />
      </span>
      <span className="cs-said">
        <i>
          <svg width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" aria-hidden="true">
            <path d="M2.6 4 H13.4 M2.6 8 H13.4 M2.6 12 H9" />
          </svg>
        </i>
        <span role="status">{said || "Click to copy"}</span>
      </span>
    </button>
  );
}

export default function Footer() {
  return (
    <footer className="cs-foot">
      <div className="cs-w">
        <div className="cs-cols">
          <div>
            <h2>
              Everything you copy.
              <br /> Nothing forgotten.
            </h2>
            <p>A beautifully crafted clipboard manager for Mac.</p>
            <StoreButton className="cs-btn cs-pri" />
          </div>
          <nav aria-label="Clipurr">
            <h3>Clipurr</h3>
            <ul>
              <li><a href="/#how">How it works</a></li>
              <li><a href="/#price">Price</a></li>
              <li><a href="/privacy">Privacy policy</a></li>
              <li><a href="/support">Support</a></li>
            </ul>
          </nav>
          <nav aria-label="Contact">
            <h3>Say hello</h3>
            <ul>
              <li><a href={LINKEDIN}>LinkedIn</a></li>
              <li><a href={GITHUB}>GitHub</a></li>
              <li><a href={`mailto:${EMAIL}`}>Email</a></li>
            </ul>
          </nav>
        </div>

        <Wordmark />

        <div className="cs-end">
          <span>Clipurr © 2027 · Built for people who copy too much.</span>
          <div>
            <span>Your clipboard is yours.</span>
          </div>
          <span style={{ flexBasis: "100%", fontSize: 12 }}>
            Apple, Mac, macOS and App Store are trademarks of Apple Inc., registered in the U.S.
            and other countries and regions.
          </span>
        </div>
      </div>
    </footer>
  );
}
