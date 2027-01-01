import { SleepingCat } from "../components/Cats";

export default function NotFound() {
  return (
    <div className="cs-lost">
      <div className="ws-cat">
        <SleepingCat />
      </div>
      <h1>Nothing here but a nap.</h1>
      <p>This page doesn’t exist.</p>
      <a className="cs-btn cs-pri" href="/">
        Go to the home page
      </a>
    </div>
  );
}
