import { useSyncExternalStore } from "react";
import { PRICE } from "./site";

const noChange = () => () => {};
const localPrice = () =>
  /^Asia\/(Kolkata|Calcutta)$/.test(Intl.DateTimeFormat().resolvedOptions().timeZone)
    ? PRICE.india
    : PRICE.default;

export default function usePrice() {
  return useSyncExternalStore(noChange, localPrice, () => PRICE.default);
}
