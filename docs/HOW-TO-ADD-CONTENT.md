# How to add content

You only edit text files and drop files into folders. Run `npm run check` after changes; it explains problems in plain words.

## 1. Add a session

```bash
npm run new:session -- "AI for Lab Safety"
```

This creates:

```
src/content/sessions/12-ai-for-lab-safety/index.md       <- title, objectives, notes
src/content/sessions/12-ai-for-lab-safety/resources.yaml <- links and files
public/files/12-ai-for-lab-safety/                       <- drop slides/PDFs here
```

Then put it on the timetable in `src/content/data/schedule.yaml`:

```yaml
  - { start: "16:10", end: "16:40", session: 12 }
```

The duration shown on the site is **computed** from start and end. You never type it twice.

### Session file (`index.md`)

```markdown
---
title: "AI for Lab Safety"
order: 12                  # unique number; controls the order
summary: "One sentence."
objectives:
  - "By the end you can ..."
topics:
  - "Topic one"
hands_on: true             # true shows a Hands-on marker
speaker: resource-person-1 # optional: a slug from team.yaml
prerequisites: ["2"]       # optional: other sessions' order numbers
---

## Lesson notes in Markdown

Tables, images, code blocks (with a copy button) all work.

> [!NOTE] Callout. Also: TIP, WARNING, TRY, DEFINITION.

Unchecked fact? Write [VERIFY] next to it. It shows a yellow tag and is counted by `npm run check`.
```

Images: put the file in `public/images/` and write `![Alt text](/images/name.png)`. If the site is on a sub-path (GitHub Pages), prefer the file in `public/files/<session>/` and link it from `resources.yaml`.

## 2. Resources (`resources.yaml`)

```yaml
items:
  - type: link          # slides | pdf | doc | notes | code | video | github | dataset | link | tool
    title: "Official docs"
    url: "https://example.com/docs"
    description: "Why it is useful."
    when: before        # optional: before | during | after

  - type: slides
    title: "Slides"
    file: "12-ai-for-lab-safety/slides.pptx"   # path inside public/files/
```

Items with `when: after` appear in the **After the FDP** list on `/resources`. Add `verify: true` to show a [VERIFY] tag.

## 3. Files, PDFs and slides

Drop files in `public/files/<session-slug>/`. **They appear automatically** on the session page and in `/resources`, even if you do not list them in `resources.yaml` (the type comes from the extension). List them only to give a nicer title or description.

- **PDF**: opens in an inline viewer page (`/view/...`) with a download link.
- **PPTX / DOCX / XLSX**: browsers cannot show these, so you get a **download link**. If a PDF with the **same name** exists (`slides.pptx` and `slides.pdf`), the row also gets a **View PDF** link. Export a PDF from PowerPoint to get this.
- Keep files small (a few MB) so the site stays fast and phones can open them.

## 4. Other content files (`src/content/data/`)

| File | What it holds |
|---|---|
| `schedule.yaml` | timetable rows |
| `team.yaml` | people in groups; give a `slug` to link a speaker to sessions |
| `courses.yaml` | suggested courses; `topics` drive the filter |
| `prerequisites.yaml` | checklist groups and the "test your setup" steps |
| `contact.yaml` | organiser contacts |
| `faq.yaml` | questions and answers (supports `**bold**`, `` `code` ``, `[text](url)`) |
| `programme.md` | purpose, outcomes, scope for the Programme page |

Examples:

```yaml
# schedule.yaml
- { start: "10:20", end: "10:35", type: break, title: "Tea break" }   # types: registration inauguration lecture hands-on break lunch closing other

# team.yaml (inside a group's people:)
- { slug: dr-rao, name: "Dr. A. Rao", designation: "Professor", institution: "Dept of CSE", role: "Resource person", photo: "people/rao.jpg", links: [{ label: "Profile", url: "https://example.edu/rao" }] }

# courses.yaml
- { provider: "Example University", title: "Intro to X", url: "https://example.edu/x", level: "Beginner", topics: [Fundamentals], description: "One line.", checked: "2026-12-15" }

# prerequisites.yaml (inside a group's items:)
- { id: s-python, text: "Install Python 3.", link: "https://www.python.org/downloads/", optional: true }
```

Use real photos and people only with permission. Anything in `[square brackets]` is shown highlighted as a placeholder.

## 5. Status: before, during, after

In `site.config.yaml` set `status: upcoming | live | completed`. `completed` changes wording to past tense; nothing is closed or hidden. The schedule highlights the current row automatically on the programme date (using the schedule's time zone), whatever the status.

## 6. Feedback form

In `site.config.yaml`:

```yaml
feedback:
  provider: google-forms     # or tally | formspree | none
  embedUrl: "https://docs.google.com/forms/d/e/XXXX/viewform?embedded=true"
  openUrl:  "https://forms.gle/XXXX"
```

Google Forms: **Send > `<>` Embed**, copy the `src` URL. If nothing is configured, the page shows a setup notice.

### Recommended feedback questions (copy into your form)

1. Overall, how useful was the programme? (1 to 5)
2. Which session was most useful to you? (list of sessions)
3. Which session was least useful? Why? (short answer)
4. The pace of the day was: too slow / about right / too fast
5. The hands-on activities were: too easy / about right / too hard
6. Were the slides, notes and resources clear and easy to find? (1 to 5)
7. What will you try in your own teaching or research in the next month? (short answer)
8. Which topic do you want a follow-up on? (checkbox list)
9. How was the venue, food and technical support? (1 to 5)
10. Any other suggestions? (long answer)
11. Optional: name, department, email (only if you want a reply)

Do not turn this into a graded quiz.

## 7. Progress (optional)

`progress.enabled: true` shows "Mark as complete" on sessions, a count in the top bar and a `/progress` page with export/import/reset. Data lives only in the visitor's browser. `false` removes all of it.

## 8. Turn sections off

In `site.config.yaml` under `sections:`, set any of them to `false` to hide it from the top bar and home page.

## 9. Check before you publish

```bash
npm run check             # schemas, schedule overlaps/gaps, missing files, broken links
npm run check -- --online # also test external links
npm run build && npm run preview
```
