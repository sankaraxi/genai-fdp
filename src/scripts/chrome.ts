// Site chrome: theme toggle, mobile menu, copy buttons, progress line. Runs on every page (tiny).
import { readProgress, completedCount } from './store';

const root = document.documentElement;
const accents = (root as any).__accents as { light: string; dark: string } | undefined;

function applyTheme(t: 'light' | 'dark') {
  root.setAttribute('data-theme', t);
  if (accents) root.style.setProperty('--accent', accents[t]);
  const btn = document.getElementById('theme-btn');
  if (btn) btn.textContent = t === 'dark' ? 'Light' : 'Dark';
}
applyTheme(root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light');
document.getElementById('theme-btn')?.addEventListener('click', () => {
  const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
  applyTheme(next);
  try { localStorage.setItem('fdp-theme', next); } catch {}
});

// Mobile menu (collapsed only when JS is available).
const nav = document.getElementById('site-nav');
const mbtn = document.getElementById('menu-btn');
if (nav && mbtn) {
  mbtn.addEventListener('click', () => {
    const open = mbtn.getAttribute('aria-expanded') === 'true';
    mbtn.setAttribute('aria-expanded', String(!open));
    nav.setAttribute('data-open', String(!open));
  });
}

// Copy buttons for code blocks.
document.querySelectorAll<HTMLPreElement>('main .prose pre, main pre.copyable').forEach((pre) => {
  if (pre.parentElement?.classList.contains('codeblock')) return;
  const wrap = document.createElement('div');
  wrap.className = 'codeblock';
  pre.replaceWith(wrap);
  wrap.appendChild(pre);
  const b = document.createElement('button');
  b.type = 'button'; b.className = 'copy-btn'; b.textContent = 'Copy';
  b.setAttribute('aria-label', 'Copy code to clipboard');
  b.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(pre.innerText.replace(/\n$/, ''));
      b.textContent = 'Copied';
    } catch { b.textContent = 'Press Ctrl+C'; }
    setTimeout(() => (b.textContent = 'Copy'), 1500);
  });
  wrap.appendChild(b);
});

// Progress line in the top bar.
const line = document.getElementById('progress-line');
if (line && root.dataset.fdpProgress === '1') {
  const total = Number(root.dataset.fdpTotal || 0);
  const paint = () => {
    const n = completedCount(readProgress());
    line.textContent = `${n} of ${total} sessions complete`;
    line.classList.add('ready');
  };
  paint();
  window.addEventListener('fdp-progress', paint);
  window.addEventListener('storage', paint);
}
