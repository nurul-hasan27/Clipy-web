import usePrice from "../lib/usePrice";
import StoreButton from "./StoreButton";

export default function Price() {
  const price = usePrice();
  return (
    <section className="wb-price" id="price">
      <img src="/images/app-icon-large.png" width="112" height="112" alt="" />
      <h2>Pay once. That’s it.</h2>
      <p className="wb-sub">Free for 7 days. Then {price}, yours to keep.</p>
      <StoreButton />
      <p className="wb-fine">macOS 13 or later. Macs with Apple silicon.</p>
    </section>
  );
}
