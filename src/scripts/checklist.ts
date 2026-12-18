import { readProgress, setCheck, writeProgress } from './store';
const boxes = [...document.querySelectorAll<HTMLInputElement>('input[data-check-id]')];
const out = document.getElementById('check-count');
function paint() {
  const p = readProgress();
  boxes.forEach((b) => (b.checked = !!p.checklist[b.dataset.checkId!]));
  if (out) out.textContent = `${boxes.filter((b) => b.checked).length} of ${out.dataset.total} done`;
}
boxes.forEach((b) => b.addEventListener('change', () => { setCheck(b.dataset.checkId!, b.checked); paint(); }));
document.getElementById('check-reset')?.addEventListener('click', () => {
  if (!confirm('Clear all ticks on this checklist?')) return;
  const p = readProgress(); p.checklist = {}; writeProgress(p); paint();
});
window.addEventListener('storage', paint);
paint();
