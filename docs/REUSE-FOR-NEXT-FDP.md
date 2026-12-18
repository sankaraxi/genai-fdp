# Reusing this portal for the next FDP

No code changes are needed. Copy the repository, then work through this list.

## Branding and facts (`site.config.yaml`)

- [ ] `id` (new short id, so saved progress does not mix with the old FDP)
- [ ] `programme.title`, `shortTitle`, `subtitle`, `description`
- [ ] `institution` name, department, URL
- [ ] logos: replace files in `public/logos/` and update `institution.logos`
- [ ] `banner` (optional image in `public/`)
- [ ] `event.date`, `startTime`, `endTime`, `timezone`, `venue`, `venueAddress`, `mapUrl`, `audience`
- [ ] `status` (`upcoming` then `live` then `completed`)
- [ ] `theme.accent` and `theme.accentDark` (check contrast: link colour on white must be at least 4.5:1)
- [ ] `site.url` and `site.base` (the QR code, sitemap and Open Graph image use them)
- [ ] `feedback` form links
- [ ] `footer`, `social`, `registrationUrl`
- [ ] `sections` switches
- [ ] `progress.enabled`

## Topic

- [ ] Delete the old session folders in `src/content/sessions/` (and `public/files/<slug>/`)
- [ ] Create new ones: `npm run new:session -- "Title"`
- [ ] Edit `schedule.yaml` (every session needs a row)
- [ ] Rewrite `programme.md`
- [ ] Update `prerequisites.yaml`, including the "test your setup" steps
- [ ] Update `courses.yaml`: verify each URL loads and the course exists; set `checked`
- [ ] Update `faq.yaml`
- [ ] Mark unverified claims `[VERIFY]` and update `VERIFY.md`

## People and contact

- [ ] `team.yaml` (real names only with permission; `slug` values must match session `speaker`)
- [ ] `contact.yaml`

## Before publishing

- [ ] `npm run check -- --online`
- [ ] `npm run build && npm run preview`, then look at the home page on a phone
- [ ] Search the site for `[` to find leftover placeholders
- [ ] Print `/schedule` and `/prerequisites` once
- [ ] Print the poster from `/qr`
- [ ] After the event: `status: completed`, add slides/PDFs, rebuild
