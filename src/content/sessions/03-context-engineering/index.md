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

## The context window

Every model can read only a limited amount of text at once, called its **context window**, measured in tokens. Everything must fit: your input, the model's answer and the history. When the chat gets long, old messages are cut or summarised, and the model may forget early details.

> [!NOTE] Window sizes differ by model and change often. Check the provider's documentation for the model you use rather than trusting a number from a slide. [VERIFY]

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

## Quick practice (5 minutes)

Rewrite a messy 10-line prompt of your own into the five labelled blocks above. Remove one line that is not needed.
