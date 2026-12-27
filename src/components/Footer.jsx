import { useEffect, useRef, useState } from "react";
import { DOWNLOAD, EMAIL, GITHUB, LINKEDIN, RELEASES, REPO } from "../lib/links";
import { SleepingCat } from "./Cats";

function Wordmark() {
  const [said, setSaid] = useState("");
  const timer = useRef(0);

  useEffect(() => () => clearTimeout(timer.current), []);

  const copy = async () => {
    let message = "Copied. Now press ⌘V";
    try {
      await navigator.clipboard.writeText("Clipy");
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
      aria-label="Copy the word Clipy"
      onClick={copy}
    >
      <img src="/images/wordmark.webp" width="2880" height="1574" alt="" loading="lazy" />
      <span className="cs-cat">
        <SleepingCat />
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
            <a className="cs-btn cs-pri" href={DOWNLOAD}>
              Download for Mac
            </a>
          </div>
          <nav aria-label="Clipy">
            <h3>Clipy</h3>
            <ul>
              <li><a href={REPO}>How it works</a></li>
              <li><a href={RELEASES}>Releases</a></li>
              <li><a href="#privacy">Privacy</a></li>
            </ul>
          </nav>
          <nav aria-label="Contact">
            <h3>Say hello</h3>
            <ul>
              <li><a href={LINKEDIN}>LinkedIn</a></li>
              <li><a href={GITHUB}>GitHub</a></li>
              <li><a href={EMAIL}>Email</a></li>
            </ul>
          </nav>
        </div>

        <Wordmark />

        <div className="cs-end">
          <span>Clipy © 2026 · Built for people who copy too much.</span>
          <div>
            <span>Terms</span>
            <span>Your clipboard is yours.</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
