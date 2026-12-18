# FDP Learning Portal

A static, content-first learning portal for a one-day Faculty Development Programme (FDP). It looks like a plain university course page (think CS231n / CS144): schedule, curriculum, session notes, resources, courses, prerequisites checklist, people, contact and feedback, usable before, during and after the day.

Built with Astro 7 (static output), TypeScript, plain CSS, Zod-validated content collections and Pagefind search. No backend, no login, no third-party requests for core content.

## Run it

```bash
npm install
npm run dev        # http://localhost:4321/fdp-portal/  (the base path comes from site.config.yaml)
npm run build      # builds dist/ and the Pagefind search index
npm run preview    # serve dist/ locally (search works here, not in dev)
npm run check      # validate content, schedule, files and internal links
```

Needs Node 22.18 or newer (24 recommended).

## Change content (no code)

| I want to... | Edit |
|---|---|
| Rename the FDP, change colour, dates, venue, logo, status, feedback form, QR URL | `site.config.yaml` |
| Change the timetable | `src/content/data/schedule.yaml` |
| Add or edit a session | `src/content/sessions/<NN-slug>/index.md` and `resources.yaml` |
| Add slides or PDFs | drop them in `public/files/<session-slug>/` |
| People, contact, FAQ, courses, prerequisites | `src/content/data/*.yaml` |
| Programme page text | `src/content/data/programme.md` |

```bash
npm run new:session -- "Title of the session"   # scaffolds a session folder
```

Read [docs/HOW-TO-ADD-CONTENT.md](docs/HOW-TO-ADD-CONTENT.md) first.

## Docs

- [docs/HOW-TO-ADD-CONTENT.md](docs/HOW-TO-ADD-CONTENT.md): copy-paste examples, file handling, feedback questions
- [docs/REUSE-FOR-NEXT-FDP.md](docs/REUSE-FOR-NEXT-FDP.md): checklist for a new topic, dates and branding
- [docs/DEPLOY.md](docs/DEPLOY.md): GitHub Pages and Netlify
- [VERIFY.md](VERIFY.md): facts to confirm before publishing
- [docs/ASSUMPTIONS.md](docs/ASSUMPTIONS.md): decisions made where the brief was silent

## Other scripts

- `npm run check -- --online` also tests every external link.
- `npm run screenshots` takes 375/768/1280 px screenshots (needs `npm run preview` running; set `BASE_URL`).
- `node scripts/e2e.mjs` runs browser smoke tests (checklist persistence, dark mode, progress, schedule highlight, search).

## No quizzes

The portal contains no quizzes, tests or scoring. Feedback is collected through an external form you configure.
