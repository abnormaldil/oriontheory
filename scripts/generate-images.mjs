/**
 * Builds web-ready brand assets from the supplied Orion Theory logo files
 * (public/brand/logo deliverables/). The logo artwork itself is never redrawn:
 * the supplied SVGs are copied byte-for-byte or rendered by sharp.
 *
 *   public/brand/*.svg         — clean-named copies of the supplied logos
 *   public/brand/orion-theory-mark-512.png — logo for structured data
 *   public/og/*.png            — 1200×630 social images
 *   public/favicon.svg, favicon-32.png, apple-touch-icon.png, icon-192.png, icon-512.png
 *   public/site.webmanifest
 *
 * Run with: npm run og
 */
import sharp from 'sharp';
import { copyFile, mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const out = (p) => resolve(root, 'public', p);
const src = (p) => resolve(root, 'public', 'brand', 'logo deliverables', p);

const C = {
  ink: '#0B0B0F',
  paper: '#FFFFFF',
  cream: '#FFF4E3',
  tomato: '#FF5A36',
  sun: '#FFC93D',
  cobalt: '#2350F5',
  mint: '#3ED99B',
};
// Raster text uses system fonts (librsvg); the site itself uses Archivo.
const BLACK = "'Arial Black', 'Arial Bold', Arial, sans-serif";
const SANS = "Arial, 'Helvetica Neue', sans-serif";
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

// ---------------------------------------------------------------- logo copies
const copies = {
  'brand/lockup-ink.svg': 'lockup-horizontal/orion-theory-horizontal-black-transparent.svg',
  'brand/lockup-paper.svg': 'lockup-horizontal/orion-theory-horizontal-white-transparent.svg',
  'brand/wordmark-ink.svg': 'wordmark/orion-theory-wordmark-black.svg',
  'brand/wordmark-paper.svg': 'wordmark/orion-theory-wordmark-white.svg',
  'brand/mark-ink.svg': 'icon/mark-black.svg',
  'brand/mark-paper.svg': 'icon/mark-white.svg',
};
for (const [to, from] of Object.entries(copies)) {
  await mkdir(dirname(out(to)), { recursive: true });
  await copyFile(src(from), out(to));
  console.log('copied', to);
}
await copyFile(src('icon/favicon-dark.svg'), out('favicon.svg'));
console.log('copied favicon.svg');

/** Embed a supplied SVG file at (x, y) with the given width, keeping its proportions. */
async function place(file, x, y, width) {
  const svg = await readFile(src(file), 'utf8');
  const [, vw, vh] = svg.match(/viewBox="0 0 ([\d.]+) ([\d.]+)"/) ?? [];
  const height = (width * Number(vh)) / Number(vw);
  return svg
    .replace(/<\?xml[^>]*>/, '')
    .replace(/<title>[\s\S]*?<\/title>/, '')
    .replace(/<svg\b[^>]*>/, `<svg x="${x}" y="${y}" width="${width}" height="${height}" viewBox="0 0 ${vw} ${vh}">`);
}

/** Stacked colour panels rising from the bottom edge (the site's hero motif). */
const stack = (x, y, w, colors) =>
  colors
    .map(
      (c, i) =>
        `<rect x="${x + i * 18}" y="${y + i * 62}" width="${w - i * 36}" height="400" rx="34" fill="${c}"/>`,
    )
    .join('');

// ---------------------------------------------------------------- OG images
async function brandOg() {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="${C.ink}"/>
  ${await place('lockup-horizontal/orion-theory-horizontal-white-transparent.svg', 210, 92, 780)}
  ${stack(140, 420, 920, [C.sun, C.cobalt, C.tomato])}
</svg>`;
}

async function articleOg(lines, category) {
  const text = lines
    .map(
      (l, i) =>
        `<text x="64" y="${262 + i * 84}" font-family="${BLACK}" font-style="italic" font-size="66" fill="${C.ink}" letter-spacing="-2">${esc(l)}</text>`,
    )
    .join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="${C.mint}"/>
  ${await place('lockup-horizontal/orion-theory-horizontal-black-transparent.svg', 52, 44, 250)}
  <text x="64" y="172" font-family="${SANS}" font-weight="700" font-size="26" fill="${C.ink}">Journal · ${esc(category)}</text>
  ${text}
  ${await place('icon/mark-black.svg', 860, 250, 300)}
  <text x="64" y="590" font-family="${SANS}" font-weight="700" font-size="22" fill="${C.ink}">oriontheory.store/journal</text>
</svg>`;
}

async function png(input, file, size) {
  const path = out(file);
  await mkdir(dirname(path), { recursive: true });
  const isMarkup = typeof input === 'string' && input.trimStart().startsWith('<');
  let img = sharp(isMarkup ? Buffer.from(input) : input, { density: 300 });
  if (size) img = img.resize(size, size);
  await img.png({ compressionLevel: 9 }).toFile(path);
  console.log('wrote', file);
}

await png(await brandOg(), 'og/orion-theory.png');
// og/what-flag.png is the Play Store feature graphic: see import-what-flag-assets.mjs.
await png(await articleOg(['Meet Orion Theory:', 'Our First Game Is', 'What Flag'], 'Studio'), 'og/meet-orion-theory-what-flag.png');

// Square logo on paper for structured data (Organization.logo).
await png(
  `<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="0 0 512 512"><rect width="512" height="512" fill="${C.paper}"/>${await place('icon/mark-black.svg', 0, 0, 512)}</svg>`,
  'brand/orion-theory-mark-512.png',
);
await png(src('icon/app-icon-dark.svg'), 'apple-touch-icon.png', 180);
await png(src('icon/app-icon-dark.svg'), 'icon-192.png', 192);
await png(src('icon/app-icon-dark.svg'), 'icon-512.png', 512);
await png(src('icon/favicon-dark.svg'), 'favicon-32.png', 32);

await writeFile(
  out('site.webmanifest'),
  JSON.stringify(
    {
      name: 'Orion Theory',
      short_name: 'Orion Theory',
      icons: [
        { src: '/icon-192.png', sizes: '192x192', type: 'image/png' },
        { src: '/icon-512.png', sizes: '512x512', type: 'image/png' },
      ],
      theme_color: C.paper,
      background_color: C.paper,
      display: 'browser',
    },
    null,
    2,
  ) + '\n',
);
console.log('wrote site.webmanifest');
