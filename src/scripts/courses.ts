const topic = document.getElementById('course-topic') as HTMLSelectElement | null;
const provider = document.getElementById('course-provider') as HTMLSelectElement | null;
const controls = document.querySelector<HTMLElement>('[data-course-controls]');
const rows = [...document.querySelectorAll<HTMLTableRowElement>('#course-table tbody tr')];
const count = document.getElementById('course-count');
if (topic && provider && controls) {
    const apply = () => {
    let n = 0;
    rows.forEach((r) => {
      const ok = (!topic.value || (r.dataset.topics || '').split('|').includes(topic.value)) && (!provider.value || r.dataset.provider === provider.value);
      r.classList.toggle('is-hidden', !ok);
      if (ok) n++;
    });
    if (count) count.textContent = `${n} of ${rows.length} courses`;
  };
  topic.addEventListener('change', apply);
  provider.addEventListener('change', apply);
  apply();
}
