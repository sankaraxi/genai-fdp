// Browser smoke tests: npm run preview (in another terminal), then `node scripts/e2e.mjs`.
import { chromium } from 'playwright';
const base = (process.env.BASE_URL || 'http://localhost:4322/fdp-portal').replace(/\/$/, '');
const browser = await chromium.launch();
let fails = 0;
const ok = (c, m) => { console.log((c ? 'PASS ' : 'FAIL ') + m); if (!c) fails++; };

const ctx = await browser.newContext({ viewport: { width: 375, height: 800 } });
const page = await ctx.newPage();
const errors = []; page.on('pageerror', (e) => errors.push(String(e))); page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));

// Checklist persistence
await page.goto(base + '/prerequisites/');
await page.check('#chk-h-laptop'); await page.check('#chk-s-ollama');
ok((await page.textContent('#check-count')).startsWith('2 of'), 'checklist count updates');
await page.reload();
ok(await page.isChecked('#chk-h-laptop') && (await page.textContent('#check-count')).startsWith('2 of'), 'checklist persists after reload');

// Mark complete + top bar progress line
await page.goto(base + '/curriculum/01-ai-evolution-and-fundamentals/');
await page.check('#mark-complete');
await page.goto(base + '/curriculum/');
ok((await page.textContent('#progress-line')).startsWith('1 of 11'), 'progress line shows 1 of 11 after marking complete');
await page.goto(base + '/progress/');
ok((await page.textContent('#progress-summary')).includes('1 of 11 sessions complete'), 'progress page summary');
const [dl] = await Promise.all([page.waitForEvent('download'), page.click('#progress-export')]);
ok(dl.suggestedFilename().endsWith('.json'), 'progress export downloads JSON');
page.once('dialog', (d) => d.accept()); await page.click('#progress-reset');
ok((await page.textContent('#progress-summary')).startsWith('0 of 11'), 'progress reset');

// Mobile menu
await page.goto(base + '/');
ok(!(await page.isVisible('#site-nav')), 'mobile nav collapsed by default');
await page.click('#menu-btn');
ok(await page.isVisible('#site-nav'), 'mobile menu opens');

// Dark mode persists
await page.click('#theme-btn');
ok((await page.getAttribute('html', 'data-theme')) === 'dark', 'dark theme toggles');
await page.reload();
ok((await page.getAttribute('html', 'data-theme')) === 'dark', 'dark theme persists');
await page.screenshot({ path: 'screenshots/dark-home-375.png' });

// Schedule "now" highlight (fake clock: 19 Dec 2026 11:45 IST = 06:15 UTC)
const c2 = await browser.newContext({ viewport: { width: 1280, height: 900 }, timezoneId: 'America/New_York' });
const p2 = await c2.newPage();
await p2.clock.install({ time: new Date('2026-12-19T06:15:00Z') });
await p2.goto(base + '/schedule/');
await p2.waitForSelector('tr.now');
ok((await p2.textContent('tr.now')).includes('Running Local AI Models'), 'schedule highlights the current row in Asia/Kolkata time');
await p2.selectOption('#sched-filter', 'hands-on');
ok((await p2.locator('#schedule-table tbody tr:not(.is-hidden)').count()) === 4, 'schedule filter: 4 hands-on rows');
await p2.emulateMedia({ media: 'print' });
await p2.pdf({ path: 'screenshots/schedule-print.pdf', format: 'A4' });
ok(!(await p2.isVisible('.topbar')), 'print view hides the top bar');
await p2.emulateMedia({ media: 'screen' });

// Resources filter + search page
await p2.goto(base + '/resources/');
await p2.fill('#res-q', 'ollama');
const n = await p2.locator('#res-table tbody tr:not(.is-hidden)').count();
ok(n > 0 && n < 20, `resource search narrows rows (${n})`);
await p2.goto(base + '/search/');
await p2.waitForSelector('#search input');
await p2.fill('#search input', 'lost in the middle');
await p2.waitForSelector('.pagefind-ui__result', { timeout: 8000 }).then(() => ok(true, 'Pagefind search returns results'), () => ok(false, 'Pagefind search returns results'));

ok(errors.length === 0, 'no console/page errors' + (errors.length ? ': ' + [...new Set(errors)].join(' | ') : ''));
await browser.close();
process.exit(fails ? 1 : 0);
