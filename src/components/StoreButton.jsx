import { APP_STORE_URL } from "../lib/site";

// A working button once the app is in the store; until then a label that isn't clickable.
export default function StoreButton({
  className = "cs-btn cs-pri",
  live = "Get it on the Mac App Store",
  soon = "Coming soon to the Mac App Store",
}) {
  if (!APP_STORE_URL) return <span className={`${className} cs-soon`}>{soon}</span>;
  return (
    <a className={className} href={APP_STORE_URL}>
      {live}
    </a>
  );
}
