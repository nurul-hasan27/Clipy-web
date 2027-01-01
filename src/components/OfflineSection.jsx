import { useId, useRef } from "react";
import useMotion from "../lib/useMotion";
import { StretchingCat } from "./Cats";

const CLIPS = [
  { kind: "text", left: "8%", top: "10%", line: "M2.6 4 H13.4 M2.6 8 H13.4 M2.6 12 H9" },
  { kind: "link", left: "42%", top: "8%", line: "M6.6 9.4 a2.9 2.9 0 0 0 4.1 0 l2.2 -2.2 a2.9 2.9 0 0 0 -4.1 -4.1 l-1 1 M9.4 6.6 a2.9 2.9 0 0 0 -4.1 0 l-2.2 2.2 a2.9 2.9 0 0 0 4.1 4.1 l1 -1" },
  { kind: "image", left: "75%", top: "12%", solid: "M3.4 2.6 H12.6 A2 2 0 0 1 14.6 4.6 V11.4 A2 2 0 0 1 12.6 13.4 H3.4 A2 2 0 0 1 1.4 11.4 V4.6 A2 2 0 0 1 3.4 2.6 Z M3 11.2 A.6 .6 0 0 0 3.5 11.9 H12.5 A.6 .6 0 0 0 13 11.2 L10.7 8.6 L9 10.2 L6.2 7 Z M10.6 4.6 a1.25 1.25 0 1 0 .01 0 Z", fill: "linear-gradient(#FBD9B8 46%,#7B93C4 47% 70%,#3E5C8E 71%)" },
  { kind: "color", left: "75%", top: "62%", solid: "M8 1.8 C10.8 5 12.6 7.6 12.6 9.9 A4.6 4.6 0 0 1 3.4 9.9 C3.4 7.6 5.2 5 8 1.8 Z", fill: "#F4B06C" },
  { kind: "code", left: "9%", top: "60%", line: "M4.6 4.4 L1.6 8 L4.6 11.6 M11.4 4.4 L14.4 8 L11.4 11.6 M9.2 3.4 L6.8 12.6" },
  { kind: "file", left: "41%", top: "64%", solid: "M4.6 1.4 H8.2 V5.2 A1.4 1.4 0 0 0 9.6 6.6 H13.2 V12.8 A1.8 1.8 0 0 1 11.4 14.6 H4.6 A1.8 1.8 0 0 1 2.8 12.8 V3.2 A1.8 1.8 0 0 1 4.6 1.4 Z M9.4 1.6 L13 5.4 H9.8 A.4 .4 0 0 1 9.4 5 Z" },
];

const HILLS = [
  { lean: "0.2", d: "M0 430 C180 330 330 400 480 350 C660 290 800 420 960 370 C1140 310 1290 400 1440 340 V900 H0Z" },
  { lean: "0.3", d: "M0 520 C220 420 380 540 590 470 C800 400 960 540 1160 470 C1290 425 1380 460 1440 480 V900 H0Z" },
  { lean: "0.1", d: "M0 600 C160 640 340 520 560 590 C780 660 940 540 1130 600 C1270 645 1370 590 1440 570 V900 H0Z" },
  { lean: "0.3", d: "M0 740 C240 640 430 740 680 700 C900 665 1080 760 1440 670 V900 H0Z" },
  { lean: "0.2", d: "M0 830 C300 770 520 850 800 815 C1050 785 1240 850 1440 800 V900 H0Z" },
];

// One patch of the screen for each clip: centre x, centre y, reach x, reach y, speed x, speed y,
// as shares of the free space.
const PATHS = [[.1, .15, .085, .13, .42, .55], [.5, .15, .085, .13, .36, .5], [.9, .15, .085, .13, .4, .46], [.9, .85, .085, .13, .45, .38], [.1, .85, .085, .13, .34, .48], [.5, .85, .085, .13, .5, .36]];

// Each clip drifts on two slow sine curves that always turn back before the edge of the screen.
function drift(screen, t) {
  const width = screen.clientWidth;
  const height = screen.clientHeight;
  screen.querySelectorAll(".ws-clip").forEach((clip, i) => {
    const [cx, cy, rx, ry, sx, sy] = PATHS[i];
    const x = cx + rx * Math.sin(t * sx + i * 1.9);
    const y = cy + ry * Math.sin(t * sy + i * 2.6);
    clip.style.left = `${(x * (width - clip.offsetWidth)).toFixed(1)}px`;
    clip.style.top = `${(y * (height - clip.offsetHeight)).toFixed(1)}px`;
    clip.style.transform = `rotate(${(3 * Math.sin(t * 0.5 + i)).toFixed(2)}deg)`;
  });
}

function Landscape() {
  const id = useId();
  return (
    <svg className="ws-land" viewBox="0 120 1440 780" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        {HILLS.map(({ lean }, i) => (
          <linearGradient key={i} id={`${id}-${i}`} x1="0" y1="0" x2={lean} y2="1">
            <stop offset="0" style={{ stopColor: `var(--k${i + 1})` }} />
            <stop offset=".7" style={{ stopColor: `var(--h${i + 1})` }} />
          </linearGradient>
        ))}
      </defs>
      <circle cx="170" cy="240" r="66" style={{ fill: "var(--sun)" }} />
      {HILLS.map(({ d }, i) => (
        <path key={i} d={d} fill={`url(#${id}-${i})`} />
      ))}
    </svg>
  );
}

export default function OfflineSection() {
  const screen = useRef(null);
  useMotion(screen, drift, 4);

  return (
    <section className="ws-s">
      <h2>
        It can’t send your data.
        <br className="ws-br" /> It has no internet access.
      </h2>
      <p className="ws-p">
        Clipurr is built without permission to go online, so macOS blocks every connection.
      </p>
      <div className="ws-mac" role="img" aria-label="Clips moving around inside a Mac. None of them leaves it.">
        <div className="ws-cat">
          <StretchingCat />
        </div>
        <div className="ws-scr">
          <div className="ws-in" ref={screen}>
            <Landscape />
            {CLIPS.map(({ kind, left, top, line, solid, fill }) => (
              <span key={kind} className="ws-clip" style={{ left, top }}>
                <span className="cl-badge" data-k={kind}>
                  <svg width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                    {line && <path d={line} />}
                    {solid && <path d={solid} fill="currentColor" fillRule="evenodd" stroke="none" />}
                  </svg>
                </span>
                {fill ? (
                  <span className="ws-fill" style={{ background: fill }} />
                ) : (
                  <>
                    <span className="ws-l" />
                    <span className="ws-l" style={{ width: "78%" }} />
                    <span className="ws-l" style={{ width: "52%" }} />
                  </>
                )}
              </span>
            ))}
          </div>
        </div>
        <div className="ws-base">
          <i />
        </div>
      </div>
    </section>
  );
}
