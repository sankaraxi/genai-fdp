// Usage: npm run new:session -- "Title of the session"
import { readdirSync, mkdirSync, writeFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';

const title = process.argv.slice(2).join(' ').trim();
if (!title) { console.error('Usage: npm run new:session -- "Title of the session"'); process.exit(1); }
const root = join(process.cwd(), 'src/content/sessions');
const slugify = (s) => s.toLowerCase().replace(/&/g, ' and ').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
const orders = readdirSync(root).map((d) => parseInt(d, 10)).filter(Number.isFinite);
const order = (orders.length ? Math.max(...orders) : 0) + 1;
const slug = `${String(order).padStart(2, '0')}-${slugify(title)}`;
const dir = join(root, slug);
if (existsSync(dir)) { console.error(`Already exists: ${dir}`); process.exit(1); }
mkdirSync(dir, { recursive: true });
mkdirSync(join(process.cwd(), 'public/files', slug), { recursive: true });

writeFileSync(join(dir, 'index.md'), `---
title: "${title.replace(/"/g, '\\"')}"
order: ${order}
summary: "[One-sentence summary of the session.]"
objectives:
  - "By the end you can [objective 1]."
  - "By the end you can [objective 2]."
  - "By the end you can [objective 3]."
topics:
  - "[Topic 1]"
  - "[Topic 2]"
hands_on: false
# speaker: resource-person-1   # a slug from src/content/data/team.yaml
prerequisites: []
---

## Overview

[Write lesson notes here in plain Markdown. Define each term the first time you use it.]

> [!NOTE] Callouts are written like this. Also available: TIP, WARNING, TRY, DEFINITION.

\`\`\`text
Code blocks get a copy button automatically.
\`\`\`
`);
writeFileSync(join(dir, 'resources.yaml'), `# Types: slides | pdf | doc | notes | code | video | github | dataset | link | tool
# Each item needs a title and either url (web) or file (a path inside public/files/).
# Optional: description, when (before | during | after), verify: true
items:
  - type: link
    title: "[Resource title]"
    url: "https://example.com/"
    description: "[One line on why it is useful.]"
    when: before
  # - type: slides
  #   title: "Slides (PPTX)"
  #   file: "${slug}/slides.pptx"      # also drop slides.pdf next to it to get an inline viewer
`);
writeFileSync(join(process.cwd(), 'public/files', slug, 'README.txt'), `Drop files for this session here (PDF, PPTX, DOCX, CSV, ZIP...).\nThey appear automatically on the session page and in the resource library.\n`);
console.log(`Created session ${order}: src/content/sessions/${slug}/`);
console.log(`Files folder:   public/files/${slug}/`);
console.log(`Next: add a row to src/content/data/schedule.yaml:  - { start: "HH:MM", end: "HH:MM", session: ${order} }`);
