import { useState } from "react";
import { PRICE } from "../lib/site";
import Cat from "./Cat";
import StoreButton from "./StoreButton";

const PERCH = { left: "61.1%", top: "6%", width: "11.8%" };

export default function Hero() {
  const [night, setNight] = useState(false);
  // With a mouse the laptop follows the pointer (see .wb-hit in index.css). Touch screens tap instead.
  const flip = () => {
    if (window.matchMedia("(hover: none)").matches) setNight((on) => !on);
  };
  return (
    <section className="wb-hero">
      <h1>
        The clipboard
        <br /> macOS forgot to build.
      </h1>
      <p className="wb-sub">Everything you copy, one shortcut away.</p>
      <StoreButton />
      <p className="wb-fine">Free for 7 days. Then {PRICE}, once.</p>
      <div className="wb-mac wb-lamp" data-on={night ? "yes" : "no"}>
        <button
          type="button"
          className="wb-hit"
          aria-pressed={night}
          aria-label="See Clipurr in dark mode"
          onClick={flip}
        />
        <img
          src="/images/mac-day.webp"
          width="2880"
          height="1900"
          fetchPriority="high"
          alt="Clipurr open on a MacBook, showing text, links, pictures and files as a grid of tiles"
        />
        <img className="wb-moon" src="/images/mac-dark.webp" width="2880" height="1900" alt="" />
        <span className="wb-cat wb-sun cat-black" style={PERCH}>
          <Cat pose="stretch" />
        </span>
        <span className="wb-cat wb-moon cat-white" style={PERCH}>
          <Cat pose="sleep" />
        </span>
      </div>
    </section>
  );
}
