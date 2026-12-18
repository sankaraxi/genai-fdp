# Assumptions

1. **Schedule gaps in the brief.** The two blank slots were filled as "Registration and tea" 08:30 to 09:00 and "Welcome and inauguration" 09:00 to 09:20. Edit `schedule.yaml` if different.
2. **Session durations** (25 to 35 minutes) are computed from the schedule you gave; the 4:30 PM end is the closing row's end.
3. **Hands-on sessions** are 5, 7, 9 and 11, as in the brief.
4. **No real people, emails, phones, venue, map, logos, dates beyond 19 Dec 2026, or site URL.** All are `[placeholders]` and highlighted yellow. Logos are dashed placeholder SVGs.
5. **Speaker assignment** (resource person 1 for sessions 1 to 6, 2 for 7 to 11) is a placeholder example.
6. **Site URL and base** are placeholders (`https://your-username.github.io`, `/fdp-portal`) so the QR code points nowhere real until you change them.
7. **Fonts:** system font stacks (Source Serif / Charter / Georgia for body, Inter / system sans for tables and controls, system monospace). No font files, no third-party font requests. If Source Serif or Inter is installed on the reader's device it is used.
8. **Markdown:** Astro 7's default Markdown engine does not run remark plugins, so the `unified` pipeline (`@astrojs/markdown-remark`) is installed for the callout and [VERIFY] plugin. Shiki syntax colours are turned off on purpose (plain, theme-friendly code blocks with a copy button).
9. **Islands:** plain TypeScript modules, no framework. Content pages ship only small page-specific scripts.
10. **Progress/checklist** use localStorage under `fdp:<id>:progress`. The prerequisites checklist is saved even if `progress.enabled` is false (it is a checklist, not progress tracking); progress UI hides entirely when disabled.
11. **Courses:** level/duration only where the provider page states them. Google Skills, LMArena and a Zapier blog link were dropped because they could not be verified by script.
12. **Tool facts:** see VERIFY.md. No model names, prices or version numbers are stated as fact; `llama3.2` is used once as an example that exists in the Ollama library listing.
13. **Dark theme** is opt-in via the toggle (light is the default, per the brief) and is remembered in the browser.
14. **PDF viewer** uses the browser's built-in PDF support (`<object>`); browsers without it show a download link.
15. **Open Graph image** is generated at build with `sharp`: plain text on white, no artwork.
16. **Reference sites** were read as HTML with curl (the WebFetch tool was blocked); layout cues (course-info tables, sticky link bar, narrow serif column) were reproduced, not text or logos.
