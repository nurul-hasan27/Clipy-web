import { useContext } from "react";
import { APP_STORE_URL } from "../lib/site";
import { ComingSoon } from "../lib/store";

export default function StoreButton({ className = "wb-get", label, children = "View in Mac App Store" }) {
  const comingSoon = useContext(ComingSoon);
  if (!APP_STORE_URL) {
    return (
      <button type="button" className={className} aria-label={label} onClick={comingSoon}>
        {children}
      </button>
    );
  }
  return (
    <a className={className} href={APP_STORE_URL} aria-label={label}>
      {children}
    </a>
  );
}
