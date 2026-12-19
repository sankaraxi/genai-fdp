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

> [!NOTE] This is a research result about specific models tested at that time. Newer models may behave differently. Treat it as a design habit to test, not a law. The paper is listed in the resources; read the abstract.

### How the experiment worked

| | Multi-document question answering | Key-value retrieval |
|---|---|---|
| Input | A question plus several documents, only one of which holds the answer | A long list of key-value pairs |
| Task | Answer the question | Return the value for one given key |
| What was changed | The position of the answer document in the list; the number of documents | The position of the target key in the list |
| Why it is useful | Close to real "ask about my documents" use | A very simple test: no reasoning needed, only finding |

Because the second task is so simple, a drop in the middle suggests the problem is in *using* long input, not in understanding the question.

### The U-shaped curve

```text
Accuracy
  high |  *                                   *
       |    *                              *
       |       *                        *
   low |           *   *   *   *   *
       +----------------------------------------
        start          middle              end
              Where the key information sits
```

Reading the curve: the start is strong (a **primacy** effect), the end is fairly strong (a **recency** effect), and the middle is weakest. The sketch shows the *shape* only; it is not real data.

### Other findings from the paper

- **Longer is not automatically better.** Models with larger context windows did not use the extra length much better than their shorter-window versions on these tests.
- **More documents, diminishing returns.** Adding more retrieved documents helped only up to a point, then answers stopped improving.
- **Models differ.** Some designs were more stable when the input stayed within the length they were trained on. Results vary by model.
- **Putting the question both before and after the material** helped the key-value task for some models.

> [!NOTE] These findings come from the models tested at that time. Check the paper for details and treat our summary as a starting point.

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

## Designing around it: before and after

**Before (risky):**

```text
[40 pages of lecture notes]
[the grading rubric]
[the student answer]
Please grade the answer.
```

The rubric and the student answer sit in the middle of a very long input, and the task comes only once, at the end.

**After (safer):**

```text
<task>Grade the student answer against the rubric. Quote the rubric line you used for each mark.</task>
<rubric>[rubric]</rubric>
<student_answer>[answer]</student_answer>
<reference_notes>[only the 2 relevant pages of notes]</reference_notes>
<reminder>Grade strictly against the rubric. Quote the rubric line for each mark.</reminder>
```

Changes made: the task is stated first and repeated last, the critical material is clearly labelled, and 40 pages were cut to the 2 that matter.

### Quick decision guide

| Situation | What to do |
|---|---|
| One long document, one question | Put the question first and last; ask for a quote |
| Many documents | Retrieve the best few; place the best first or last; label each |
| Very long single source | Split by section, summarise each, then combine the summaries |
| High stakes (marking, citations) | Spot-check the middle yourself and ask for line-level evidence |
| Repeated chat tasks | Re-state key rules every few turns |

## A quick position test (do it in your chat tool)

1. Take a document with 10 short paragraphs. Hide one specific, checkable fact (for example, a made-up room number "Lab 4B") in paragraph 1.
2. Ask: *"What lab room is mentioned? Quote the sentence."*
3. Repeat with the fact in paragraph 5 or 6, then paragraph 10.
4. Note which positions work. Run each position two or three times, as answers vary.

Do not over-read a small test. It shows the idea; it does not prove how a model behaves in general.

## Reading the results of your test

| What you see | A sensible reading |
|---|---|
| Found at all three positions | Fine for this model and this length. Try a longer document before trusting it. |
| Missed in the middle only | The effect is showing up. Use the placement rules above. |
| Missed everywhere | The model may not handle the format. Try a shorter text or a cleaner layout. |
| Different on each run | Answers vary. Repeat a few times and look at the pattern. |

> [!TIP] If you try this with different tools, keep the same document and the same question. Change only the position of the fact.

## What it means for teaching with AI

- When you ask a model to grade a long answer or summarise a long article, spot-check the middle section yourself.
- For long reading lists, process one chapter at a time.
- Tell students: *AI summaries of long documents can silently skip middle material.*

## Common misunderstandings

- **"The model cannot read the middle."** It can. It is *less reliable* at using it, and this depends on the model and the task.
- **"I will paste everything so nothing is missed."** More text raises the chance that important parts get buried.
- **"A bigger window fixes this."** A larger window lets you fit more text. It does not guarantee the model will use all of it equally well.
- **"This is only a research curiosity."** It affects everyday work such as summarising long reports, checking long answers and asking about long reading lists.

## Quick check (2 minutes)

1. A colleague pastes a 60-page report and asks for the three decisions it records. Where would you worry the model might miss something?
2. Name two ways to reduce the risk.
3. Why is asking for a quotation a useful safeguard?

*Answers: 1) Material in the middle of the report. 2) Place or repeat the request at the end, send only relevant sections, split into parts, or retrieve first. 3) A quote can be checked against the source, so a missed or invented point is easy to spot.*

## Related ideas

- **Retrieval** (finding the right passages first) reduces what the model must hold in view.
- **Prompt structure** (Session 3) helps the model locate parts.
