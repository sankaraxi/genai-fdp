import { getCollection, getEntry } from 'astro:content';
import { config } from './config.ts';
import { durationMin, fmt12, fmtDuration } from './time.ts';

export async function getSessions() {
  const all = await getCollection('sessions');
  const sorted = all.sort((a, b) => a.data.order - b.data.order);
  const orders = new Set<number>();
  for (const s of sorted) {
    if (orders.has(s.data.order)) throw new Error(`Two sessions share order ${s.data.order} (${s.id}). Orders must be unique.`);
    orders.add(s.data.order);
  }
  return sorted;
}
export type Session = Awaited<ReturnType<typeof getSessions>>[number];

export async function getSchedule() {
  const [sch, sessions] = await Promise.all([getEntry('schedule', 'main'), getSessions()]);
  if (!sch) throw new Error('src/content/data/schedule.yaml is missing.');
  const rows = sch.data.rows.map((r) => {
    const session = r.session ? sessions.find((s) => s.data.order === r.session) : undefined;
    if (r.session && !session) throw new Error(`schedule.yaml refers to session ${r.session}, but no session has that order.`);
    const type = r.type ?? (session?.data.hands_on ? 'hands-on' : 'lecture');
    const minutes = durationMin(r.start, r.end);
    return {
      start: r.start, end: r.end, minutes, type,
      title: r.title ?? session!.data.title,
      note: r.note,
      session,
      label: `${fmt12(r.start)} to ${fmt12(r.end)}`,
      duration: fmtDuration(minutes),
    };
  });
  return rows;
}

export type ScheduleRow = Awaited<ReturnType<typeof getSchedule>>[number];

/** Duration in minutes for a session: explicit frontmatter value, else computed from the schedule. */
export async function sessionMinutes(s: Session): Promise<number | undefined> {
  const row = (await getSchedule()).find((r) => r.session?.id === s.id);
  return s.data.duration ?? row?.minutes;
}

export async function one<K extends 'team' | 'courses' | 'prerequisites' | 'contact' | 'faq' | 'programme'>(name: K) {
  const e = await getEntry(name, 'main');
  if (!e) throw new Error(`Content file for "${name}" is missing in src/content/data/.`);
  return e;
}

export async function getTeam() {
  return (await one('team')).data;
}
export async function findPerson(slug?: string) {
  if (!slug) return undefined;
  const t = await getTeam();
  return t.groups.flatMap((g) => g.people).find((p) => p.slug === slug);
}

/** Which top-bar links to show, in order. */
export function navItems() {
  const s = config.sections;
  const items = [
    { href: '/', label: 'Home' },
    s.programme && { href: '/programme/', label: 'Programme' },
    s.schedule && { href: '/schedule/', label: 'Schedule' },
    s.curriculum && { href: '/curriculum/', label: 'Curriculum' },
    s.prerequisites && { href: '/prerequisites/', label: 'Prerequisites' },
    s.resources && { href: '/resources/', label: 'Resources' },
    s.courses && { href: '/courses/', label: 'Courses' },
    // s.team && { href: '/team/', label: 'People' },
    s.contact && { href: '/contact/', label: 'Contact' },
    s.feedback && { href: '/feedback/', label: 'Feedback' },
  ].filter(Boolean) as { href: string; label: string }[];
  return items;
}
