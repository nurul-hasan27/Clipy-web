import { PRICE } from "../lib/site";
import StoreButton from "./StoreButton";

export default function Price() {
  return (
    <section className="wb-price" id="price">
      <img src="/images/app-icon-large.png" width="112" height="112" alt="" />
      <h2>Pay once. That’s it.</h2>
      <p className="wb-sub">Free for 7 days. Then {PRICE}, yours to keep.</p>
      <StoreButton />
      <p className="wb-fine">macOS 13 or later. Works on Apple silicon and Intel Macs.</p>
    </section>
  );
}
