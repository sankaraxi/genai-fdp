// Schedule: type filter + "now happening" highlight (uses the schedule's timezone).
const root = document.documentElement;
const table = document.getElementById('schedule-table');
if (table) {
  const rows = [...table.querySelectorAll<HTMLTableRowElement>('tbody tr')];
  const tz = root.dataset.fdpTz || 'Asia/Kolkata';
  const eventDate = (root.dataset.fdpDate || '').slice(0, 10);
  const toMin = (s: string) => { const [h, m] = s.split(':').map(Number); return h * 60 + m; };

  function nowInTz() {
    const parts = new Intl.DateTimeFormat('en-CA', { timeZone: tz, year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).formatToParts(new Date());
    const g = (t: string) => parts.find((p) => p.type === t)!.value;
    return { date: `${g('year')}-${g('month')}-${g('day')}`, min: Number(g('hour')) * 60 + Number(g('minute')) };
  }
  const note = document.getElementById('now-note');
  function paint() {
    const n = nowInTz();
    const today = n.date === eventDate;
    let current: HTMLTableRowElement | null = null;
    rows.forEach((r) => {
      r.classList.remove('now', 'past'); r.removeAttribute('aria-current');
      if (!today) return;
      const s = toMin(r.dataset.start!), e = toMin(r.dataset.end!);
      if (n.min >= s && n.min < e) { r.classList.add('now'); r.setAttribute('aria-current', 'time'); current = r; }
      else if (n.min >= e) r.classList.add('past');
    });
    if (note) note.textContent = today ? (current ? `Now: ${(current as HTMLTableRowElement).cells[4].innerText.trim()}` : 'Outside programme hours.') : '';
  }
  paint();
  setInterval(paint, 30000);

  const controls = document.querySelector<HTMLElement>('[data-schedule-controls]');
  const sel = document.getElementById('sched-filter') as HTMLSelectElement | null;
  if (controls && sel) {
        sel.addEventListener('change', () => {
      const v = sel.value;
      rows.forEach((r) => {
        const show = v === 'all' || (v === 'session' ? r.dataset.kind === 'session' : r.dataset.type === v);
        r.classList.toggle('is-hidden', !show);
      });
    });
  }
}
