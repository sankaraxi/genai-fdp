// Usage: npm run screenshots  (needs `npm run preview` running; optional BASE_URL env)
// Takes full-page screenshots at 375, 768 and 1280 px and reports page-level horizontal overflow.
import { chromium } from 'playwright';
import { mkdirSync } from 'node:fs';

const base = (process.env.BASE_URL || 'http://localhost:4321/fdp-portal').replace(/\/$/, '');
const pages = (process.env.PAGES || '/,/curriculum/,/curriculum/05-running-local-ai-models/,/schedule/,/resources/,/prerequisites/,/team/,/courses/,/progress/,/qr/,/feedback/,/contact/,/programme/').split(',');
const widths = [375, 768, 1280];
mkdirSync('screenshots', { recursive: true });
const browser = await chromium.launch();
let bad = 0;
for (const w of widths) {
  const ctx = await browser.newContext({ viewport: { width: w, height: 900 } });
  const page = await ctx.newPage();
  const errors = [];
  page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
  page.on('pageerror', (e) => errors.push(String(e)));
  for (const p of pages) {
    await page.goto(base + p, { waitUntil: 'networkidle' });
    const over = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    const name = (p === '/' ? 'home' : p.replace(/^\/|\/$/g, '').replace(/\//g, '_')) + `-${w}.png`;
    await page.screenshot({ path: `screenshots/${name}`, fullPage: true });
    if (over > 0) { bad++; console.log(`OVERFLOW ${over}px at ${w}px on ${p}`); }
  }
  if (errors.length) console.log(`console errors at ${w}px:`, [...new Set(errors)]);
  await ctx.close();
}
await browser.close();
console.log(bad ? `${bad} page(s) with horizontal overflow` : 'No page-level horizontal overflow.');
