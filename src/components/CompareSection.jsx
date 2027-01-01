const OTHERS = [
  ["Account", "M9 9 a3 3 0 1 0 -.01 0 M3.6 15.4 C4 12.8 6.2 11.4 9 11.4 C11.8 11.4 14 12.8 14.4 15.4"],
  ["Cloud sync", "M5.2 14 H13 A3.2 3.2 0 0 0 13.5 7.6 A4.7 4.7 0 0 0 4.5 7 A3.5 3.5 0 0 0 5.2 14 Z"],
  ["Subscription", "M3.2 8.2 A6 6 0 0 1 13.8 5.4 L15 6.8 M15 3.4 V6.8 H11.6 M14.8 9.8 A6 6 0 0 1 4.2 12.6 L3 11.2 M3 14.6 V11.2 H6.4"],
];
const TICK = "M3.8 9.6 L7.4 13 L14.2 5.6";
const CLIPURR = ["No account", "Only on your Mac", "Pay once"];

function Row({ good, d, children }) {
  return (
    <li>
      <span className="ws-i" data-good={good ? "yes" : "no"}>
        <svg width="22" height="22" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d={d} />
        </svg>
      </span>
      {children}
    </li>
  );
}

export default function CompareSection() {
  return (
    <section className="ws-s ws-vs" aria-label="Comparison">
      <div className="ws-c">
        <h3>Many other apps</h3>
        <ul>
          {OTHERS.map(([name, d]) => (
            <Row key={name} d={d}>
              {name}
            </Row>
          ))}
        </ul>
      </div>
      <div className="ws-c ws-us">
        <h3>
          <img src="/images/app-icon.png" width="36" height="36" alt="" />
          Clipurr
        </h3>
        <ul>
          {CLIPURR.map((name) => (
            <Row key={name} good d={TICK}>
              {name}
            </Row>
          ))}
        </ul>
      </div>
    </section>
  );
}
