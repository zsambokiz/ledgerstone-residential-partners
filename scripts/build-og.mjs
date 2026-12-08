// Exports a share image (Open Graph, 1200 x 630 JPG) for every page into public/og/<key>.jpg.
// Template: design/og/og.html. Pages and words: src/data/share.ts (share.json + deals.json); copy in content/page-text.md.
// Needs Google Chrome (or set CHROME=/path/to/chrome) and network access for the Google fonts. Run: npm run build:og
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, rmSync, mkdtempSync } from 'node:fs';
import { createRequire } from 'node:module';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { cards, tagline, domain, cta } from '../src/data/share.ts';

const require = createRequire(import.meta.url);
const sharp = createRequire(require.resolve('astro/package.json'))('sharp'); // Astro's own image library

const chrome = process.env.CHROME || [
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium',
].find(existsSync);
if (!chrome) throw new Error('Chrome not found: set CHROME=/path/to/chrome');

const src = pathToFileURL(resolve('design/og/og.html')).href;
const outDir = resolve('public/og');
mkdirSync(outDir, { recursive: true });
const tmp = mkdtempSync(join(tmpdir(), 'og-'));
const only = process.argv[2];

for (const card of cards) {
  if (only && card.key !== only) continue;
  const png = join(tmp, `${card.key}.png`);
  const hash = encodeURIComponent(JSON.stringify({ ...card, tagline, domain, cta }));
  execFileSync(chrome, [
    '--headless=new', '--disable-gpu', '--hide-scrollbars', '--allow-file-access-from-files',
    '--virtual-time-budget=8000', '--log-level=3',
    '--window-size=600,315', '--force-device-scale-factor=2', `--screenshot=${png}`, `${src}#${hash}`,
  ], { stdio: ['ignore', 'ignore', 'ignore'] });
  await sharp(png).resize(1200, 630).jpeg({ quality: 84, mozjpeg: true }).toFile(join(outDir, `${card.key}.jpg`));
  console.log(`og/${card.key}.jpg`);
}
rmSync(tmp, { recursive: true, force: true });
