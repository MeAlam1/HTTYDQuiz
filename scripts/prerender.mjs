import {mkdir, readFile, rm, writeFile} from "node:fs/promises";
import {dirname, join, resolve} from "node:path";
import {fileURLToPath, pathToFileURL} from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const dist = join(root, "dist");
const ssrDir = join(root, "dist-ssr");

const ssr = await import(pathToFileURL(join(ssrDir, "entry-server.js")).href);
const {render, headTags, ROUTES, NOT_FOUND, REDIRECTS, SITE, ADS, NEEDS_CONSENT} = ssr;

const template = await readFile(join(dist, "index.html"), "utf8");
const manifest = JSON.parse(await readFile(join(dist, ".vite", "manifest.json"), "utf8"));

function preloadsFor(page) {
    const seen = new Set();
    const walk = (key) => {
        const chunk = manifest[key];
        if (!chunk || seen.has(chunk.file)) return;
        seen.add(chunk.file);
        (chunk.imports || []).forEach(walk);
    };
    walk(`src/pages/${page}.jsx`);
    return [...seen].map((f) => `<link rel="modulepreload" crossorigin href="/${f}">`).join("\n    ");
}

function consentHead() {
    if (!NEEDS_CONSENT) return "";
    const tags = [
        `<script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag("consent","default",{ad_storage:"denied",ad_user_data:"denied",ad_personalization:"denied",analytics_storage:"denied",functionality_storage:"granted",security_storage:"granted",wait_for_update:500});gtag("set","ads_data_redaction",true);</script>`,
    ];
    if (ADS.enabled) {
        tags.push(
            `<meta name="google-adsense-account" content="${ADS.client}">`,
            `<link rel="preconnect" href="https://fundingchoicesmessages.google.com" crossorigin>`,
            `<script async src="https://fundingchoicesmessages.google.com/i/${ADS.publisherId}?ers=1"></script>`,
            `<script>(function(){function s(){if(!window.frames.googlefcPresent){if(document.body){var i=document.createElement("iframe");i.style.cssText="width:0;height:0;border:none;z-index:-1000;left:-1000px;top:-1000px;display:none";i.name="googlefcPresent";document.body.appendChild(i)}else setTimeout(s,0)}}s()})();</script>`
        );
    }
    return tags.join("\n    ");
}

const consent = consentHead();

function page(route, html) {
    return template
        .replace(`<template id="app-head"></template>`, `${headTags(route)}\n    ${preloadsFor(route.page)}`)
        .replace(`<template id="app-consent"></template>`, consent)
        .replace(
            `<div id="root"></div>`,
            `<div id="root" data-page="${route.page}" data-path="${route.path}">${html}</div>`
        );
}

async function write(file, content) {
    const target = join(dist, file);
    await mkdir(dirname(target), {recursive: true});
    await writeFile(target, content);
}

for (const route of ROUTES) {
    const file = route.path === "/" ? "index.html" : `${route.path.replace(/^\//, "")}index.html`;
    await write(file, page(route, render(route)));
}
await write("404.html", page(NOT_FOUND, render(NOT_FOUND)));

for (const [from, to] of Object.entries(REDIRECTS)) {
    const url = `${SITE.url}${to}`;
    await write(
        from.replace(/^\//, ""),
        `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Moved</title>` +
        `<link rel="canonical" href="${url}"><meta http-equiv="refresh" content="0; url=${to}">` +
        `</head><body><p>This page has moved to <a href="${to}">${url}</a>.</p></body></html>`
    );
}

const today = new Date().toISOString().slice(0, 10);
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${ROUTES.map(
    (r) => `  <url>
    <loc>${SITE.url}${r.path}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${r.changefreq}</changefreq>
    <priority>${r.priority.toFixed(1)}</priority>
  </url>`
).join("\n")}
</urlset>
`;
await write("sitemap.xml", sitemap);
await write("robots.txt", `User-agent: *\nAllow: /\n\nSitemap: ${SITE.url}/sitemap.xml\n`);

const adsTxt = ADS.publisherId
    ? `google.com, ${ADS.publisherId}, DIRECT, f08c47fec0942fa0\n`
    : `# Replace pub-XXXXXXXXXXXXXXXX with your AdSense publisher ID by setting VITE_ADSENSE_CLIENT.\ngoogle.com, pub-XXXXXXXXXXXXXXXX, DIRECT, f08c47fec0942fa0\n`;
await write("ads.txt", adsTxt);

const host = new URL(SITE.url).hostname;
if (host !== "localhost" && host !== "127.0.0.1") await write("CNAME", `${host}\n`);
await write(".nojekyll", "");

await rm(ssrDir, {recursive: true, force: true});
await rm(join(dist, ".vite"), {recursive: true, force: true});

console.log(`Prerendered ${ROUTES.length} pages + 404 for ${SITE.url} (ads ${ADS.enabled ? "on" : "off"}).`);
