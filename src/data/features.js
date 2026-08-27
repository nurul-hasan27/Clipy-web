export const features = [
  {
    id: "history",
    title: "Never lose\nsomething you copied.",
    description: "Clipy automatically keeps your clipboard history so copying something new never destroys something important.",
    visual: "stack",
  },
  {
    id: "search",
    title: "Find it\nin seconds.",
    description: "Search through your clipboard history instead of trying to remember where you originally copied something.",
    visual: "search",
  },
  {
    id: "pin",
    title: "Keep your\nessentials close.",
    description: "Pin frequently reused snippets, links, commands, addresses and notes.",
    visual: "pinned",
  },
  {
    id: "workflow",
    title: "Designed for\nyour workflow.",
    description: "Whether you're coding, writing, designing or researching, Clipy keeps the things you copy one shortcut away.",
    visual: "workflow",
  },
];

export const clipboardItems = [
  { id: 1, type: "code", content: "npm install react", meta: "From Terminal · 2m ago", pinned: true, icon: "terminal" },
  { id: 2, type: "link", content: "linkedin.com/posts/design-systems-2026", meta: "From Safari · 8m ago", pinned: false, icon: "link" },
  { id: 3, type: "text", content: "Launch checklist — review, ship, celebrate", meta: "From Notes · 14m ago", pinned: true, icon: "file" },
  { id: 4, type: "text", content: "Meeting notes — August 27\n• Roadmap review\n• Clipboard sync discussion", meta: "From Notes · 23m ago", pinned: false, icon: "file" },
  { id: 5, type: "code", content: "const response = await fetch('/api/clipboard')", meta: "From VS Code · 31m ago", pinned: false, icon: "code" },
  { id: 6, type: "image", content: "Design inspiration", subtitle: "palette-2026.png · 2.4 MB", meta: "From Figma · 1h ago", pinned: false, icon: "image" },
  { id: 7, type: "text", content: "4948 9921 3341 8802", meta: "From 1Password · 2h ago", pinned: false, icon: "key" },
  { id: 8, type: "link", content: "github.com/anomalyco/opencode", meta: "From Safari · 3h ago", pinned: true, icon: "link" },
];

export const searchDemoItems = [
  { id: 1, text: "npm install react", type: "Command", time: "2m ago" },
  { id: 2, text: "React component — Button.tsx", type: "File", time: "18m ago" },
  { id: 3, text: "React Router setup guide", type: "Link", time: "1h ago" },
  { id: 4, text: "React deployment notes — Vercel", type: "Note", time: "3h ago" },
  { id: 5, text: "Meeting notes — August 27", type: "Note", time: "4h ago" },
  { id: 6, text: "const response = await fetch(...)", type: "Code", time: "5h ago" },
  { id: 7, text: "Design inspiration — Linear rebrand", type: "Image", time: "1d ago" },
];

export const pinnedItems = [
  { label: "GitHub", value: "github.com/clipy/clipy", icon: "github" },
  { label: "Terminal", value: "npm run dev", icon: "terminal" },
  { label: "Email", value: "hello@clipy.app", icon: "mail" },
  { label: "Code", value: "const app = express()", icon: "code" },
];

export const showcaseItems = [
  { type: "code", title: "npm install lucide-react", time: "Just now", app: "Terminal", pinned: true },
  { type: "link", title: "linear.app/features", time: "3m ago", app: "Arc", pinned: false },
  { type: "text", title: "Q4 planning doc — outline", time: "12m ago", app: "Notion", pinned: true },
  { type: "image", title: "Screenshot 2026-08-27", time: "18m ago", app: "Figma", pinned: false },
  { type: "code", title: "git commit -m \"feat: clipboard history\"", time: "26m ago", app: "VS Code", pinned: false },
  { type: "text", title: "hello@clipy.app", time: "41m ago", app: "Mail", pinned: true },
  { type: "code", title: "const { clipboard } = require('electron')", time: "1h ago", app: "VS Code", pinned: false },
  { type: "link", title: "developer.apple.com/design/human-interface-guidelines", time: "2h ago", app: "Safari", pinned: false },
];
