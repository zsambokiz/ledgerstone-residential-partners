// Token check: lists every colour, font size and spacing value in src/
// that does not come from src/styles/tokens.css.
// Run: npm run check:tokens        (report only)
//      npm run check:tokens -- --strict   (exit 1 if anything is found)
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';

const ROOT = new URL('..', import.meta.url).pathname;
const SRC = join(ROOT, 'src');
const SKIP = new Set(['tokens.css']);
const SPACE = new Set([0, 1, 2, 4, 8, 12, 16, 24, 32, 48, 72, 96, 144]); // 1-2px allowed for hairlines/outlines

function files(dir) {
  return readdirSync(dir).flatMap((f) => {
    const p = join(dir, f);
    return statSync(p).isDirectory() ? files(p) : /\.(astro|css)$/.test(f) && !SKIP.has(f) ? [p] : [];
  });
}

const rules = [
  { name: 'raw colour', re: /#[0-9a-fA-F]{3,8}\b|rgba?\([^)]*\)/g, ok: () => false },
  { name: 'raw font-size', re: /font-size:\s*([^;"}]+)/g, ok: (m) => /var\(--text-|inherit|1em|100%/.test(m[1]) },
  {
    name: 'off-scale spacing',
    re: /(?:^|[\s;{"])(?:gap|row-gap|column-gap|padding(?:-[a-z-]+)?|margin(?:-[a-z-]+)?):\s*([^;"}]+)/g,
    ok: (m) => (m[1].match(/-?[\d.]+px/g) || []).every((v) => SPACE.has(Math.abs(parseFloat(v)))),
  },
];

let total = 0;
const report = [];
for (const f of files(SRC)) {
  const lines = readFileSync(f, 'utf8').split('\n');
  lines.forEach((line, i) => {
    if (/token-check:\s*ignore/.test(line)) return;
    for (const r of rules) {
      for (const m of line.matchAll(r.re)) {
        if (r.ok(m)) continue;
        total++;
        report.push(`${relative(ROOT, f)}:${i + 1}  ${r.name}: ${m[0].trim().slice(0, 60)}`);
      }
    }
  });
}

const byRule = {};
for (const l of report) { const k = l.split('  ')[1].split(':')[0]; byRule[k] = (byRule[k] || 0) + 1; }
console.log(report.join('\n'));
console.log(`\nToken check: ${total} value(s) outside the system`, byRule);
console.log(total ? 'Fix: replace each with a token from src/styles/tokens.css, or add a token there first.' : 'Clean: everything comes from tokens.css.');
if (process.argv.includes('--strict') && total) process.exit(1);
