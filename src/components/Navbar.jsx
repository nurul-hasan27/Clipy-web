import StoreButton from "./StoreButton";

export default function Navbar() {
  return (
    <header className="wb-top">
      <nav className="wb-w" aria-label="Primary">
        <a className="wb-name" href="/" aria-label="Clipurr home">
          <img src="/images/app-icon.png" width="28" height="28" alt="" />
          Clipurr
        </a>
        <span className="wb-nav">
          <a href="/#how">How it works</a>
          <a href="/#privacy">Privacy</a>
          <a href="/#price">Price</a>
        </span>
        <StoreButton className="wb-get wb-small" label="Get Clipurr in the Mac App Store">
          Get
        </StoreButton>
      </nav>
    </header>
  );
}
