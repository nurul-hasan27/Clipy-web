# Clipurr website

The website for Clipurr, a private clipboard history app for Mac.

| Page | What it's for |
|---|---|
| `/` | Home page |
| `/privacy` | Privacy policy (the App Store listing links here) |
| `/support` | Help and contact (use as the App Store support link) |

## When Clipurr is in the App Store

Paste its link into `APP_STORE_URL` in [`src/lib/site.js`](src/lib/site.js). Until then, the store buttons show a short "coming soon" message. Prices and contact details are in the same file.

## Run it

```bash
npm install
npm run dev
```

`npm run build` writes finished HTML for every page to `dist`. On Vercel, page addresses use the project's production domain automatically.

Built with React and Vite. Fonts are served from the site itself, so visiting it contacts no third parties.

---

Personal project, no license asserted.
