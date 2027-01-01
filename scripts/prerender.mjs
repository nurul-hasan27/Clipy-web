// Turns the built app into one finished HTML file per page, so every page (the privacy policy
// above all) can be read without JavaScript.
import { readFileSync, writeFileSync } from "node:fs";
import { NOT_FOUND, ROUTES, render } from "../node_modules/.clipurr-ssr/server.js";

// Vercel provides the project's current production domain, so a renamed domain needs no change here.
const site = `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL ?? "clipy-lac.vercel.app"}`;
const template = readFileSync("dist/index.html", "utf8");
const escape = (text) => text.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

function head({ path, title, description }) {
  const t = escape(title);
  const d = escape(description);
  if (!path) return `<title>${t}</title>\n    <meta name="robots" content="noindex" />`;
  const url = site + path;
  const image = `${site}/images/share.png`;
  return [
    `<title>${t}</title>`,
    `<meta name="description" content="${d}" />`,
    `<link rel="canonical" href="${url}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="Clipurr" />`,
    `<meta property="og:title" content="${t}" />`,
    `<meta property="og:description" content="${d}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:image" content="${image}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:image:alt" content="Clipurr, clipboard history for Mac" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
  ].join("\n    ");
}

for (const page of [...ROUTES, NOT_FOUND]) {
  const html = template
    .replace(/<title>.*<\/title>/, () => head(page))
    .replace('<div id="root"></div>', () => `<div id="root">${render(page.path ?? "/404")}</div>`);
  writeFileSync(`dist/${page.file}`, html);
}

writeFileSync("dist/robots.txt", `User-agent: *\nAllow: /\n\nSitemap: ${site}/sitemap.xml\n`);
writeFileSync(
  "dist/sitemap.xml",
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${ROUTES.map(
    ({ path }) => `  <url><loc>${site}${path}</loc></url>`
  ).join("\n")}\n</urlset>\n`
);
console.log(`Prerendered ${ROUTES.length + 1} pages for ${site}`);
