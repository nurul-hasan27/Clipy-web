export const testimonials = [
  {
    quote: "I stopped losing snippets the moment I started using Clipy.",
    author: "Early Clipy user",
    role: "Product Designer",
  },
  {
    quote: "It's one of those tiny utilities you don't appreciate until you can't live without it.",
    author: "Mac user",
    role: "Developer",
  },
  {
    quote: "Copying something twice just to get it back is officially over.",
    author: "Developer",
    role: "Frontend Engineer",
  },
  {
    quote: "Finally — a clipboard manager that actually feels like it belongs on the Mac.",
    author: "Early Clipy user",
    role: "Writer",
  },
];

export const useCases = {
  developers: {
    label: "Developers",
    headline: "Keep commands, snippets and documentation links ready.",
    desc: "Stop re-typing that git command for the fifth time today. Your terminal history, Stack Overflow links, and API keys — one shortcut away.",
    items: ["npm install react", "git rebase -i HEAD~3", "developer.mozilla.org/en-US/docs/Web/API/Clipboard"],
  },
  designers: {
    label: "Designers",
    headline: "Keep colors, references, URLs and creative notes close.",
    desc: "Palette hex codes, Figma links, client feedback, and that perfect reference image — never dig through Slack again.",
    items: ["#6D5BFF — Clipy accent", "figma.com/file/rebrand-2026", "\\\"Make it feel expensive\\\" — client notes"],
  },
  writers: {
    label: "Writers",
    headline: "Recover paragraphs, research and links instantly.",
    desc: "That paragraph you rewrote three times? It's still there. Research tabs, quotes, and citations — all searchable.",
    items: ["\\\"Everything you copy. Nothing forgotten.\\\"", "en.wikipedia.org/wiki/Clipboard", "Draft v3 — introduction paragraph"],
  },
  students: {
    label: "Students",
    headline: "Keep notes, references and copied material organized.",
    desc: "Lecture notes, citation links, code samples from tutorials, and paper excerpts — organized instead of scattered across 40 tabs.",
    items: ["Chapter 4 — Cognitive Load Theory", "scholar.google.com/citations", "Bibliography — APA 7th edition"],
  },
};
