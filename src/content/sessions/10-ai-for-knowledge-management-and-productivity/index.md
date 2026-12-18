---
title: "AI for Knowledge Management and Productivity"
order: 10
summary: "Organise notes, papers and course material so you can find and reuse them, with AI helping to search, summarise and automate routine writing."
objectives:
  - "By the end you can describe a simple personal knowledge system: capture, organise, retrieve, reuse."
  - "By the end you can explain retrieval in everyday words, and why asking questions over your own documents beats a general chat."
  - "By the end you can build three reusable productivity prompts for tasks you do every week."
topics:
  - "Knowledge organisation"
  - "Retrieval"
  - "Productivity workflows"
hands_on: false
speaker: resource-person-2
prerequisites: ["3", "4"]
---

## The problem

Faculty collect a lot: lecture slides, papers, emails, meeting notes, circulars, question banks. Finding the right item next semester is the hard part.

## A four-step system

1. **Capture.** One inbox for everything: a notes app, a folder, a reference manager. Save with a clear file name: `2026-12_unit3_lecture-notes.md`.
2. **Organise.** Few folders, plain names, a short tag list. Write a one-line summary at the top of long files.
3. **Retrieve.** Find things by searching words or by asking questions over your own documents.
4. **Reuse.** Turn good outputs into templates: syllabus, rubric, email, report.

## What is retrieval?

When you ask a general chat model about your own handouts, it has not seen them. In **retrieval-augmented generation (RAG)**, the system first **searches your documents** for the passages that match your question and then gives only those passages to the model to answer from. The original idea is described in a 2020 paper (see resources).

Analogy: instead of asking a colleague to recall a rule from memory, you hand them the right page of the rulebook first. Fewer wrong guesses, and they can point to the page. This also helps with the "lost in the middle" problem (Session 4), because you send a few relevant passages instead of everything.

Ways to try retrieval without coding: tools that let you upload sources and ask questions, such as NotebookLM. Check each tool's privacy and file-limit policy first. [VERIFY]

## Productivity prompts worth saving

```text
Meeting notes to actions:
From the notes below, list decisions, action items (owner, due date if stated), and open questions. Do not invent owners or dates.
<notes>[paste]</notes>
```

```text
Email reply:
Draft a polite reply (under 120 words) to the email below. Tone: formal but warm. Include [point 1] and [point 2]. Do not promise anything I have not listed.
<email>[paste]</email>
```

```text
Lesson plan from outcomes:
Create a 50-minute lesson plan for [topic] with: 5-minute hook, 20-minute explanation, 15-minute activity, 10-minute check. Outcomes: [list]. Include one low-tech option if the projector fails.
```

## Habits that make it last

- **Keep a prompt library** in one file; version it.
- **Name your files well**; AI search cannot fix chaos.
- **Mind privacy.** No student records or personal data in tools you do not control.
- **Do a weekly review:** 15 minutes to tidy notes and update templates.

## Mini exercise (10 minutes)

Choose one task you repeat every week. Write the prompt, test it on real input, improve it twice, and save it. Share it with the person next to you.
