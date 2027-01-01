import { useState } from "react";
import { SleepingCat, StretchingCat } from "./Cats";
import StoreButton from "./StoreButton";

export default function Hero() {
  const [dark, setDark] = useState(false);

  return (
    <section className="cs-hero">
      <div className="cs-w">
        <h1>
          The clipboard
          <br /> macOS forgot to build.
        </h1>
        <p className="cs-sub">
          Clipurr keeps your clipboard history organized,
          <br /> so everything you copy is always within reach.
        </p>

        <div className="cs-act">
          <StoreButton />
          <a className="cs-btn cs-line" href="#how">
            See how it works
          </a>
        </div>
        <p className="cs-fine">
          Free for 7 days, then pay once · macOS 13+ · Apple silicon (M1 or newer) · Private by
          design
        </p>

        {/* Hover previews dark mode; click or tap keeps it on */}
        <button
          type="button"
          className="cs-mac"
          data-on={dark ? "yes" : "no"}
          aria-pressed={dark}
          aria-label="Preview Clipurr in dark mode"
          onClick={() => setDark((on) => !on)}
        >
          <span className="cs-shot">
            <img
              src="/images/mac-light.webp"
              width="2684"
              height="1704"
              alt="Clipurr open on a MacBook in light mode, with a black cat stretching on top of the window"
            />
            <span className="cs-live">
              <StretchingCat />
            </span>
          </span>
          <span className="cs-shot">
            <img src="/images/mac-dark.webp" width="2684" height="1704" alt="" />
            <span className="cs-live">
              <SleepingCat />
            </span>
          </span>
        </button>
      </div>
    </section>
  );
}
