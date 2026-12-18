---
title: "AI for Visual Content and Assessment Generation"
order: 9
summary: "Create diagrams and visuals for lectures, and draft question banks aligned to outcomes, with human review."
objectives:
  - "By the end you can produce a lecture diagram from a text description using a text-to-diagram or image tool."
  - "By the end you can draft a set of questions mapped to learning outcomes and difficulty levels."
  - "By the end you can review AI-generated questions for correctness, fairness and clarity."
topics:
  - "AI visual content creation"
  - "Assessment and question generation"
hands_on: true
speaker: resource-person-2
prerequisites: ["2", "3"]
---

## Two jobs, one habit

AI can draft **visuals** and **questions** in minutes. The habit that makes it safe: **you review everything before students see it.**

## Visual content

Three routes, from most to least reliable for teaching:

1. **Diagrams from text (best for accuracy).** Ask the model to write diagram code, such as Mermaid, and render it. The diagram stays editable and exact. Mermaid is a text-based diagramming language. [VERIFY the Mermaid live editor still renders what you paste]
2. **Whiteboard-style sketches.** Tools like Excalidraw let you draw simply; AI can give you a layout idea.
3. **Image generation (illustrations).** Good for mood and cover pictures. Weak at labels and accurate scientific diagrams, since text inside generated images is often garbled. Check licence and your institution's rules before reuse. [VERIFY tool terms]

> [!NOTE] For anything with labels, equations or data, prefer route 1 and check every label.

## Assessment generation

Good questions start from **outcomes**, not from topics. A common scale for thinking levels is Bloom's taxonomy (remember, understand, apply, analyse, evaluate, create); see the Vanderbilt guide in the resources.

A solid workflow:

1. Paste your **outcomes** and **syllabus extract**.
2. Say the **mix**: how many questions per level and type (MCQ, short answer, case).
3. Ask for an **answer key with marking points**.
4. **Review:** is the key correct? Is there one best answer? Is any option a trick?
5. **Pilot** with a colleague.

Review checklist for each question: correct answer verified; clear wording; no hidden clue; matches the outcome; suitable difficulty; not a copy of a known public question; fair for all students.

## Hands-on activity (about 25 minutes)

Use your own Unit 3 outcomes.

### Part A: A lecture diagram

Prompt:

```text
Create a Mermaid flowchart for the process: [describe a process from your Unit 3, 6 to 8 steps]. Use short labels, top-to-bottom layout. Return only the Mermaid code in a code block.
```

Paste the code into the Mermaid live editor (link in resources) and check each box. Fix one label by hand.

### Part B: A mini question bank

Prompt:

```text
You are an assessment designer for [course], third year.
Outcomes:
1. [outcome]
2. [outcome]
Topic extract: [paste 150 to 250 words of your notes]
Create 6 questions: 2 MCQ (4 options, mark the correct one), 2 short-answer, 2 case-based.
Map each question to an outcome and a Bloom level.
For each give an answer key with 2 to 3 marking points.
Use only the topic extract. If it is not enough to write a good question, say so.
```

### Part C: Review it

1. Verify every answer yourself.
2. Ask the tool: `Find any question with more than one defensible answer, or an ambiguous word.`
3. Rewrite one weak question and note what was wrong.

### Part D: Make it fair

Ask: `Rewrite question 2 in simpler English without changing difficulty.` Compare.

## Take-away

AI gives you a draft question bank; you provide the validity.
