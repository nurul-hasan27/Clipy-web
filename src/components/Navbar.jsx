import StoreButton from "./StoreButton";

export default function Navbar() {
  return (
    <header className="cs-top">
      <nav className="cs-w" aria-label="Primary">
        <a className="cs-name" href="/" aria-label="Clipurr home">
          <img src="/images/app-icon.png" width="38" height="38" alt="" />
          Clipurr
        </a>
        <StoreButton live="Get Clipurr" soon="Coming soon" />
      </nav>
    </header>
  );
}
