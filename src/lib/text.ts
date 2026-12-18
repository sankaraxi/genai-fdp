import { url } from './config.ts';

/** Tiny, safe inline-Markdown: **bold**, `code`, [text](url). Everything else is escaped. */
export function inlineMd(s: string): string {
  const esc = s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  return esc
    .replace(/`([^`]+)`/g, '<code>$1</code>')
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
    .replace(/\[([^\]]+)\]\((https?:\/\/[^)\s]+|mailto:[^)\s]+)\)/g, '<a href="$2">$1</a>')
    .replace(/\[([^\]]+)\]\((\/[^)\s]*)\)/g, (_m, t, p) => `<a href="${url(p)}">${t}</a>`);
}
export const slugify = (s: string) =>
  s.toLowerCase().replace(/&/g, ' and ').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
/** True when a string still contains an unfilled [placeholder]. */
export const isPlaceholder = (s: string | undefined) => !!s && /\[[^\]]+\]/.test(s);
