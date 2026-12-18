// localStorage-only progress. Nothing here is ever sent anywhere.
export interface Progress { v: 1; sessions: Record<string, boolean>; checklist: Record<string, boolean>; }

const root = () => document.documentElement;
export const storageKey = () => `fdp:${root().dataset.fdpId || 'default'}:progress`;
const empty = (): Progress => ({ v: 1, sessions: {}, checklist: {} });

export function readProgress(): Progress {
  try {
    const raw = localStorage.getItem(storageKey());
    if (!raw) return empty();
    const p = JSON.parse(raw);
    return { v: 1, sessions: p.sessions ?? {}, checklist: p.checklist ?? {} };
  } catch { return empty(); }
}
export function writeProgress(p: Progress): boolean {
  try {
    localStorage.setItem(storageKey(), JSON.stringify(p));
    window.dispatchEvent(new Event('fdp-progress'));
    return true;
  } catch { return false; }
}
export const completedCount = (p: Progress) => Object.values(p.sessions).filter(Boolean).length;
export function setSession(slug: string, done: boolean) {
  const p = readProgress();
  if (done) p.sessions[slug] = true; else delete p.sessions[slug];
  return writeProgress(p);
}
export function setCheck(id: string, done: boolean) {
  const p = readProgress();
  if (done) p.checklist[id] = true; else delete p.checklist[id];
  return writeProgress(p);
}
