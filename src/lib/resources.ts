import { readdirSync, existsSync, statSync } from 'node:fs';
import { join, extname, basename } from 'node:path';
import { getCollection } from 'astro:content';
import { url } from './config.ts';
import { slugify } from './text.ts';
import { RESOURCE_TYPES } from './schemas.ts';

const FILES_DIR = join(process.cwd(), 'public', 'files');

export type ResType = (typeof RESOURCE_TYPES)[number];
export interface Resource {
  session: string;            // session slug (folder name)
  type: ResType;
  title: string;
  description?: string;
  when?: 'before' | 'during' | 'after';
  verify?: boolean;
  external: boolean;
  href: string;               // where the main link goes (viewer page for local PDFs)
  downloadHref?: string;      // direct file URL for local files
  viewHref?: string;          // PDF viewer page, also for a PPTX that has a same-named PDF
  file?: string;              // path inside public/files
  auto?: boolean;             // discovered in the folder, not listed in resources.yaml
  missing?: boolean;
}

const EXT_TYPE: Record<string, ResType> = {
  '.pdf': 'pdf', '.pptx': 'slides', '.ppt': 'slides', '.key': 'slides', '.odp': 'slides',
  '.docx': 'doc', '.doc': 'doc', '.odt': 'doc', '.md': 'notes', '.txt': 'notes',
  '.csv': 'dataset', '.json': 'dataset', '.xlsx': 'dataset', '.zip': 'dataset', '.tsv': 'dataset',
  '.ipynb': 'code', '.py': 'code', '.js': 'code', '.ts': 'code', '.sh': 'code',
  '.mp4': 'video', '.webm': 'video',
};

export const viewerPath = (file: string) => `/view/${file.replace(/\.pdf$/i, '').split('/').map(slugify).join('/')}/`;

function walk(dir: string): string[] {
  if (!existsSync(dir)) return [];
  return readdirSync(dir).flatMap((n) => {
    const p = join(dir, n);
    return statSync(p).isDirectory() ? walk(p) : [p];
  });
}
const localFiles = (): string[] =>
  walk(FILES_DIR).map((p) => p.slice(FILES_DIR.length + 1).split('\\').join('/')).filter((f) => !basename(f).startsWith('.'));

function fromFile(session: string, file: string, base: Partial<Resource>): Resource {
  const ext = extname(file).toLowerCase();
  const exists = existsSync(join(FILES_DIR, file));
  const downloadHref = url(`/files/${file.split('/').map(encodeURIComponent).join('/')}`);
  let viewHref: string | undefined;
  if (ext === '.pdf') viewHref = url(viewerPath(file));
  else {
    const twin = file.replace(/\.[^.]+$/, '.pdf');
    if (existsSync(join(FILES_DIR, twin))) viewHref = url(viewerPath(twin));
  }
  return {
    session,
    type: base.type ?? EXT_TYPE[ext] ?? 'doc',
    title: base.title ?? basename(file, ext).replace(/[-_]+/g, ' '),
    description: base.description,
    when: base.when,
    verify: base.verify,
    external: false,
    href: ext === '.pdf' && viewHref ? viewHref : downloadHref,
    downloadHref,
    viewHref,
    file,
    auto: base.auto,
    missing: !exists,
  };
}

/** Every resource for every session: resources.yaml entries + files dropped in public/files/<session>/. */
export async function getAllResources(): Promise<Resource[]> {
  const sessions = await getCollection('sessions');
  const lists = await getCollection('sessionResources');
  const files = localFiles();
  const out: Resource[] = [];
  for (const s of sessions) {
    const items = lists.find((l) => l.id === s.id)?.data.items ?? [];
    const listed = new Set<string>();
    for (const it of items) {
      if (it.file) {
        listed.add(it.file);
        out.push(fromFile(s.id, it.file, it));
      } else if (it.url) {
        out.push({
          session: s.id, type: it.type, title: it.title, description: it.description,
          when: it.when, verify: it.verify, external: true, href: it.url,
        });
      }
    }
    for (const f of files.filter((f) => f.startsWith(`${s.id}/`) && !listed.has(f))) {
      // A PDF that is only the twin of a listed PPTX is shown through the PPTX row, not twice.
      if (f.toLowerCase().endsWith('.pdf')) {
        const twinOf = [...listed].some((l) => l.replace(/\.[^.]+$/, '') === f.replace(/\.pdf$/i, '') && !l.toLowerCase().endsWith('.pdf'));
        if (twinOf) continue;
      }
      out.push(fromFile(s.id, f, { auto: true }));
    }
  }
  return out;
}

/** All local PDFs (listed or discovered) for the /view/ pages. */
export async function getPdfFiles(): Promise<{ file: string; title: string; session: string }[]> {
  const res = await getAllResources();
  const seen = new Map<string, { file: string; title: string; session: string }>();
  for (const f of localFiles().filter((f) => f.toLowerCase().endsWith('.pdf'))) {
    const r = res.find((x) => x.file === f);
    seen.set(f, { file: f, title: r?.title ?? basename(f, '.pdf'), session: f.split('/')[0] });
  }
  return [...seen.values()];
}

export const TYPE_LABEL: Record<ResType, string> = {
  slides: 'Slides', pdf: 'PDF', doc: 'Document', notes: 'Notes', code: 'Code', video: 'Video',
  github: 'GitHub', dataset: 'Dataset', link: 'Link', tool: 'Tool',
};
