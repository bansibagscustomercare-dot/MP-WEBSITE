// Post-build: writes a static HTML file for every public page, with the real title, description,
// canonical, JSON-LD and the page text inside <div id="root">. Search engines and AI crawlers that
// do not run JavaScript then see the full content; React replaces it when the app loads.
// Runs automatically after `yarn build` (postbuild). Never fails the build.
import { readFileSync, writeFileSync, mkdirSync, mkdtempSync, existsSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, dirname } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

try {
  const root = join(dirname(fileURLToPath(import.meta.url)), "..");
  const buildDir = join(root, "build");
  // Strip anything a previous run added, so running twice never duplicates tags.
  const template = readFileSync(join(buildDir, "index.html"), "utf8")
    .replace(/<title data-rh="true">[\s\S]*?<\/title>/g, "")
    .replace(/<(meta|link|script)\b[^>]*data-rh="true"[^>]*?(\/>|>(?:[\s\S]*?<\/script>)?)/g, "")
    .replace(/<style>\[data-prerender\][^<]*<\/style>/g, "")
    .replace(/<div id="root">[\s\S]*?<\/div><\/div>(?=<script|<\/body>|<noscript)/, '<div id="root"></div>');
  if (!template.includes('<title>') && !template.includes('<title ')) { /* original title was removed by a prior run; keep going */ }

  // Load the data modules (plain ES modules) through temp .mjs copies.
  const tmp = mkdtempSync(join(tmpdir(), "mp-pre-"));
  for (const f of ["site", "products", "faqs", "categorySeo", "blogPosts"]) {
    let src = readFileSync(join(root, `src/data/${f}.js`), "utf8");
    src = src.replace(/from "\.\/(\w+)"/g, 'from "./$1.mjs"');
    writeFileSync(join(tmp, `${f}.mjs`), src);
  }
  const load = (f) => import(pathToFileURL(join(tmp, `${f}.mjs`)).href);
  const { SITE } = await load("site");
  const { products, categories, categoryLabel } = await load("products");
  const { homeFaqs, exportFaqs, faqJsonLd } = await load("faqs");
  const { categorySeo } = await load("categorySeo");
  const { blogPosts } = await load("blogPosts");

  const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  const faqHtml = (faqs) => faqs.map((f) => `<h3>${esc(f.q)}</h3><p>${esc(f.a)}</p>`).join("");
  const nav = `<nav><a href="/">Home</a> <a href="/products">Products</a> <a href="/export">Export</a> <a href="/blog">Guides</a> <a href="/about">About</a> <a href="/contact">Contact</a></nav>`;
  const org = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE.name,
    url: SITE.domain,
    logo: `${SITE.domain}/logo.png`,
    foundingDate: String(SITE.founded),
    parentOrganization: { "@type": "Organization", name: "Metro Engineering", url: SITE.metroUrl },
    address: { "@type": "PostalAddress", streetAddress: SITE.addressFull, addressLocality: "Ahmedabad", addressRegion: "Gujarat", addressCountry: "IN" },
    telephone: [SITE.phonePrimary, SITE.phoneSecondary],
    email: SITE.email,
  };

  const pages = [];
  pages.push({
    path: "/",
    title: "Concrete Mixer Machine and Spare Parts Manufacturer in India | MP Brand, Ahmedabad",
    desc: "MP Brand makes manual and engine operated concrete mixer machines and cast iron mixer parts in Ahmedabad. Drums, ring gears, shafts, yokes and more. 35+ years. Supplied across India, exported to Africa and the Middle East.",
    body: `<h1>Concrete mixer machines and cast iron parts</h1><p>MP Brand is an Ahmedabad-based manufacturer of concrete mixer machines and spare parts, a brand of Metro Engineering. We sell the complete mixer machine, manual and engine operated, and make 65+ cast iron and steel parts, plus complete machines, including mixer drums, Miller and Sayaji ring gears, bevel and drum shafts, yokes, bearing pedestals and pulleys. Founded in ${SITE.founded}, we supply mixer makers, dealers and contractors across India and export to Africa and the Middle East. GST and IEC registered.</p><h2>Frequently asked questions</h2>${faqHtml(homeFaqs)}`,
    ld: [org, faqJsonLd(homeFaqs)],
  });
  pages.push({
    path: "/export",
    title: "Concrete Mixer Machine and Parts Exporter from India | Africa and Middle East | MP Brand",
    desc: "MP Brand exports concrete mixer machines and cast iron mixer parts from Ahmedabad to Africa and the Middle East. Machines are dismantled and shipped with all parts required. Send a sample or drawing for a quote.",
    body: `<h1>From Ahmedabad to Africa and the Middle East.</h1><p>MP Brand is an Indian exporter of concrete mixer spare parts, shipping from Ahmedabad to buyers in Africa and the Middle East. We make 65+ cast iron and steel parts, including drums, ring gears, shafts and yokes, and we also sell the complete concrete mixer machine, manual and engine operated, which for export we dismantle and send with all the parts required. We are GST and IEC registered. Send us a sample, drawing or photo with the part name and we will quote.</p><h2>Export FAQ</h2>${faqHtml(exportFaqs)}`,
    ld: [org, faqJsonLd(exportFaqs)],
  });
  pages.push({
    path: "/products",
    title: `Concrete Mixer Spare Parts Catalogue, 65+ Parts | MP Brand`,
    desc: `Browse 65+ concrete mixer spare parts from MP Brand: drums, ring gears, shafts, bearings, pedestals, pulleys, clutch and brake parts. Supplied across India, exported to Africa and the Middle East.`,
    body: `<h1>Our products</h1><p>65+ concrete mixer spare parts made in cast iron as standard, or in mild steel or other material to your requirement.</p>` +
      categories.filter((c) => c.id !== "all").map((c) => `<h2>${esc(c.label)}</h2><p>${esc(categorySeo[c.id]?.answer || "")}</p><ul>${products.filter((p) => p.category === c.id).map((p) => `<li><a href="/products/${p.slug}">${esc(p.name)}</a></li>`).join("")}</ul>`).join(""),
    ld: [org],
  });
  for (const p of products) {
    const cat = categoryLabel(p.category);
    const isM = p.category === "machines";
    const machineFaqs = [
      { q: `What is ${p.name}?`, a: `${p.detail} It is made by ${SITE.name} in Ahmedabad.` },
      { q: `How do I get a quote for ${p.name}?`, a: `Message ${SITE.phonePrimary} on WhatsApp or email ${SITE.email}. Send your city or country and the quantity you need.` },
      { q: `Do you supply ${p.name} in India and for export?`, a: "Yes. We supply across India and export to Africa and the Middle East." },
    ];
    const specHtml = p.specs ? `<ul>${p.specs.map((x) => `<li>${esc(x.label)}: ${esc(x.value)}</li>`).join("")}</ul>` : "";
    const faqs = p.faqs || (isM ? machineFaqs : [
      { q: `What is ${p.name}?`, a: `${p.detail} It is made by ${SITE.name} in Ahmedabad for concrete mixer machines.` },
      { q: `What material is the ${p.name} made of?`, a: "Cast iron as standard. We can also make it in mild steel (MS) or another material as you require." },
      { q: `Can you make ${p.name} from a sample or drawing?`, a: "Yes. Send a sample, drawing or clear photos with the key dimensions and tooth count, and we will make the part to match." },
      { q: `Do you supply ${p.name} in India and for export?`, a: `Yes. We supply across India and export to Africa and the Middle East. Message ${SITE.phonePrimary} on WhatsApp or email ${SITE.email} for a quote.` },
    ]);
    pages.push({
      path: `/products/${p.slug}`,
      title: isM ? `${p.name} | ${SITE.name}, Ahmedabad` : `${p.name} | Concrete Mixer Part | ${SITE.name}`,
      desc: p.seoDesc || (isM ? `${p.name} by ${SITE.name}, Ahmedabad. ${p.detail} Get a quote on WhatsApp. Supplied across India, exported to Africa and the Middle East.` : `${p.name}: ${p.detail} Made in cast iron by ${SITE.name}, Ahmedabad, to your sample or drawing. Supplied across India, exported to Africa and the Middle East.`),
      body: `<h1>${esc(p.name)}</h1><p>${esc(cat)}. ${esc(p.detail)} ${esc(p.note || "")} ${p.category === "machines" ? "" : "Made in cast iron as standard, or in mild steel or another material to your requirement."} Supplied across India and exported to Africa and the Middle East.</p>${specHtml}<h2>${esc(p.name)}: common questions</h2>${faqHtml(faqs)}`,
      ld: [
        { "@context": "https://schema.org", "@type": "Product", name: p.name, description: p.detail, brand: { "@type": "Brand", name: SITE.name }, manufacturer: { "@type": "Organization", name: SITE.name, url: SITE.domain }, category: isM ? "Complete machines" : `Concrete mixer machine parts > ${cat}`, ...(p.specs ? { additionalProperty: p.specs.map((x) => ({ "@type": "PropertyValue", name: x.label, value: x.value })) } : {}), image: p.image ? `${SITE.domain}${p.image}` : undefined, url: `${SITE.domain}/products/${p.slug}` },
        faqJsonLd(faqs),
      ],
    });
  }
  pages.push({
    path: "/blog",
    title: "Concrete Mixer Parts Guides and Blog | MP Brand",
    desc: "Buyer guides on concrete mixer spare parts: how to order from a sample, identify a ring gear, cast iron vs mild steel, and importing from India.",
    body: `<h1>Mixer parts guides</h1>${blogPosts.map((b) => `<h2><a href="/blog/${b.slug}">${esc(b.title)}</a></h2><p>${esc(b.answer)}</p>`).join("")}`,
    ld: [org],
  });
  for (const b of blogPosts) {
    const body = b.blocks.map((x) => (x.t === "h2" ? `<h2>${esc(x.x)}</h2>` : x.t === "p" ? `<p>${esc(x.x)}</p>` : `<${x.t}>${x.x.map((i) => `<li>${esc(i)}</li>`).join("")}</${x.t}>`)).join("");
    pages.push({
      path: `/blog/${b.slug}`,
      title: `${b.title} | ${SITE.name}`,
      desc: b.answer.length > 158 ? `${b.answer.slice(0, 155).trimEnd()}...` : b.answer,
      body: `<h1>${esc(b.title)}</h1><p>${esc(b.answer)}</p>${body}<h2>Common questions</h2>${faqHtml(b.faqs)}`,
      ld: [
        { "@context": "https://schema.org", "@type": "Article", headline: b.title, description: b.answer, datePublished: b.date, dateModified: b.date, mainEntityOfPage: `${SITE.domain}/blog/${b.slug}`, author: { "@type": "Organization", name: SITE.name }, publisher: { "@type": "Organization", name: SITE.name } },
        faqJsonLd(b.faqs),
      ],
    });
  }

  let count = 0;
  for (const pg of pages) {
    const url = `${SITE.domain}${pg.path}`;
    const head = [
      `<style>[data-prerender]{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}</style>`,
      `<title data-rh="true">${esc(pg.title)}</title>`,
      `<meta data-rh="true" name="description" content="${esc(pg.desc)}"/>`,
      `<link data-rh="true" rel="canonical" href="${url}"/>`,
      `<meta data-rh="true" property="og:type" content="website"/>`,
      `<meta data-rh="true" property="og:site_name" content="${esc(SITE.name)}"/>`,
      `<meta data-rh="true" property="og:title" content="${esc(pg.title)}"/>`,
      `<meta data-rh="true" property="og:description" content="${esc(pg.desc)}"/>`,
      `<meta data-rh="true" property="og:url" content="${url}"/>`,
      ...(pg.ld || []).map((j) => `<script data-rh="true" type="application/ld+json">${JSON.stringify(j).replace(/</g, "\\u003c")}</script>`),
    ].join("");
    let html = template
      .replace(/<title>[\s\S]*?<\/title>/, "")
      .replace(/<meta name="description"[^>]*>/, "")
      .replace("</head>", `${head}</head>`)
      .replace('<div id="root"></div>', `<div id="root"><div data-prerender="true">${nav}${pg.body}</div></div>`);
    const dir = pg.path === "/" ? buildDir : join(buildDir, pg.path);
    mkdirSync(dir, { recursive: true });
    writeFileSync(join(dir, "index.html"), html);
    count++;
  }
  console.log(`prerender: ${count} pages written`);
} catch (e) {
  console.warn("prerender skipped:", e && e.message);
}
