import usePrice from "../lib/usePrice";
import Cat from "./Cat";
import StoreButton from "./StoreButton";

export default function Hero() {
  const price = usePrice();
  return (
    <section className="wb-hero">
      <h1>
        The clipboard
        <br /> macOS forgot to build.
      </h1>
      <p className="wb-sub">Everything you copy, one shortcut away.</p>
      <StoreButton />
      <p className="wb-fine">Free for 7 days. Then {price}, once.</p>
      <div className="wb-mac">
        <img
          src="/images/mac-day.webp"
          width="2880"
          height="1900"
          fetchPriority="high"
          alt="Clipurr open on a MacBook, showing text, links, pictures and files as a grid of tiles"
        />
        <span className="wb-cat cat-black" style={{ left: "61.1%", top: "6%", width: "11.8%" }}>
          <Cat pose="stretch" />
        </span>
      </div>
    </section>
  );
}
