// Exports design/pdf/deal-summary.html to public/docs/cedar-row-deal-summary.pdf (US Letter, three pages)
// and a 2x PNG of each page (-1.png, -2.png) for the pop-up's page viewer.
// Needs Google Chrome (or set CHROME=/path/to/chrome). Run: npm run build:pdf
import { execFileSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const chrome = process.env.CHROME || [
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium',
].find(existsSync);
if (!chrome) throw new Error('Chrome not found: set CHROME=/path/to/chrome');

const PAGES = 3;
const src = pathToFileURL(resolve('design/pdf/deal-summary.html')).href;
const out = resolve('public/docs/cedar-row-deal-summary');
const common = ['--headless=new', '--disable-gpu', '--hide-scrollbars', '--allow-file-access-from-files', '--virtual-time-budget=8000', '--log-level=3'];
const run = (args) => execFileSync(chrome, [...common, ...args], { stdio: ['ignore', 'ignore', 'ignore'] });

run(['--no-pdf-header-footer', `--print-to-pdf=${out}.pdf`, src]);
for (let n = 1; n <= PAGES; n++) {
  run(['--window-size=816,1056', '--force-device-scale-factor=2', `--screenshot=${out}-${n}.png`, `${src}?page=${n}`]);
}
console.log(`Wrote ${out}.pdf and ${PAGES} page pictures`);
