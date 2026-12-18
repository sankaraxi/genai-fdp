import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { unified } from '@astrojs/markdown-remark';
import { readFileSync } from 'node:fs';
import { parse } from 'yaml';
import remarkCallouts from './plugins/remark-callouts.mjs';

// `site` and `base` come from site.config.yaml so a new FDP never edits code.
const cfg = parse(readFileSync(new URL('./site.config.yaml', import.meta.url), 'utf8'));
const base = (cfg.site?.base ?? '/').replace(/\/+$/, '') || '/';

export default defineConfig({
  site: cfg.site.url,
  base,
  output: 'static',
  trailingSlash: 'always',
  build: { format: 'directory' },
  integrations: [sitemap()],
  // Astro 7 renders Markdown with Satteri by default; the unified() pipeline is kept for the callout plugin.
  markdown: { syntaxHighlight: false, processor: unified({ remarkPlugins: [remarkCallouts] }) },
});
