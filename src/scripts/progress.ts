import { readProgress, writeProgress, storageKey, type Progress } from './store';
const list = document.getElementById('progress-list');
const summary = document.getElementById('progress-summary');
const status = document.getElementById('progress-status');
const say = (t: string) => { if (status) status.textContent = t; };

function paint() {
  const p = readProgress();
  const items = [...document.querySelectorAll<HTMLElement>('[data-session-row]')];
  let n = 0;
  items.forEach((el) => {
    const done = !!p.sessions[el.dataset.sessionRow!];
    if (done) n++;
    const cell = el.querySelector('[data-state]');
    if (cell) cell.textContent = done ? 'Complete' : 'Not yet';
  });
  const checks = Object.values(p.checklist).filter(Boolean).length;
  const total = Number(document.getElementById('progress-checks')?.dataset.total || 0);
  if (summary) summary.textContent = `${n} of ${items.length} sessions complete. ${checks} of ${total} checklist items ticked.`;
}
paint();
window.addEventListener('fdp-progress', paint);

document.getElementById('progress-export')?.addEventListener('click', () => {
  const blob = new Blob([JSON.stringify(readProgress(), null, 2)], { type: 'application/json' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = `${storageKey().replace(/[:]/g, '-')}.json`;
  a.click();
  URL.revokeObjectURL(a.href);
  say('Exported. Keep the file to restore your progress on another device.');
});
document.getElementById('progress-import')?.addEventListener('change', async (ev) => {
  const f = (ev.target as HTMLInputElement).files?.[0];
  if (!f) return;
  try {
    const d = JSON.parse(await f.text()) as Partial<Progress>;
    if (typeof d !== 'object' || d === null || typeof d.sessions !== 'object' || typeof d.checklist !== 'object') throw new Error('shape');
    writeProgress({ v: 1, sessions: d.sessions as any, checklist: d.checklist as any });
    say('Imported.');
  } catch { say('That file is not a valid progress export.'); }
  (ev.target as HTMLInputElement).value = '';
});
document.getElementById('progress-reset')?.addEventListener('click', () => {
  if (!confirm('Delete all saved progress and checklist ticks from this browser?')) return;
  writeProgress({ v: 1, sessions: {}, checklist: {} });
  say('Progress reset.');
});
void list;
