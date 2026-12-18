import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { parse } from 'yaml';
import { configSchema, type SiteConfig } from './schemas.ts';

const raw = parse(readFileSync(join(process.cwd(), 'site.config.yaml'), 'utf8'));
const result = configSchema.safeParse(raw);
if (!result.success) {
  const lines = result.error.issues.map((i) => `  - ${i.path.join('.') || '(root)'}: ${i.message}`);
  throw new Error(`site.config.yaml is invalid:\n${lines.join('\n')}`);
}
export const config: SiteConfig = result.data;

/** Base path without trailing slash ('' for root). */
export const BASE = (config.site.base || '/').replace(/\/+$/, '');
/** Build an internal URL that respects `base`. url('/schedule/') -> '/fdp-portal/schedule/' */
export function url(path = '/'): string {
  const p = path.startsWith('/') ? path : `/${path}`;
  return `${BASE}${p}`;
}
/** Absolute URL for QR code / Open Graph. */
export function absUrl(path = '/'): string {
  return new URL(url(path), config.site.url).toString();
}
/** The URL encoded in the QR code. */
export const qrTarget = config.site.qrUrl || absUrl('/');
