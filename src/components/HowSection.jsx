const STEPS = [
  { title: "Copy", keys: ["⌘", "C"], say: "Command C", text: "Copy the way you always do. Clipurr keeps it." },
  { title: "Open", keys: ["⌘", "⇧", "V"], say: "Command Shift V", text: "From any app, open everything you’ve copied." },
  { title: "Pick", keys: ["⌘", "V"], say: "Command V", text: "Choose a clip, and it’s ready to paste." },
];

export default function HowSection() {
  return (
    <section className="ws-s" id="how">
      <h2>Copy. Open. Pick.</h2>
      <p className="ws-p">Three quick moves, and you know all of Clipurr.</p>
      <ol className="ws-how">
        {STEPS.map(({ title, keys, say, text }) => (
          <li className="ws-c" key={title}>
            <span className="ws-keys" role="img" aria-label={say}>
              {keys.map((key) => (
                <kbd key={key}>{key}</kbd>
              ))}
            </span>
            <h3>{title}</h3>
            <p>{text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
