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
        Pasting for you is optional. To turn it on, open Settings → Permissions in Clipurr, choose
        “Paste it for me” and allow it on your Mac. Otherwise, pick a clip and press ⌘V yourself.
      </p>

      <h2>I allowed pasting, but it doesn’t work.</h2>
      <p>Quit Clipurr and open it again so it notices the permission.</p>

      <h2>Where do my screenshots go?</h2>
      <p>
        Choose the folder your Mac saves screenshots in, usually Desktop. Clipurr adds new ones to
        your clips and moves them to Pictures &gt; Clipurr. You can choose another folder or “Don’t
        move” in Settings.
      </p>

      <h2>How do I keep something from being saved?</h2>
      <p>
        In Settings → Privacy you can pause saving, leave out apps such as your password manager,
        and have old clips deleted automatically. You can also lock your clips with Touch ID or
        your Mac’s password.
      </p>

      <h2>How do I move my clips to a new Mac?</h2>
      <p>
        In Settings → Backup, choose Save a Backup, and copy the file to your new Mac. Then choose
        Restore there. The file isn’t encrypted, so keep it somewhere safe.
      </p>

      <h2>How do I delete my history?</h2>
      <p>
        Select a clip and press ⌫ to delete it. To remove everything that isn’t pinned, use
        Settings → Maintenance.
      </p>

      <h2>What happens after the 7-day trial?</h2>
      <p>
        Clipurr stops saving and your clips lock until you pay once through the App Store. It’s not
        a subscription, and you’re only charged if you choose to buy. Your clips stay on your Mac
        either way, and you can still back them up.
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
      <p>macOS 13 or later, on a Mac with Apple silicon or Intel.</p>
    </article>
  );
}
