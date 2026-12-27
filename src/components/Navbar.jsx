import { DOWNLOAD } from "../lib/links";

export default function Navbar() {
  return (
    <header className="cs-top">
      <nav className="cs-w" aria-label="Primary">
        <a className="cs-name" href="#" aria-label="Clipy home">
          <img src="/images/app-icon.png" width="38" height="38" alt="" />
          Clipy
        </a>
        <a className="cs-btn cs-pri" href={DOWNLOAD}>
          Download for Mac
        </a>
      </nav>
    </header>
  );
}
