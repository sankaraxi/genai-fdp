// Resource library: filter by type, "when", and free-text search. Plain DOM, no framework.
const controls = document.querySelector<HTMLElement>('[data-res-controls]');
const rows = [...document.querySelectorAll<HTMLTableRowElement>('#res-table tbody tr')];
const q = document.getElementById('res-q') as HTMLInputElement | null;
const type = document.getElementById('res-type') as HTMLSelectElement | null;
const when = document.getElementById('res-when') as HTMLSelectElement | null;
const count = document.getElementById('res-count');
if (controls && q && type && when) {
    const apply = () => {
    const term = q.value.trim().toLowerCase();
    let n = 0;
    rows.forEach((r) => {
      const ok = (!type.value || r.dataset.type === type.value)
        && (!when.value || r.dataset.when === when.value)
        && (!term || (r.dataset.text || '').includes(term));
      r.classList.toggle('is-hidden', !ok);
      if (ok) n++;
    });
    if (count) count.textContent = `${n} of ${rows.length} items`;
    const p = new URLSearchParams();
    if (q.value) p.set('q', q.value); if (type.value) p.set('type', type.value); if (when.value) p.set('when', when.value);
    history.replaceState(null, '', p.toString() ? `?${p}` : location.pathname);
  };
  const init = new URLSearchParams(location.search);
  q.value = init.get('q') || ''; type.value = init.get('type') || ''; when.value = init.get('when') || '';
  [q, type, when].forEach((el) => el.addEventListener('input', apply));
  apply();
}
