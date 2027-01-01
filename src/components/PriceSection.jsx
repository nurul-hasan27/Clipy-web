import { useSyncExternalStore } from "react";
import { PRICE } from "../lib/site";
import { LoafingCat } from "./Cats";
import StoreButton from "./StoreButton";

const noChange = () => () => {};
const localPrice = () =>
  /^Asia\/(Kolkata|Calcutta)$/.test(Intl.DateTimeFormat().resolvedOptions().timeZone)
    ? PRICE.india
    : PRICE.default;

export default function PriceSection() {
  const price = useSyncExternalStore(noChange, localPrice, () => PRICE.default);

  return (
    <section className="ws-s ws-pr" id="price">
      <h2>Pay once. That’s it.</h2>
      <p className="ws-p">Try it free for 7 days. No subscription and no account in the app.</p>
      <div className="ws-buy">
        <div className="ws-cat ws-cat2">
          <LoafingCat />
        </div>
        <div className="ws-n">{price}</div>
        <StoreButton className="ws-b" />
        <p className="ws-note">
          You’re only charged if you choose to buy. The App Store shows the exact price in your
          country.
        </p>
      </div>
    </section>
  );
}
