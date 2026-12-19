---
title: "AI for Knowledge Management and Productivity"
order: 10
summary: "Organise notes, papers and course material so you can find and reuse them, with AI helping to search, summarise and automate routine writing."
objectives:
  - "By the end you can describe a simple personal knowledge system: capture, organise, retrieve, reuse."
  - "By the end you can explain retrieval in everyday words, and why asking questions over your own documents beats a general chat."
  - "By the end you can build three reusable productivity prompts for tasks you do every week."
  - "By the end you can set up a simple Obsidian vault and explain three ways to connect it with Claude so that Claude remembers what matters."
topics:
  - "Knowledge organisation"
  - "Retrieval"
  - "Productivity workflows"
  - "Obsidian and Claude memory"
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

Ways to try retrieval without coding: tools that let you upload sources and ask questions, such as NotebookLM. Check each tool's privacy and file-limit policy first.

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

## Obsidian: a personal knowledge base that you own

**Obsidian** is a free note-taking app (see resources; check the licence terms for work use). Its key idea is that your notes are **plain Markdown files in a normal folder on your own computer**. That folder is called a **vault**. There is no lock-in: any text editor, and any AI tool that can read files, can use the same notes.

Analogy: a physical filing cabinet that you own, with a very good index, instead of notes locked inside someone else's app.

### Why it suits faculty and AI together

| Feature | What it means | Why it helps with AI |
|---|---|---|
| **Plain Markdown files** | Each note is a `.md` text file | Easy for a model to read; you can paste or attach a note directly |
| **Links** `[[Note name]]` | Connect one note to another | Builds a web of ideas, so related context can be found and gathered |
| **Backlinks** | Each note shows which notes link to it | Shows connections you forgot |
| **Tags** `#unit3` and **properties** | Labels and fields at the top of a note | Lets you filter and tell an AI which notes to use |
| **Graph view** | A map of notes and links | Spots isolated notes and clusters |
| **Templates, daily notes** | Reusable note layouts | Consistent structure makes retrieval and prompting easier |
| **Community plugins** | Add-ons written by others | Can connect to AI tools; review each plugin before you install it |

> [!NOTE] Obsidian is one choice among many. The ideas below (plain files, clear names, links, short summaries) work in any notes tool.

### Set up your first vault (15 minutes)

1. Download Obsidian from the official site and install it.
2. Choose **Create new vault**, give it a name such as `Teaching`, and pick a folder on your computer. Note where it is; that folder is your vault.
3. Create a few top-level folders, for example:

   ```text
   Teaching/
     00-Inbox/          quick capture, sort weekly
     10-Courses/        one subfolder per course
     20-Research/       paper notes, ideas
     30-Admin/          meetings, circulars
     40-Prompts/        your saved prompts
     90-Templates/      note templates
     Attachments/       images and PDFs
   ```

4. Turn on **Daily notes** and **Templates** in *Settings, Core plugins*.
5. Create your first note and link to another with double square brackets: `[[Unit 3 outline]]`.
6. Back up the vault folder (cloud drive, external disk or Obsidian's own sync service). The files are yours, so backup is your job.

### A note layout that works well with AI

Put a short, consistent header at the top of each note. The header is called **properties** (also known as YAML frontmatter):

```text
---
title: Unit 3 - Normalisation
course: Database Systems
type: lecture-notes
status: draft
tags: [unit3, normalisation]
updated: 2026-12-19
summary: One-paragraph summary of what this note covers and who it is for.
---
```

Then write the note in short sections with clear headings. The `summary` line is the most valuable part: a model (or you in a year's time) can read ten summaries quickly without opening ten notes.

### Naming and linking habits

- **File names:** plain and consistent, such as `2026-12 Unit3 Normalisation.md`. Avoid names like `final_v2_new.md`.
- **One idea per note.** Short notes link better than one giant note.
- **Link as you write.** If a concept has its own note, link it.
- **A map note.** For each course keep one `Course map` note that links to every unit note. It acts like a table of contents for you and for an AI.
- **Keep sensitive material out.** Do not store student names, marks or private data in a vault you plan to share with an AI tool.

### Three note templates to create

```text
Template: Lecture note
---
course:
unit:
type: lecture-notes
tags: []
summary:
---
## Learning outcomes
## Key ideas
## Worked example
## Common mistakes
## Questions to ask students
## Links
```

```text
Template: Paper note
---
type: paper
authors:
year:
source:
tags: []
summary:
---
## Problem
## Method
## Findings
## Limits
## How I could use it in teaching
```

```text
Template: Meeting note
---
type: meeting
date:
people: []
---
## Decisions
## Actions (owner, due date)
## Open questions
```

## How Claude "remembers": three different things

People say "memory" for several different features. Keep them apart:

| Kind | What it is | Where it lives | You control it by |
|---|---|---|---|
| **1. Chat memory** | Claude keeps useful facts and preferences about you across chats, if the feature is on | Inside your Claude account | Settings: view, edit, pause or delete memories |
| **2. Project knowledge and instructions** | A workspace with your standing instructions and uploaded files that apply to every chat in it | Inside your Claude account | Editing the project's instructions and files |
| **3. File-based memory** | Plain files that a tool reads at the start of each session, for example a `CLAUDE.md` file in Claude Code | On your computer, in your folder | Editing the files yourself |

> [!NOTE] Names, menu locations and plan availability change often. Open Claude's settings and help centre to see what your account has today. This session explains the ideas that stay the same.

A model itself has **no memory between chats**. (Session 3: it only sees what is in its context.) Every "memory" feature is a way of **putting the right notes back into the context at the start**. Obsidian is a good place to keep those notes, because you decide what is in them.

### What to remember, and what not to

| Good to remember | Better not to store |
|---|---|
| Your role, subjects and the level you teach | Student names, marks or contact details |
| Preferred tone, reading level and format | Passwords, keys and private IDs |
| Course outlines and learning outcomes | Unpublished exam papers (unless your institution allows it) |
| Terms and spellings you prefer | Anything you would not want in a screenshot |
| Your saved prompts and templates | Opinions about named colleagues or students |

## Three ways to connect Obsidian and Claude

Pick the simplest one that meets your need. Start with Way 1.

### Way 1: Copy or attach notes (no setup, works with any Claude chat)

Because Obsidian notes are plain text, you can bring them into Claude by hand.

1. In Obsidian, open the note and copy its text (or find the file in your vault folder).
2. In Claude, paste it between labels, or attach the file:

   ```text
   <course_context>
   [paste your Course map and the Unit 3 note here]
   </course_context>
   <task>Draft 5 short-answer questions on Unit 3, in the style of the examples in the context.</task>
   ```

3. Keep one `AI context` note in your vault that holds the short, stable facts about you and your course. Paste it at the start of any new chat. This works as manual memory that you can read and edit.

*Strength:* simple and private; you see exactly what goes in. *Weakness:* manual, and long notes use up the context window (Sessions 3 and 4).

### Way 2: A Claude Project fed from your vault (standing memory for a course)

A **Project** is a workspace in Claude where you set instructions once and upload files that every chat in that project can use.

1. Create one project per course, for example `Database Systems 2026`.
2. In the project instructions, write who you are, your audience and your style rules (copy from your `AI context` note).
3. Upload the **small set of notes that matter**: the course map, unit outlines, the style guide, a model question. Export or copy them from your vault.
4. Start each new chat inside the project. Claude then sees those instructions and files without you pasting them again.
5. **Refresh on a schedule.** When a note changes in Obsidian, re-upload it. An out-of-date file is worse than none.

*Strength:* reuse without re-pasting; a separate memory per course. *Weakness:* it is a copy of your notes, so you must keep it in step. Check the current limits on file size and number.

### Way 3: Let Claude work directly on the vault folder (file-based memory)

Because a vault is just a folder of Markdown files, a tool that can read and write files can use it directly. **Claude Code** (Anthropic's command-line coding assistant, also usable inside code editors) is one such tool. Session 7 introduces it for programming; it also works well for notes.

1. Open a terminal in your vault folder (or open the folder in your editor with Claude Code).
2. Create a file named `CLAUDE.md` at the top of the vault. Claude Code reads this file at the start of each session, so it works as standing memory. Example:

   ```text
   # About this vault
   This is Dr [Name]'s teaching vault for engineering courses.

   ## Structure
   - 00-Inbox: unsorted capture. Never delete files here.
   - 10-Courses: one folder per course. Each has a "Course map" note.
   - 40-Prompts: saved prompts.

   ## Rules
   - Write in plain English, short sentences.
   - Every note starts with properties: title, type, tags, summary.
   - Link related notes with [[wikilinks]].
   - Never edit or read files in 30-Admin without asking.
   - Do not invent references. If unsure, write "needs checking".

   ## Common tasks
   - "Weekly review": list notes changed this week, suggest tags and links.
   - "Summarise inbox": one-line summary of each Inbox note.
   ```

3. Ask for tasks in plain words: *"Read the Unit 3 notes and write a one-paragraph `summary` property for each note that lacks one."* or *"Create a question bank note from the Unit 3 lecture notes, using the `Question format` template."*
4. **Review the changes.** The tool shows what it wants to change; read it before you approve. Keep the vault backed up (or under version control) so that you can undo changes.

Claude Code can also keep its own **memory notes** in a folder of small Markdown files with an index, so that facts it learns about your preferences carry into later sessions. Because they are plain files, you can open, edit or delete them like any other note.

*Strength:* Claude can search, read and update many notes, and the memory is plain text you control. *Weakness:* it needs a terminal and care with permissions. Start with a **copy** of a small vault while you learn.

### Other connection routes (for later)

- **Community plugins in Obsidian** can send a note or selection to an AI model. Read the plugin's description, the permissions it needs and its privacy notes first, since some send note text to an outside service.
- **Connectors using MCP (Model Context Protocol)** let an AI app reach tools and files through a standard interface. Some community servers expose a vault to Claude. Treat any third-party server as software you are giving access to your files: install only what you trust.

### Which way should I pick?

| If you want to... | Choose |
|---|---|
| Try it today with no setup | Way 1: paste or attach notes |
| Give one course a standing set of instructions and files | Way 2: a Claude Project |
| Let AI organise, summarise and update many notes | Way 3: Claude Code on a vault copy |
| Keep everything private to your own computer | Local models (Session 5) plus Way 3-style file notes |

## A weekly routine: Obsidian plus Claude

| When | Step | Time |
|---|---|---|
| During the week | Capture everything into `00-Inbox` (notes, ideas, links) | as you go |
| Friday | Ask Claude to summarise each inbox note in one line and suggest a folder and tags | 5 min |
| Friday | You decide: file, link or delete. AI suggests; you choose | 5 min |
| Friday | Update the `AI context` note and any Project file that changed | 5 min |
| Monthly | Ask for a list of notes with no summary or no links, and fix them | 15 min |

## Safety and privacy for a vault used with AI

- **Know what leaves your computer.** Pasting into or attaching to a cloud tool sends that text to the provider. Read the privacy and data-use settings for your plan and your institution's rules.
- **Separate private from shareable.** Keep sensitive notes in a different vault or folder that is never shared with AI.
- **Check before you trust.** AI summaries and links can be wrong. Spot-check, especially for dates, figures and references.
- **Keep backups.** Any tool that edits files can edit them wrongly.
- **Review memory now and then.** Open the saved memories, `CLAUDE.md` and Project files each term and delete what is out of date or no longer needed.

## Hands-on: build your starter vault (20 minutes)

1. Create a vault called `Teaching` with the folders above.
2. Write an `AI context` note (10 lines): your role, subjects, audience, tone, three rules (for example "do not invent references").
3. Create a `Course map` note for one course with links to three unit notes.
4. Paste the `AI context` and one unit note into Claude using Way 1. Ask for 3 revision questions. Judge the result.
5. If your trainer or IT team allows it, try Way 2 (a Project) with the same files and compare: what did you not have to paste again?
6. Write down: one thing that you would store as memory, and one thing you would never store.

## Quick check

1. In one sentence, why can a model "remember" nothing between chats by itself?
2. What is the difference between chat memory and a `CLAUDE.md` file?
3. Name two kinds of information that should not go into any AI memory.

*Answers: 1) It only sees what is in its context, so memory features re-insert saved notes each time. 2) Chat memory lives in your Claude account and is managed in settings; `CLAUDE.md` is a plain file on your computer that you edit yourself. 3) For example, student names or marks, and passwords or keys.*

## Habits that make it last

- **Keep a prompt library** in one file; version it.
- **Name your files well**; AI search cannot fix chaos.
- **Mind privacy.** No student records or personal data in tools you do not control.
- **Do a weekly review:** 15 minutes to tidy notes and update templates.

## Mini exercise (10 minutes)

Choose one task you repeat every week. Write the prompt, test it on real input, improve it twice, and save it. Share it with the person next to you.
