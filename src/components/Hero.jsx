import { useState } from "react";
import { DOWNLOAD, REPO } from "../lib/links";
import { SleepingCat, StretchingCat } from "./Cats";
import InstallHelp from "./InstallHelp";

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
          Clipy keeps your clipboard history organized,
          <br /> so everything you copy is always within reach.
        </p>

        <div className="cs-act">
          <a className="cs-btn cs-pri" href={DOWNLOAD} aria-label="Download Clipy for Mac">
            Download
          </a>
          <a className="cs-btn cs-line" href={REPO}>
            See how it works
          </a>
        </div>
        <p className="cs-fine">
          Free download · macOS 13+ · Apple silicon (M1 or newer) · ~6 MB · Private by design
        </p>
        <InstallHelp />

        {/* Hover previews dark mode; click or tap keeps it on */}
        <button
          type="button"
          className="cs-mac"
          data-on={dark ? "yes" : "no"}
          aria-pressed={dark}
          aria-label="Preview Clipy in dark mode"
          onClick={() => setDark((on) => !on)}
        >
          <span className="cs-shot">
            <img
              src="/images/mac-light.webp"
              width="2684"
              height="1704"
              alt="Clipy open on a MacBook in light mode, with a black cat stretching on top of the window"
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
