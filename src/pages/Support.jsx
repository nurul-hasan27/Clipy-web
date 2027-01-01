import { EMAIL } from "../lib/site";

export default function Support() {
  return (
    <article className="wb-doc">
      <h1>Support</h1>
      <p>
        Need a hand with Clipurr? Email <a href={`mailto:${EMAIL}?subject=Clipurr`}>{EMAIL}</a> and
        say which Mac and macOS version you have.
      </p>

      <h2>How do I open Clipurr?</h2>
      <p>
        Press ⌘⇧V in any app, or click Clipurr in the menu bar. Clipurr has no Dock icon. You can
        change the shortcut in Settings → General.
      </p>

      <h2>Why does it copy instead of paste?</h2>
      <p>
        Pasting for you is optional. To allow it, open System Settings → Privacy &amp; Security →
        Accessibility and switch on Clipurr. Without it, pick a clip and press ⌘V yourself.
      </p>

      <h2>How do I keep something from being saved?</h2>
      <p>
        In Settings → Privacy you can pause saving, leave out apps such as your password manager,
        and have old clips deleted automatically.
      </p>

      <h2>How do I delete my history?</h2>
      <p>
        Select a clip and press ⌫ to delete it. To remove everything that isn’t pinned, use
        Settings → Maintenance.
      </p>

      <h2>What happens after the 7-day trial?</h2>
      <p>
        Clipurr asks if you’d like to keep it. It’s one payment through the App Store, not a
        subscription, and you’re only charged if you choose to buy. Your clips stay on your Mac
        either way.
      </p>

      <h2>I already paid. How do I unlock another Mac?</h2>
      <p>
        Install Clipurr from the App Store with the same Apple Account, then choose Restore
        Purchase.
      </p>

      <h2>How do I get a refund?</h2>
      <p>
        Apple handles payments and refunds. Ask at{" "}
        <a href="https://reportaproblem.apple.com">reportaproblem.apple.com</a>.
      </p>

      <h2>What do I need?</h2>
      <p>macOS 13 or later, on a Mac with Apple silicon (M1 or newer).</p>
    </article>
  );
}
