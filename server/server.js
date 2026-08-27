import express from "express";
import path from "path";
import fs from "fs";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3000;

// Resolve project root (one level up from server/)
const root = path.resolve(__dirname, "..");
const distDir = path.join(root, "dist");
const publicDir = path.join(root, "public");

// Possible DMG locations (checked in order)
const dmgCandidates = [
  path.join(publicDir, "Clipy.dmg"),
  path.join(root, "server", "downloads", "Clipy.dmg"),
  path.join(distDir, "Clipy.dmg"),
];

function findDmg() {
  for (const p of dmgCandidates) {
    if (fs.existsSync(p)) return p;
  }
  return null;
}

// Download endpoint — must come before static middleware
app.get("/download", (req, res) => {
  const dmgPath = findDmg();
  if (!dmgPath) {
    return res.status(404).json({
      error: "Clipy.dmg not found",
      hint: "Place Clipy.dmg in public/ or server/downloads/",
      searched: dmgCandidates,
    });
  }
  res.setHeader("Content-Type", "application/octet-stream");
  res.setHeader("Content-Disposition", 'attachment; filename="Clipy.dmg"');
  res.setHeader("Cache-Control", "no-cache");
  const stat = fs.statSync(dmgPath);
  res.setHeader("Content-Length", stat.size);
  const stream = fs.createReadStream(dmgPath);
  stream.pipe(res);
  stream.on("error", (err) => {
    console.error("Download stream error:", err);
    if (!res.headersSent) res.status(500).json({ error: "Failed to stream DMG" });
  });
});

// Health check
app.get("/health", (_req, res) => res.json({ ok: true }));

// Serve static production build if it exists
if (fs.existsSync(distDir)) {
  app.use(express.static(distDir, { fallthrough: true }));
  // SPA fallback — serve index.html for non-file routes
  app.use((req, res, next) => {
    if (req.path.startsWith("/download") || req.path.startsWith("/health")) return next();
    // only fallback for GET and if no file extension
    if (req.method !== "GET") return next();
    const ext = path.extname(req.path);
    if (ext && ext !== ".html") return next();
    const indexPath = path.join(distDir, "index.html");
    if (fs.existsSync(indexPath)) return res.sendFile(indexPath);
    next();
  });
} else {
  app.get("/", (_req, res) => {
    res.send(
      `<h1>Clipy dev mode</h1><p>Run <code>npm run build</code> first, or use <code>npm run dev</code> for development.</p><p><a href="/download">Test /download</a></p>`
    );
  });
}

// 404 for unmatched assets
app.use((req, res) => {
  res.status(404).json({ error: "Not found", path: req.path });
});

app.listen(PORT, () => {
  console.log(`Clipy server listening on http://localhost:${PORT}`);
  const dmg = findDmg();
  if (dmg) console.log(`DMG found at: ${dmg}`);
  else console.warn(`Warning: Clipy.dmg not found. Searched:\n  - ${dmgCandidates.join("\n  - ")}\nPlace a file there to enable downloads.`);
});
