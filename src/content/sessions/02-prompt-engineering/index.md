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

## Why prompts matter

The model only knows what is in the prompt plus what it learned in training (Session 1). It cannot see your syllabus, your students or your intent. Most "bad AI answers" are really **missing information in the prompt**. A good prompt replaces guessing with facts.

### Be specific: three quick upgrades

| Instead of | Write |
|---|---|
| "Explain recursion." | "Explain recursion to first-year students who know loops but not functions. Use one everyday analogy and one 6-line Python example." |
| "Summarise this." | "Summarise this in 5 bullets for a busy head of department. Put any decision needed on the last line." |
| "Make it better." | "Rewrite for a formal circular. Keep all dates and names. Keep it under 120 words." |

### Say what you want, not only what you do not want

"Do not be vague" gives the model little to work with. "Give one concrete example per point" tells it exactly what to do.

## Techniques that work

- **Show examples (few-shot).** Give two sample outputs; the model copies the pattern.
- **Ask for steps.** "Think through this step by step, then give the final answer." Helps on reasoning tasks. See the chain-of-thought paper in the resources.
- **Ask it to ask you.** "Before answering, list any questions you need answered."
- **Separate instructions from data.** Put pasted text between clear markers such as `<document>` ... `</document>`.
- **Iterate.** The first answer is a draft. Reply with "shorter", "add one example", "more formal".
- **Ask for a check.** "List any claims in your answer that I should verify."

### A worked example: improving a prompt in three rounds

**Round 1 (weak):** *"Write a quiz on Python lists."*
Result: generic questions, unknown level, no answers.

**Round 2 (add the five parts):** *"You are a Python instructor. Write 5 multiple-choice questions on Python lists for first-year students who have learned variables and loops. Format: question, four options A to D, correct answer, one-line reason."*
Result: right level and layout.

**Round 3 (add a check and a limit):** *"...Use only: indexing, slicing, append, pop and len. Make exactly one question about a common mistake. After the quiz, list any question that has more than one defensible answer."*
Result: scoped to your syllabus, with the model flagging its own weak spots.

> [!TIP] Change one thing at a time between rounds. Then you know which change helped.

### Few-shot in practice

```text
Turn each topic into a learning outcome starting with a verb.

Topic: Sorting algorithms
Outcome: Compare bubble sort and merge sort by time complexity.

Topic: SQL joins
Outcome: Write a query that joins two tables to answer a question.

Topic: Recursion
Outcome:
```

The two examples teach the format, the verb style and the length. The model completes the last line in the same pattern.

### Structuring a long prompt

For longer prompts, label the parts clearly so the model does not mix up instructions and material:

```text
<instructions>
Summarise the feedback below into 3 themes with one quote each.
</instructions>

<feedback>
[paste comments here]
</feedback>

<format>
A table: Theme, Number of comments, Quote.
</format>
```

### Useful habits

- **Start a fresh chat for a new task.** Old messages stay in the context and can pull answers off course (more in Session 3).
- **Ask for a different version.** If the first answer is stiff, say "Give me a version that sounds more natural" or "Give three options with different tones".
- **Give the audience and the purpose.** "For students" is vague; "for a 10-minute revision before the exam" is useful.
- **Set the length.** Ask for a word, bullet or sentence limit.
- **Reuse what worked.** When a prompt works, save it (see the prompt library below).

## Prompt template you can reuse

```text
Role: You are a [role] for [audience].
Task: [one clear verb + object]
Context: [facts, syllabus, constraints on scope]
Format: [table / bullets / word limit]
Rules: Use only the context above. If something is missing, ask me. Mark anything uncertain.
```

> [!TIP] Different tools behave differently, and tools change often. Treat prompts as drafts to test, not magic words.

## Common mistakes

| Mistake | Fix |
|---|---|
| One huge request with many tasks | Split it into steps and check each result |
| No audience or level given | Name the year, the prior knowledge and the purpose |
| Assuming the model knows your syllabus | Paste the relevant topics or outcomes |
| Accepting the first answer | Iterate: ask for changes, then ask for a self-check |
| Asking for sources or exact figures from memory | Supply the source text, or verify elsewhere |
| Treating a prompt as universal | Test on the tool you will actually use |

## Build a small prompt library

Keep a note or document with 5 to 10 prompts for tasks you repeat. For each, record: **the task, the prompt, the tool used, what to check in the answer**. Example tasks: draft a lab sheet, rewrite an email politely, generate viva questions, summarise reviewer comments.

## Safety habits

- Never paste student names, marks or private research data into a public tool.
- Check facts, numbers and references.
- Keep your own judgement; AI drafts, you decide.

## Advanced: prompts for reasoning and checking

- **Ask for the plan first.** "Outline your approach in 3 steps. Wait for my approval before writing the full answer."
- **Ask for alternatives.** "Give two different approaches and say when each is better."
- **Ask it to critique itself.** "Review your answer as a strict external examiner and list weaknesses."
- **Ask for uncertainty.** "Mark each claim as certain, likely or unsure."

> [!NOTE] Step-by-step instructions help most on multi-step problems. Newer reasoning-focused models often think before answering on their own, so you may not need to ask. Test both ways on your own task.

## Quick practice (5 minutes)

Take the weak prompt "Explain recursion" and rewrite it using the five parts for a first-year class. Compare answers from the weak and the improved prompt.
