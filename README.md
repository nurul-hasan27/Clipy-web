# Clipy — Clipboard Manager for Mac

> **Everything you copy. Nothing forgotten.**

Clipy remembers everything you copy on your Mac. Search, organize and reuse your clipboard history instantly — beautiful, private, and native.

This is a **production-quality marketing landing page** for the fictional Mac clipboard manager **Clipy**. It is designed to feel like a premium Apple-adjacent productivity product (inspired by the information architecture of [Paste](https://pasteapp.io/) — but with 100% original copy, visuals, and code).

---

## ✨ Features

- **Sticky floating navbar** with scroll elevation + hamburger mobile menu
- **Spectacular hero** with custom-built Mac window mockup + parallax
- **Trust strip** + 4 feature cards (stack, search, pinned, workflow visuals)
- **Product showcase** (dark section) with filterable clipboard UI + ⌘ ⇧ V hint
- **Interactive search demo** — type to filter real clipboard items
- **Pinning demo** — click to pin/unpin cards
- **Privacy section** — local-first messaging + visual
- **Use-case tabs** — Developers / Designers / Writers / Students
- **Made for Mac** — keyboard shortcuts, native UI conventions
- **Testimonials** (fictional, anonymized), **funny easter egg**, **final CTA**
- **Premium footer** + fully responsive (1440 → 375px) + accessible + fast

All download buttons trigger a real DMG download via `/download`.

---

## 🛠 Tech Stack

- **React 19** + **Vite 8**
- Plain **CSS** (design tokens via CSS variables)
- **Lucide React** for icons
- **Express 5** for the tiny production server
- No Next.js / TypeScript / Redux / DB / Auth — intentionally minimal

---

## 📁 Project Structure

```
src/
  components/
    Navbar.jsx
    Hero.jsx
    TrustStrip.jsx
    FeatureSection.jsx
    ProductShowcase.jsx
    SearchExperience.jsx
    PinningSection.jsx
    PrivacySection.jsx
    UseCases.jsx
    MacFeel.jsx
    Testimonials.jsx
    FunnyMoment.jsx
    DownloadCTA.jsx
    Footer.jsx
  data/
    features.js
    testimonials.js
  App.jsx
  main.jsx
  index.css
public/
  favicon.svg
  robots.txt
  Clipy.dmg          ← put the real installer here
server/
  server.js          ← serves dist/ + /download
  downloads/
    Clipy.dmg        ← alternative location
dist/                ← production build (generated)
package.json
vite.config.js
```

---

## 🚀 Installation

```bash
npm install
```

---

## 💻 Development

```bash
# Frontend only (Vite dev server on http://localhost:5173)
npm run dev

# Full stack: in one terminal run the download server
npm start
# Then in another terminal run vite dev — /download is proxied to :3000
```

> The Vite config proxies `/download` → `http://localhost:3000` during `npm run dev`, so the download button works in development too.

---

## 📦 Production Build

```bash
npm run build   # builds to dist/
npm start       # serves dist/ on http://localhost:3000 + /download
```

`npm start` does:
1. Serves the React production build from `dist/`.
2. Serves `GET /download` → `Clipy.dmg` with `Content-Disposition: attachment; filename="Clipy.dmg"`.
3. Returns a clear 404 JSON if the DMG is missing instead of crashing.

Checklist:
- `npm install` ✓
- `npm run dev` ✓
- `npm run build` ✓
- `npm start` ✓
- `GET /download` returns the DMG with correct headers

---

## 📥 Where to put Clipy.dmg

The server checks these locations in order:

1. `public/Clipy.dmg`
2. `server/downloads/Clipy.dmg`
3. `dist/Clipy.dmg` (auto-copied from `public/` at build time)

Place the real installer in `public/Clipy.dmg` — it will be copied to `dist/` on build and served both statically and via `/download`.

A 101-byte placeholder already exists so the endpoint is testable immediately.

```bash
curl -I http://localhost:3000/download
# Content-Type: application/octet-stream
# Content-Disposition: attachment; filename="Clipy.dmg"
```

The frontend triggers downloads without navigating away (creates a temporary `<a download>` element).

---

## 🌐 Deployment

Any Node-compatible host (VPS, Render, Railway, Fly, etc.):

```bash
npm install
npm run build
npm start
# PORT env var is respected (defaults to 3000)
```

Ensure `public/Clipy.dmg` (or `server/downloads/Clipy.dmg`) exists on the server.

`GET /` serves the landing page, `GET /download` serves the DMG.

---

## 🎨 Design Notes

- **Accent**: warm indigo/violet gradient (`#6D5BFF → #a78bfa → #c084fc`), used for CTAs, highlights, and decorative details only.
- **Typography**: `Instrument Sans` + `JetBrains Mono` (Google Fonts), system fallbacks.
- **Color system**: near-black / white / soft gray neutrals, with dark sections for contrast.
- Inspiration from Apple / Linear / Raycast information architecture — all visuals, copy, and code are original.

---

## ♿ Accessibility

- Semantic headings, proper `<button>` / `<a>` elements, keyboard navigation, visible `:focus-visible`, `aria-label` where needed, `prefers-reduced-motion` support, sufficient contrast.

---

## 📄 License

Demo project — no license asserted. Do not reuse Paste's proprietary assets.
