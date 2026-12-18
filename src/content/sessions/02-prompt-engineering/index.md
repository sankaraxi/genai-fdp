---
title: "Prompt Engineering"
order: 2
summary: "Write clear prompts and use a small set of techniques so a language model gives useful, checkable answers."
objectives:
  - "By the end you can write a prompt with a role, a task, context, a format and constraints."
  - "By the end you can improve a weak prompt using examples, step-by-step reasoning and a self-check."
  - "By the end you can keep a small personal prompt library for your own subject."
topics:
  - "Fundamentals of prompting"
  - "Effective prompt design and techniques"
hands_on: false
speaker: resource-person-1
prerequisites: ["1"]
---

## What is a prompt?

A **prompt** is the instruction you give the model. Analogy: briefing a very fast, very willing teaching assistant who knows nothing about your class. The vaguer the brief, the more guessing they do.

## The five parts of a good prompt

1. **Role**: who the model should act as. *"You are a lecturer in [subject]."*
2. **Task**: what to do, in one clear verb. *"Draft five viva questions."*
3. **Context**: facts it needs. *"For third-year students who have completed Unit 2."*
4. **Format**: how the answer should look. *"A table with columns Question, Difficulty, Expected answer."*
5. **Constraints**: limits and rules. *"Use only the syllabus topics below. If unsure, say so."*

Weak: *"Make questions on databases."*

Better: *"You are a database lecturer. Draft 5 viva questions on normalisation for third-year students who know ER diagrams. Return a table: Question, Difficulty (Easy/Medium/Hard), Expected answer in one sentence. If a question needs information I have not given, ask me first."*

## Techniques that work

- **Show examples (few-shot).** Give two sample outputs; the model copies the pattern.
- **Ask for steps.** "Think through this step by step, then give the final answer." Helps on reasoning tasks. See the chain-of-thought paper in the resources.
- **Ask it to ask you.** "Before answering, list any questions you need answered."
- **Separate instructions from data.** Put pasted text between clear markers such as `<document>` ... `</document>`.
- **Iterate.** The first answer is a draft. Reply with "shorter", "add one example", "more formal".
- **Ask for a check.** "List any claims in your answer that I should verify."

## Prompt template you can reuse

```text
Role: You are a [role] for [audience].
Task: [one clear verb + object]
Context: [facts, syllabus, constraints on scope]
Format: [table / bullets / word limit]
Rules: Use only the context above. If something is missing, ask me. Mark anything uncertain.
```

> [!TIP] Different tools behave differently, and tools change often. Treat prompts as drafts to test, not magic words.

## Safety habits

- Never paste student names, marks or private research data into a public tool.
- Check facts, numbers and references.
- Keep your own judgement; AI drafts, you decide.

## Quick practice (5 minutes)

Take the weak prompt "Explain recursion" and rewrite it using the five parts for a first-year class. Compare answers from the weak and the improved prompt.
