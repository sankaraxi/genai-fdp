import type { APIRoute } from 'astro';
import sharp from 'sharp';
import { config } from '../lib/config';
import { fmtDate } from '../lib/time';

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
function wrap(text: string, max: number): string[] {
  const out: string[] = []; let line = '';
  for (const w of text.split(' ')) {
    if ((line + ' ' + w).trim().length > max) { out.push(line.trim()); line = w; } else line += ' ' + w;
  }
  if (line.trim()) out.push(line.trim());
  return out;
}
// Simple generated preview image: white page, title, date, host. No artwork.
export const GET: APIRoute = async () => {
  const lines = wrap(config.programme.title, 34);
  const tspans = lines.map((l, i) => `<tspan x="80" dy="${i === 0 ? 0 : 76}">${esc(l)}</tspan>`).join('');
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
  <rect width="1200" height="630" fill="#ffffff"/><rect x="0" y="0" width="12" height="630" fill="${config.theme.accent}"/>
  <text x="80" y="200" font-family="Georgia, serif" font-size="64" font-weight="700" fill="#222426">${tspans}</text>
  <text x="80" y="520" font-family="Helvetica, Arial, sans-serif" font-size="32" fill="#565b63">${esc(fmtDate(config.event.date))}  |  ${esc(config.institution.name)}</text>
  <text x="80" y="566" font-family="Helvetica, Arial, sans-serif" font-size="28" fill="${config.theme.accent}">${esc(config.programme.subtitle)}</text></svg>`;
  const png = await sharp(Buffer.from(svg)).png().toBuffer();
  return new Response(new Uint8Array(png), { headers: { 'Content-Type': 'image/png' } });
};
