---
title: "Lost in the Middle"
order: 4
summary: "Why language models can miss information buried in the middle of a long input, and how to design around it."
objectives:
  - "By the end you can describe the 'lost in the middle' finding in one or two sentences."
  - "By the end you can reorder a long prompt so the important parts sit near the start and the end."
  - "By the end you can run a quick position test on your own document and read the result with care."
topics:
  - "The 'lost in the middle' phenomenon"
  - "Implications for working with LLMs"
hands_on: false
speaker: resource-person-1
prerequisites: ["3"]
---

## The finding

Researchers (Liu et al., 2023; published in TACL in 2024) tested language models on two tasks: answering a question from several documents, and finding a value in a list of key-value pairs. They moved the **position** of the relevant information inside the input.

What they reported: performance is often **highest when the relevant information is at the beginning or end** of the input and **drops significantly when it is in the middle**, even for models built for long contexts. The curve looks like the letter U.

Analogy: when you read a long email, you remember the first lines and the last lines (and the sign-off). The middle paragraphs blur.

> [!NOTE] This is a research result about specific models tested at that time. Newer models may behave differently. Treat it as a design habit to test, not a law. The paper is listed in the resources; read the abstract. [VERIFY current behaviour of the models you use]

## Why you should care

- A long syllabus plus 40 pages of notes plus a question? The model may under-use the middle pages.
- More documents in the prompt can make answers **worse**, not better, if the useful one is buried.
- A bigger context window is not the same as better use of the window.

## Practical rules

1. **Put critical instructions at the start and repeat them at the end.**
2. **Put the most relevant document first or last**, not in a pile in the middle.
3. **Send fewer, better passages.** Retrieve the top few instead of pasting everything.
4. **Number and label** sources, and ask the model to quote the line it used. Quotes are checkable.
5. **Split big jobs.** Summarise section by section, then combine.
6. **Test position yourself.** Move the key fact and see if the answer changes.

## A quick position test (do it in your chat tool)

1. Take a document with 10 short paragraphs. Hide one specific, checkable fact (for example, a made-up room number "Lab 4B") in paragraph 1.
2. Ask: *"What lab room is mentioned? Quote the sentence."*
3. Repeat with the fact in paragraph 5 or 6, then paragraph 10.
4. Note which positions work. Run each position two or three times, as answers vary.

Do not over-read a small test. It shows the idea; it does not prove how a model behaves in general.

## What it means for teaching with AI

- When you ask a model to grade a long answer or summarise a long article, spot-check the middle section yourself.
- For long reading lists, process one chapter at a time.
- Tell students: *AI summaries of long documents can silently skip middle material.*

## Related ideas

- **Retrieval** (finding the right passages first) reduces what the model must hold in view.
- **Prompt structure** (Session 3) helps the model locate parts.
