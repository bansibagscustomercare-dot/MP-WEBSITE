// Rebuilds public/sitemap.xml from src/data/products.js (run after adding/removing products):
//   node scripts/generate-sitemap.mjs
import { readFileSync, writeFileSync, mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, dirname } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const SITE = readFileSync(join(root, "src/data/site.js"), "utf8").match(/domain:\s*"([^"]+)"/)[1].replace(/\/$/, "");

// products.js has no imports, so a temp .mjs copy can be imported directly.
const tmp = mkdtempSync(join(tmpdir(), "mp-"));
writeFileSync(join(tmp, "products.mjs"), readFileSync(join(root, "src/data/products.js"), "utf8"));
const { products } = await import(pathToFileURL(join(tmp, "products.mjs")).href);

const blogSlugs = [...readFileSync(join(root, "src/data/blogPosts.js"), "utf8").matchAll(/slug:\s*"([^"]+)"/g)].map((m) => m[1]);
const catIds = [...readFileSync(join(root, "src/data/categorySeo.js"), "utf8").matchAll(/^\s{2}"?([a-z-]+)"?:\s*\{$/gm)].map((m) => m[1]);

const today = new Date().toISOString().slice(0, 10);
const pages = [
  ["/", "monthly", "1.0"],
  ["/products", "monthly", "0.9"],
  ["/export", "monthly", "0.8"],
  ["/blog", "weekly", "0.8"],
  ["/about", "yearly", "0.7"],
  ["/contact", "yearly", "0.7"],
  ...catIds.map((c) => [`/products?category=${c}`, "monthly", "0.8"]),
  ...blogSlugs.map((b) => [`/blog/${b}`, "monthly", "0.7"]),
  ...products.map((p) => [`/products/${p.slug}`, "monthly", "0.8"]),
];

const xml =
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
  pages
    .map(([loc, freq, pr]) => `  <url>\n    <loc>${SITE}${loc}</loc>\n    <lastmod>${today}</lastmod>\n    <changefreq>${freq}</changefreq>\n    <priority>${pr}</priority>\n  </url>`)
    .join("\n") +
  `\n</urlset>\n`;

writeFileSync(join(root, "public/sitemap.xml"), xml);
console.log(`sitemap.xml written: ${pages.length} URLs (${products.length} products)`);
