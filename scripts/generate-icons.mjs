import sharp from "sharp";
import {readFile, writeFile} from "node:fs/promises";

const pub = new URL("../public/", import.meta.url);
const svg = await readFile(new URL("favicon.svg", pub));

const maskable = Buffer.from(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" fill="#0d1424"/>` +
    `<g transform="translate(9.6 9.6) scale(0.7)">${svg.toString().replace(/<\/?svg[^>]*>/g, "")}</g></svg>`
);

const png = (input, size) => sharp(input, {density: 512}).resize(size, size).png({compressionLevel: 9}).toBuffer();

await writeFile(new URL("icon-192.png", pub), await png(svg, 192));
await writeFile(new URL("icon-512.png", pub), await png(svg, 512));
await writeFile(new URL("icon-maskable-512.png", pub), await png(maskable, 512));
await writeFile(new URL("apple-touch-icon.png", pub), await png(maskable, 180));

const ico32 = await png(svg, 32);
const header = Buffer.alloc(22);
header.writeUInt16LE(0, 0);
header.writeUInt16LE(1, 2);
header.writeUInt16LE(1, 4);
header.writeUInt8(32, 6);
header.writeUInt8(32, 7);
header.writeUInt16LE(1, 10);
header.writeUInt16LE(32, 12);
header.writeUInt32LE(ico32.length, 14);
header.writeUInt32LE(22, 18);
await writeFile(new URL("favicon.ico", pub), Buffer.concat([header, ico32]));

const logo = svg.toString().replace(/<\/?svg[^>]*>/g, "").replace(/id="g"/, 'id="lg"').replace("url(#g)", "url(#lg)");
const og = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    <radialGradient id="bg" cx="50%" cy="0%" r="90%"><stop offset="0" stop-color="#2a1a1a"/><stop offset="0.55" stop-color="#0d1424"/><stop offset="1" stop-color="#080c18"/></radialGradient>
  </defs>
  <rect width="1200" height="630" fill="url(#bg)"/>
  <g fill="#1d2741">${Array.from({length: 24}, (_, i) => `<circle cx="${760 + (i % 6) * 72}" cy="${150 + Math.floor(i / 6) * 90}" r="30"/>`).join("")}</g>
  <g fill="none" stroke="#ff8a4c" stroke-width="4"><circle cx="832" cy="240" r="30"/><circle cx="976" cy="330" r="30"/><circle cx="1048" cy="150" r="30"/></g>
  <g transform="translate(90 110) scale(1.6)">${logo}</g>
  <text x="90" y="300" font-family="Segoe UI, Arial, sans-serif" font-size="88" font-weight="800" fill="#e8ecf4">HTTYD Quiz</text>
  <text x="90" y="372" font-family="Segoe UI, Arial, sans-serif" font-size="44" font-weight="700" fill="#ff8a4c">Can you name every dragon?</text>
  <text x="90" y="470" font-family="Segoe UI, Arial, sans-serif" font-size="30" fill="#a5afc4">100+ species · films, series &amp; games · free</text>
  <text x="90" y="560" font-family="Segoe UI, Arial, sans-serif" font-size="24" fill="#6b7896">Unofficial fan quiz</text>
</svg>`);
await writeFile(new URL("og-image.png", pub), await sharp(og).png({compressionLevel: 9}).toBuffer());

console.log("Icons and og-image.png written to public/");
