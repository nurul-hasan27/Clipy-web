export default function InstallHelp() {
  return (
    <div className="cs-help">
      <details>
        <summary>How to install</summary>
        <div className="cs-help-body">
          <ol>
            <li>Download Clipy.dmg and open it.</li>
            <li>Drag Clipy into Applications.</li>
            <li>Open Clipy from Applications and follow the setup guide.</li>
          </ol>
        </div>
      </details>
      <details>
        <summary>Mac won't open Clipy?</summary>
        <div className="cs-help-body">
          <p>
            This build isn't notarised yet, so Apple hasn't checked it and macOS may stop it the
            first time.
          </p>
          <ol>
            <li>Open Clipy once, then close the warning.</li>
            <li>Open System Settings, then Privacy &amp; Security.</li>
            <li>Scroll down and choose Open Anyway for Clipy.</li>
          </ol>
          <p>
            No Open Anyway button? Open Clipy again first. The button goes away after about an
            hour.
          </p>
        </div>
      </details>
    </div>
  );
}
