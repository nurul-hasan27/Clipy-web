import { EMAIL } from "../lib/site";

export default function Privacy() {
  return (
    <article className="wb-doc">
      <h1>Privacy policy</h1>
      <p className="wb-date">Last updated: 2 January 2027</p>
      <p>
        Clipurr keeps a history of what you copy so you can use it again. That history stays on
        your Mac. We don’t collect any data from the app.
      </p>

      <h2>What Clipurr saves</h2>
      <ul>
        <li>Text, links, images and references to files you copy.</li>
        <li>The name of the app you copied from.</li>
        <li>
          References to new screenshots saved in Pictures &gt; Clipurr, or in a screenshots folder
          you choose. Clipurr moves them to a folder in Pictures, unless you choose another folder or “Don’t move” in
          Settings.
        </li>
        <li>
          Words in copied pictures and screenshots, so you can search them. Your Mac finds them
          itself, and you can turn this off.
        </li>
      </ul>

      <h2>Where it’s kept</h2>
      <p>
        Only on your Mac, in the app’s private folder. Clipurr has no server and never sends your
        clips anywhere. If you back up your Mac, your history may be part of that backup.
      </p>
      <p>
        Clipurr makes a backup file only when you ask, and saves it where you choose. The file
        isn’t encrypted, so keep it somewhere safe.
      </p>

      <h2>Touch ID</h2>
      <p>
        If you lock your clips, macOS checks your fingerprint or password and tells Clipurr only
        yes or no.
      </p>

      <h2>Pasting for you</h2>
      <p>
        If you allow it, Clipurr presses ⌘V for you when you pick a clip. It can’t see what you
        type or what’s in other apps. You can turn this off at any time in Settings.
      </p>

      <h2>What we collect</h2>
      <p>
        Nothing. There are no accounts, analytics, ads or tracking in Clipurr, and nothing is
        shared with anyone.
      </p>

      <h2>Buying Clipurr</h2>
      <p>
        Apple handles the payment through the App Store. We never see your name, card or Apple
        Account. Apple gives us sales totals, and crash reports only from people who
        agreed in macOS to share them with app developers. See{" "}
        <a href="https://www.apple.com/legal/privacy/">Apple’s privacy policy</a>.
      </p>

      <h2>You’re in control</h2>
      <ul>
        <li>Delete a single clip, or clear your history.</li>
        <li>Have old clips deleted automatically.</li>
        <li>Pause saving, or leave out apps you choose.</li>
        <li>Content that an app marks as private, such as a password, isn’t saved.</li>
      </ul>

      <h2>This website</h2>
      <p>
        This site has no cookies, analytics or ads. Our hosting provider, Vercel, handles the basic
        details any website needs to load, such as your IP address. See{" "}
        <a href="https://vercel.com/legal/privacy-notice">Vercel’s privacy notice</a>. If you email
        us, we use your address only to reply.
      </p>

      <h2>Changes</h2>
      <p>If this policy changes, the new version and its date will be on this page.</p>

      <h2>Contact</h2>
      <p>
        Nurul Hasan, <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
      </p>
    </article>
  );
}
