import { readProgress, setSession } from './store';
const box = document.getElementById('mark-complete') as HTMLInputElement | null;
const msg = document.getElementById('mark-msg');
if (box) {
  const slug = box.dataset.session!;
  const paint = () => { box.checked = !!readProgress().sessions[slug]; if (msg) msg.textContent = box.checked ? 'Marked complete (saved in this browser).' : ''; };
  box.addEventListener('change', () => { const ok = setSession(slug, box.checked); if (!ok && msg) msg.textContent = 'Could not save: browser storage is unavailable.'; else paint(); });
  paint();
}
