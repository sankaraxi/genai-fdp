// Zod schemas for every content type. Bad content fails the build with a clear message.
import { z } from 'astro/zod';

const hhmm = z
  .string()
  .regex(/^([01]\d|2[0-3]):[0-5]\d$/, 'Use 24-hour time like "09:20" (quote it in YAML).');

export const RESOURCE_TYPES = [
  'slides', 'pdf', 'doc', 'notes', 'code', 'video', 'github', 'dataset', 'link', 'tool',
] as const;
export const WHEN = ['before', 'during', 'after'] as const;

export const resourceItem = z
  .object({
    type: z.enum(RESOURCE_TYPES),
    title: z.string().min(1),
    url: z.string().url().optional(),
    file: z.string().optional(), // path inside public/files/, e.g. "01-ai-evolution/slides.pdf"
    description: z.string().optional(),
    when: z.enum(WHEN).optional(),
    verify: z.boolean().optional(), // true = needs a human check, listed in VERIFY.md
  })
  .refine((r) => r.url || r.file, { message: 'A resource needs either `url` or `file`.' });

export const resourcesFile = z.object({ items: z.array(resourceItem).default([]) });

export const sessionSchema = z.object({
  title: z.string().min(1),
  order: z.number().int().positive(),
  duration: z.number().int().positive().optional(), // minutes; normally computed from schedule.yaml
  summary: z.string().min(1),
  objectives: z.array(z.string()).min(1),
  topics: z.array(z.string()).min(1),
  hands_on: z.boolean().default(false),
  speaker: z.string().optional(), // slug from team.yaml
  prerequisites: z.array(z.string()).default([]),
});

export const SCHEDULE_TYPES = [
  'registration', 'inauguration', 'lecture', 'hands-on', 'break', 'lunch', 'closing', 'other',
] as const;

export const scheduleSchema = z.object({
  rows: z
    .array(
      z.object({
        start: hhmm,
        end: hhmm,
        session: z.number().int().positive().optional(), // session `order`; title/type come from the session
        type: z.enum(SCHEDULE_TYPES).optional(),
        title: z.string().optional(),
        note: z.string().optional(),
      }).refine((r) => r.session || (r.title && r.type), {
        message: 'A schedule row needs `session: <order>` or both `title` and `type`.',
      }),
    )
    .min(1),
});

const link = z.object({ label: z.string(), url: z.string().url() });

export const teamSchema = z.object({
  groups: z.array(
    z.object({
      title: z.string(),
      people: z.array(
        z.object({
          slug: z.string().optional(),
          name: z.string(),
          designation: z.string().optional(),
          institution: z.string().optional(),
          role: z.string().optional(),
          photo: z.string().optional(), // file in public/, e.g. "people/name.jpg"
          email: z.string().optional(),
          links: z.array(link).default([]),
          bio: z.string().optional(),
        }),
      ),
    }),
  ),
});

export const coursesSchema = z.object({
  items: z.array(
    z.object({
      provider: z.string(),
      title: z.string(),
      url: z.string().url(),
      level: z.string().optional(),
      duration: z.string().optional(),
      topics: z.array(z.string()).default([]),
      description: z.string(),
      sessions: z.array(z.number().int().positive()).default([]),
      checked: z.string().optional(), // date the link was verified, YYYY-MM-DD
    }),
  ),
});

export const prerequisitesSchema = z.object({
  intro: z.string().optional(),
  groups: z.array(
    z.object({
      title: z.string(),
      items: z.array(
        z.object({
          id: z.string().regex(/^[a-z0-9-]+$/, 'id: lowercase letters, digits and dashes'),
          text: z.string(),
          note: z.string().optional(),
          optional: z.boolean().default(false),
          link: z.string().url().optional(),
        }),
      ),
    }),
  ),
  setupTest: z
    .object({
      title: z.string(),
      intro: z.string().optional(),
      steps: z.array(z.object({ text: z.string(), command: z.string().optional() })),
    })
    .optional(),
});

export const contactSchema = z.object({
  intro: z.string().optional(),
  people: z.array(
    z.object({
      name: z.string(),
      role: z.string(),
      email: z.string().optional(),
      phone: z.string().optional(),
    }),
  ),
  venue: z.object({ note: z.string().optional(), arrival: z.string().optional() }).default({}),
});

export const faqSchema = z.object({
  items: z.array(z.object({ q: z.string(), a: z.string() })),
});

export const programmeSchema = z.object({
  purpose: z.string(),
  about: z.string(),
  outcomes: z.array(z.string()),
  scope: z.array(z.string()).default([]),
  achieve: z.array(z.string()).default([]),
});

// ---- site.config.yaml ----
export const configSchema = z.object({
  id: z.string().regex(/^[a-z0-9-]+$/),
  programme: z.object({
    title: z.string(),
    shortTitle: z.string(),
    subtitle: z.string(),
    description: z.string(),
  }),
  institution: z.object({
    name: z.string(),
    department: z.string().optional(),
    url: z.string().url(),
    logos: z.array(z.object({ src: z.string(), alt: z.string(), href: z.string().url().optional() })).default([]),
  }),
  banner: z.string().nullable().default(null),
  event: z.object({
    date: z.coerce.string().regex(/^\d{4}-\d{2}-\d{2}/), // YAML may parse as Date; coerce keeps ISO prefix
    startTime: hhmm,
    endTime: hhmm,
    timezone: z.string(),
    venue: z.string(),
    venueAddress: z.string().default(''),
    mapUrl: z.string().default(''),
    audience: z.string(),
    mode: z.string().default(''),
  }),
  status: z.enum(['upcoming', 'live', 'completed']),
  statusLine: z.object({ upcoming: z.string(), live: z.string(), completed: z.string() }),
  registrationUrl: z.string().default(''),
  theme: z.object({
    accent: z.string().regex(/^#[0-9a-fA-F]{6}$/),
    accentDark: z.string().regex(/^#[0-9a-fA-F]{6}$/),
    defaultTheme: z.enum(['light', 'dark']).default('light'),
  }),
  social: z.array(z.object({ label: z.string(), url: z.string().url() })).default([]),
  feedback: z.object({
    provider: z.enum(['google-forms', 'tally', 'formspree', 'none']),
    embedUrl: z.string().default(''),
    openUrl: z.string().default(''),
    height: z.number().default(900),
  }),
  progress: z.object({ enabled: z.boolean() }),
  site: z.object({
    url: z.string().url(),
    base: z.string().default('/'),
    qrUrl: z.string().default(''),
    shortUrlLabel: z.string().default(''),
  }),
  footer: z.string().default(''),
  sections: z.object({
    programme: z.boolean().default(true),
    schedule: z.boolean().default(true),
    curriculum: z.boolean().default(true),
    prerequisites: z.boolean().default(true),
    resources: z.boolean().default(true),
    courses: z.boolean().default(true),
    team: z.boolean().default(true),
    contact: z.boolean().default(true),
    feedback: z.boolean().default(true),
    faq: z.boolean().default(true),
    qr: z.boolean().default(true),
  }),
});
export type SiteConfig = z.infer<typeof configSchema>;
