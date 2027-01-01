import { HardDrive, Lock, ShieldCheck, UserX } from "lucide-react";

const ITEMS = [
  {
    Icon: HardDrive,
    fill: "linear-gradient(#4FA6FF,#0A6CF0)",
    title: "Local-first experience",
    text: "Your history stays on your device. There’s no cloud sync.",
  },
  {
    Icon: UserX,
    fill: "linear-gradient(#FFAE45,#F27A12)",
    title: "No account required",
    text: "There’s nothing to sign in to.",
  },
  {
    Icon: Lock,
    fill: "linear-gradient(#5FD17C,#1FA24C)",
    title: "You control your data",
    text: "Clear history, pause capture, or exclude apps — anytime.",
  },
];

export default function PrivacySection() {
  return (
    <section className="cs-own" id="privacy">
      <div className="cs-w">
        <p className="cs-tag">
          <ShieldCheck size={16} aria-hidden="true" />
          Privacy first
        </p>
        <h2>
          Your clipboard
          <br /> is yours.
        </h2>
        <p className="cs-lead">
          Clipurr is designed to keep your clipboard history on your Mac. Your copied content
          shouldn’t need to live on someone else’s server.
        </p>
        <ul className="cs-list">
          {ITEMS.map(({ Icon, fill, title, text }) => (
            <li key={title}>
              <span className="cs-ico" style={{ background: fill }}>
                <Icon size={20} strokeWidth={1.8} aria-hidden="true" />
              </span>
              <div>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            </li>
          ))}
        </ul>
        <a className="cs-more" href="/privacy">
          Read the privacy policy
        </a>
      </div>
    </section>
  );
}
