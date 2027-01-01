import Icon from "./Icon";

export default function Compare() {
  return (
    <section className="wb-vs" aria-label="Comparison">
      <h2>Less to think about.</h2>
      <div className="wb-cols">
        <div>
          <h3>Many other apps</h3>
          <ul>
            <li>An account</li>
            <li>Cloud sync</li>
            <li>A subscription</li>
          </ul>
        </div>
        <div className="wb-us">
          <h3>
            <img src="/images/app-icon-large.png" width="34" height="34" alt="" />
            Clipurr
          </h3>
          <ul>
            {["No account", "Only on your Mac", "Pay once"].map((line) => (
              <li key={line}>
                <i>
                  <Icon name="tick" weight={2.2} />
                </i>
                {line}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
