// Writes the favicon set into public/: favicon.svg, favicon.ico (16/32/48), apple-touch-icon.png (180),
// icon-192.png, icon-512.png, icon-maskable-512.png and site.webmanifest.
// The mark: the wordmark G reduced to its first letter and its rule. A paper "L" (Newsreader 400,
// outlined, so no font is needed) and a brass rule as tall as the cap, on ink. design/design-spec.md 5.8.
// Colours are the paint values from src/styles/tokens.css (ink, paper, brass). Run: npm run build:icons
import { writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const sharp = createRequire(require.resolve('astro/package.json'))('sharp'); // Astro's own image library

const INK = '#1C2733', PAPER = '#F5F1E8', BRASS = '#A07E4A'; // --paint-ink, --paint-paper, --paint-brass

// Newsreader 400 (opsz 26, the nav size) "L", font units (2000 per em), y up.
const L = 'M1057 -58L1038 -58L918 0L304 0L304 90L1042 90L899 62L1101 402L1141 392ZM409 1261L409 0L83 0L83 38L243 89L243 1261L83 1312L83 1350L569 1350L569 1312Z';
const S = 0.25, CAP = 1350 * S;  // glyph scale on a 512 square, cap height
const W = (1141 - 83) * S;       // letter width

// radius: the brand's 2px at 32px (= 32 on 512); 0 where the platform rounds the icon itself.
// small: the tab sizes (16 to 48px) get a fuller mark, a slightly heavier letter and a wider rule so they stay crisp.
const svg = ({ radius = 0, zoom = 1, small = false } = {}) => {
  const gap = small ? 44 : 36, rule = small ? 40 : 22, bold = small ? 18 : 0; // 512-square units
  const x = (512 - (W + gap + rule)) / 2, top = (512 - CAP) / 2;
  const stroke = bold ? ` stroke="${PAPER}" stroke-width="${(bold / S).toFixed(0)}" stroke-linejoin="round"` : '';
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
<rect width="512" height="512" rx="${radius}" fill="${INK}"/>
<g transform="translate(256 256) scale(${small ? 1.18 : zoom}) translate(-256 -256)">
<path fill="${PAPER}"${stroke} transform="translate(${(x - 83 * S).toFixed(1)} ${(top + CAP).toFixed(1)}) scale(${S} -${S})" d="${L}"/>
<rect x="${(x + W + gap).toFixed(1)}" y="${top.toFixed(1)}" width="${rule}" height="${CAP.toFixed(1)}" fill="${BRASS}"/>
</g>
</svg>
`;
};

const png = (src, size) => sharp(Buffer.from(src), { density: 72 * size / 512 * 4 }).resize(size, size).png().toBuffer();

writeFileSync('public/favicon.svg', svg({ radius: 32, small: true }));
writeFileSync('public/apple-touch-icon.png', await png(svg(), 180));
writeFileSync('public/icon-192.png', await png(svg(), 192));
writeFileSync('public/icon-512.png', await png(svg(), 512));
writeFileSync('public/icon-maskable-512.png', await png(svg({ zoom: 0.8 }), 512)); // inside the 80% safe circle

// favicon.ico: 16, 32 and 48 px PNGs in one ICO file
const sizes = [16, 32, 48];
const imgs = await Promise.all(sizes.map((n) => png(svg({ radius: 32, small: true }), n)));
const head = Buffer.alloc(6 + 16 * sizes.length);
head.writeUInt16LE(0, 0); head.writeUInt16LE(1, 2); head.writeUInt16LE(sizes.length, 4);
let offset = head.length;
sizes.forEach((n, i) => {
  const e = 6 + 16 * i;
  head.writeUInt8(n, e); head.writeUInt8(n, e + 1); head.writeUInt8(0, e + 2); head.writeUInt8(0, e + 3);
  head.writeUInt16LE(1, e + 4); head.writeUInt16LE(32, e + 6);
  head.writeUInt32LE(imgs[i].length, e + 8); head.writeUInt32LE(offset, e + 12);
  offset += imgs[i].length;
});
writeFileSync('public/favicon.ico', Buffer.concat([head, ...imgs]));

writeFileSync('public/site.webmanifest', JSON.stringify({
  name: 'Ledgerstone Residential Partners',
  short_name: 'Ledgerstone',
  description: 'Apartment investing with the books open.',
  start_url: '/',
  display: 'browser',
  background_color: PAPER,
  theme_color: INK,
  icons: [
    { src: '/icon-192.png', sizes: '192x192', type: 'image/png' },
    { src: '/icon-512.png', sizes: '512x512', type: 'image/png' },
    { src: '/icon-maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
  ],
}, null, 2) + '\n');
console.log('Wrote favicon.svg, favicon.ico, apple-touch-icon.png, icon-192/512, icon-maskable-512, site.webmanifest');
