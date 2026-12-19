---
title: "Context Engineering"
order: 3
summary: "Decide what a language model sees, in what order and in what shape, so it can do the job."
objectives:
  - "By the end you can explain what the context window is and why more text is not always better."
  - "By the end you can structure a context with instructions, reference material, examples and the question."
  - "By the end you can trim and organise a long document so the model uses the right parts."
topics:
  - "Principles of context engineering"
  - "Managing and structuring context for LLMs"
hands_on: false
speaker: resource-person-1
prerequisites: ["2"]
---

## From prompts to context

A prompt is one instruction. **Context** is *everything* the model can see when it answers: your instructions, the chat so far, pasted documents, examples, tool results. **Context engineering** is choosing and arranging that material on purpose.

Analogy: a lecturer walks into an exam hall. The paper (prompt) matters, but so do the permitted books, the formula sheet and the time left. Give the wrong books and a brilliant student fails.

### Prompt engineering vs context engineering

| | Prompt engineering | Context engineering |
|---|---|---|
| Focus | How you word one request | What the model sees overall |
| Scope | A single message | Instructions, history, documents, examples, tool results, memory |
| Typical fix | Rewrite the instruction | Add, remove, reorder or summarise material |
| Best for | One-off tasks | Repeated work, long documents, multi-step tasks and agents (Session 11) |

### What goes into the context

| Layer | Examples | Who controls it |
|---|---|---|
| **System instructions** | Rules set by the tool or by you ("answer briefly, cite the syllabus") | Tool maker, or you in custom instructions |
| **Your prompt** | The task and the question | You |
| **Chat history** | Earlier messages in this conversation | Grows automatically |
| **Reference material** | Pasted text, attached files, search results | You or the tool |
| **Examples** | Sample inputs and outputs | You |
| **Tool results** | Output from search, code or a database | The tool |
| **Memory** | Saved facts from earlier chats, if switched on | The tool and you |

Seeing the layers helps you debug: when an answer is wrong, ask *which layer was missing, wrong or too long?*

## The context window

Every model can read only a limited amount of text at once, called its **context window**, measured in tokens. Everything must fit: your input, the model's answer and the history. When the chat gets long, old messages are cut or summarised, and the model may forget early details.

> [!NOTE] Window sizes differ by model and change often. Check the provider's documentation for the model you use rather than trusting a number from a slide.

### Why more text is not always better

- **Cost and speed:** more tokens cost more and take longer to process.
- **Distraction:** irrelevant text competes with the useful parts. The model can latch onto the wrong passage.
- **Conflicts:** if two pasted documents disagree, the model may blend them or pick one without saying so.
- **Position effects:** details buried in the middle of a very long input are used less reliably (Session 4).

A useful rule: **include it if the answer would change without it.**

### A rough sense of size

A token is about three-quarters of an English word. As a rough guide, a page of text is several hundred tokens, and a long report can run to tens of thousands. Many tools can show a token or word count, so check before you paste a whole book.

## Principles

1. **Relevant beats long.** Add only what the task needs. Extra text can distract.
2. **Structure it.** Label parts clearly: `<instructions>`, `<syllabus>`, `<examples>`, `<question>`. Headings and delimiters help the model, and you.
3. **Put the question last.** After long material, restate the task right at the end.
4. **Show, do not only tell.** Two good examples often beat a paragraph of rules.
5. **Ground it.** Paste the real syllabus or paper and say "use only this".
6. **Reset when stuck.** If a chat drifts, start a new one with a short summary.
7. **Keep what is stable.** Save reusable context (course outline, style guide) as a file you paste each time.

## A structured context for Unit 3

```text
<role>You are a teaching assistant for [course].</role>
<syllabus>[paste Unit 3 outcomes and topics]</syllabus>
<style>Plain English. Examples from [local industry]. Max 150 words per answer.</style>
<examples>
Q: [sample question]  A: [sample answer in your style]
</examples>
<task>Draft 5 short-answer questions on subtopic 3.2. Use only the syllabus above.</task>
```

### Before and after: trimming context

**Before (about 400 words pasted):** the whole course handbook, three old emails, and the line "make a quiz".

**After (about 80 words):**

```text
<syllabus>Unit 3: Normalisation (1NF, 2NF, 3NF); functional dependencies.</syllabus>
<audience>Second-year CSE, know ER diagrams.</audience>
<task>Write 5 short-answer questions on 1NF to 3NF. Use only the syllabus above.</task>
```

The second version is cheaper, faster and more on target, because every line earns its place.

### Context in a long chat

- **Summarise and restart.** Ask: "Summarise the decisions and facts so far in 10 bullets." Start a new chat with that summary at the top.
- **Pin the rules.** Repeat the key rules (audience, length, style) when a chat becomes long, since early instructions may fade.
- **One task per chat.** Mixing marking, emails and lecture planning in one thread muddies the context.
- **Correct, do not argue.** If the model goes wrong, restate the correct fact once and move on. A long argument fills the window with the mistake.

### Reusable context files

Keep short files you paste or attach at the start of work:

| File | Contents |
|---|---|
| `course-outline.md` | Unit titles, outcomes, level of students |
| `style-guide.md` | Tone, reading level, preferred terms, length limits |
| `question-format.md` | One or two model questions with answer keys |
| `do-not.md` | Things to avoid, such as inventing references |

Some tools call this a "project" or "custom instructions", where files and rules are saved once and applied to every chat.

## Handling long sources

- **Chunk and summarise.** Split a 60-page document into sections, summarise each, then work from the summaries.
- **Retrieve, then read.** Search for the relevant passages first and paste only those. This idea is called **retrieval**; Session 10 returns to it.
- **Use files and tools.** Many assistants let you attach files so you do not paste everything.
- **Keep a running notes file.** Ask the model to maintain a short "facts so far" list you carry into new chats.

## Common mistakes

- Pasting everything "just in case".
- Contradicting yourself across messages.
- Hiding the real task in the middle of a long message (next session explains why this hurts).
- Trusting that the model remembers a chat from last week. It does not, unless the tool has a memory feature you switched on.

## Context for tools and agents

When a model can search, read files or run code, **tool results flow into the context too**. A tool that returns a 50-page dump fills the window as surely as a paste. Good setups return short, relevant results and let the model ask for more. This is why the same idea, deciding what the model sees, matters even more for agents (Session 11).

## Checklist before you hit send

- Is the task stated clearly, and repeated at the end if the input is long?
- Does the context hold everything the model needs, and nothing it does not?
- Are the parts labelled, and instructions separated from material?
- Did I say what to do if information is missing?
- Is there anything sensitive that should not leave my institution's approved tools?

## Quick practice (5 minutes)

Rewrite a messy 10-line prompt of your own into the five labelled blocks above. Remove one line that is not needed.
