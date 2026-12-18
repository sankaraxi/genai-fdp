import type { APIRoute } from 'astro';
import { config, absUrl } from '../lib/config';
import { getSchedule } from '../lib/data';

const esc = (s: string) => s.replace(/\\/g, '\\\\').replace(/;/g, '\;').replace(/,/g, '\\,').replace(/\n/g, '\\n');
const stamp = (date: string, hhmm: string) => `${date.slice(0, 10).replace(/-/g, '')}T${hhmm.replace(':', '')}00`;
const fold = (l: string) => (l.length <= 74 ? l : l.match(/.{1,73}/g)!.join('\r\n '));

export const GET: APIRoute = async () => {
  const rows = await getSchedule();
  const now = new Date().toISOString().replace(/[-:]/g, '').replace(/\.\d+/, '');
  const lines = [
    'BEGIN:VCALENDAR', 'VERSION:2.0', `PRODID:-//${config.id}//FDP portal//EN`, 'CALSCALE:GREGORIAN',
    `X-WR-CALNAME:${esc(config.programme.shortTitle)}`,
    // India has no daylight saving; a fixed VTIMEZONE is enough for Asia/Kolkata.
    ...(config.event.timezone === 'Asia/Kolkata'
      ? ['BEGIN:VTIMEZONE', 'TZID:Asia/Kolkata', 'BEGIN:STANDARD', 'DTSTART:19700101T000000', 'TZOFFSETFROM:+0530', 'TZOFFSETTO:+0530', 'TZNAME:IST', 'END:STANDARD', 'END:VTIMEZONE']
      : []),
  ];
  rows.forEach((r, i) => {
    lines.push(
      'BEGIN:VEVENT',
      `UID:${config.id}-${i}@${new URL(config.site.url).hostname}`,
      `DTSTAMP:${now}`,
      `DTSTART;TZID=${config.event.timezone}:${stamp(config.event.date, r.start)}`,
      `DTEND;TZID=${config.event.timezone}:${stamp(config.event.date, r.end)}`,
      `SUMMARY:${esc(r.session ? `S${r.session.data.order}: ${r.title}` : r.title)}`,
      `LOCATION:${esc(config.event.venue)}`,
      `DESCRIPTION:${esc(`${config.programme.title}\n${r.session ? absUrl(`/curriculum/${r.session.id}/`) : absUrl('/schedule/')}`)}`,
      'END:VEVENT',
    );
  });
  lines.push('END:VCALENDAR');
  return new Response(lines.map(fold).join('\r\n') + '\r\n', {
    headers: { 'Content-Type': 'text/calendar; charset=utf-8' },
  });
};
