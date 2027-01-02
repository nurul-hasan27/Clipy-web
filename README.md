<p align="center">
  <a href="https://clipurr.vercel.app"><img src="public/images/wordmark.webp" alt="Clipurr" width="340"></a>
</p>

<h3 align="center">The clipboard macOS forgot to build.</h3>

<p align="center">The website for Clipurr, a private clipboard history app for Mac.</p>

<p align="center">
  <a href="https://clipurr.vercel.app"><b>clipurr.vercel.app</b></a>
</p>

<p align="center">
  <a href="https://clipurr.vercel.app">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="public/images/mac-dark.webp">
      <img src="public/images/mac-day.webp" alt="Clipurr open on a MacBook, showing text, links, pictures and files as a grid of tiles" width="820">
    </picture>
  </a>
</p>

<p align="center">
  <img src="public/images/keys.webp" alt="The Command, Shift and V keys, which open Clipurr" width="420">
</p>

## Pages

| Page | What it's for |
|---|---|
| [`/`](https://clipurr.vercel.app/) | Home page |
| [`/privacy`](https://clipurr.vercel.app/privacy) | Privacy policy (the App Store listing links here) |
| [`/support`](https://clipurr.vercel.app/support) | Help and contact (use as the App Store support link) |

## When Clipurr is in the App Store

Paste its link into `APP_STORE_URL` in [`src/lib/site.js`](src/lib/site.js). Until then, the store buttons show a short "coming soon" message. Prices and contact details are in the same file.

## Run it

```bash
npm install
npm run dev
```

`npm run build` writes finished HTML for every page to `dist`. Pushing to `main` updates the live site. The site's address is set at the top of [`scripts/prerender.mjs`](scripts/prerender.mjs).

Built with React and Vite. Fonts are served from the site itself, so visiting it contacts no third parties.

---

Personal project, no license asserted.
