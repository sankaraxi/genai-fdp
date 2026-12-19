---
title: "AI Evolution and Fundamentals"
order: 1
summary: "Where AI came from, what it is, and how traditional programming, machine learning and generative AI differ."
objectives:
  - "By the end you can describe in plain words how AI moved from hand-written rules to learning from data to generating new content."
  - "By the end you can tell traditional programming, machine learning and generative AI apart using one everyday example."
  - "By the end you can say what a large language model does, and name two things it is bad at."
topics:
  - "Evolution of AI"
  - "What is AI?"
  - "Traditional programming vs machine learning vs generative AI"
hands_on: false
speaker: resource-person-1
prerequisites: []
---

## The running example

Through the day we use one example: **you are preparing Unit 3 of a course you teach**. You need a reading list, a lecture, a few diagrams and a question bank. Keep that unit in mind.

## A short history

Think of AI as a long attempt to make computers do tasks that need human judgement.

- **Rules era (1950s to 1980s).** People wrote rules by hand: *if the marks are below 40, print "Fail"*. Fine for clear rules, hopeless for fuzzy tasks like recognising a face.
- **Learning era (1990s to 2010s).** Instead of writing rules, we show the computer many examples and let it find the pattern. This is **machine learning**. Analogy: you do not give a new teaching assistant a rulebook for spotting plagiarism; you show them 500 marked scripts.
- **Deep learning era (2010s).** Very large neural networks, trained on large data with fast chips, began to beat older methods at images and speech.
- **Generative era (2017 onwards).** A design called the **Transformer** (the paper "Attention Is All You Need", 2017) made it practical to train **large language models (LLMs)** on huge amounts of text. These models do not just label things; they produce new text, code and images.

### Milestones worth knowing

| Year | What happened | Why it matters |
|---|---|---|
| 1950 | Alan Turing asks "Can machines think?" and proposes an imitation test | Frames the question people still argue about |
| 1956 | The Dartmouth workshop; the term "artificial intelligence" is introduced | The field gets its name |
| 1997 | IBM's Deep Blue beats chess champion Garry Kasparov | Machines win at a narrow, rule-bound game |
| 2012 | AlexNet wins the ImageNet image contest by a wide margin | Deep learning takes off |
| 2016 | DeepMind's AlphaGo beats Go champion Lee Sedol | Learning beats hand-written strategy in a huge search space |
| 2017 | The Transformer architecture is published | The basis of today's language models |
| 2022 | ChatGPT is released to the public (30 November) | Generative AI reaches ordinary users and classrooms |

> [!NOTE] AI has had "winters": periods when hopes outran results and funding dried up. Today's progress rests on three things arriving together: **much more data, much faster chips and better designs**.

### How the terms nest

**Artificial intelligence** is the broad goal. **Machine learning** is one way to reach it (learn from data). **Deep learning** is machine learning with large neural networks. **Generative AI** is deep learning that produces new content. Each term sits inside the one before it.

## Three ways to get a computer to do work

| | Traditional programming | Machine learning | Generative AI |
|---|---|---|---|
| You provide | Rules + input | Examples (input and answer) | A prompt (instructions + context) |
| You get | Output | A trained model that predicts | New text, code, images |
| Teaching analogy | A fixed marking scheme | A TA trained on past scripts | A TA who can also draft the next paper |
| Weakness | Cannot handle fuzzy tasks | Needs lots of labelled data | Can sound right and be wrong |

## What is a language model, really?

An LLM is trained to predict the **next piece of text** (a "token", roughly a word or part of a word). Do this billions of times and it picks up grammar, facts and styles. Analogy: your phone's autocomplete, scaled up enormously.

> [!NOTE] An LLM does not "look up" facts like a database. It produces likely-sounding text. So it can be fluent and wrong. This is called a **hallucination**. We always check important output.

### How a model like ChatGPT or Claude is built

1. **Pre-training.** The model reads a very large collection of text and learns to predict the next token. This gives it general language ability and a lot of background knowledge. It is the most expensive step.
2. **Instruction tuning.** It is trained further on examples of questions and good answers, so it follows requests instead of just continuing the text.
3. **Feedback tuning.** People (and sometimes other AI models) rate answers, and the model is adjusted toward the answers that are rated helpful and safe.

The result is a model that has **frozen knowledge** from training. It does not learn from your chat unless the provider says so, and it does not know events after its **knowledge cutoff** unless it is given a search tool.

### One next-token step, slowed down

Prompt: *"The capital of India is"*

| Likely next token | Rough chance |
|---|---|
| New | high |
| the | low |
| Delhi | low |

The model picks one, appends it, and repeats. "New" then makes " Delhi" very likely. It builds the answer one token at a time and does not check it against a source. This is why a confident but wrong answer is possible, and why the same prompt can give slightly different answers each time.

## Good at, bad at

- **Good at:** drafting, summarising, rewriting, translating, explaining at different levels, brainstorming, writing small programs.
- **Bad at:** exact arithmetic without tools, knowing today's news, citing real sources reliably, knowing your private data unless you give it.

## Common myths

| Myth | Reality |
|---|---|
| "AI understands the way I do." | It models patterns in text. It can reason well on many tasks, yet it has no experience of the world and can fail on simple things. |
| "If it sounds confident, it is right." | Fluency and accuracy are separate. Check facts, numbers and citations. |
| "AI is a search engine." | A plain model answers from training. Search is a tool that can be added to it. |
| "A bigger model is always better." | Bigger is often more capable, but slower and costlier. A small model can be enough for a simple task (Sessions 5 and 6). |
| "AI will replace the teacher." | It speeds up drafting and routine work. Judgement, context and care for students stay with you. |

## Limits and risks to keep in mind

- **Hallucination:** invented facts, quotes or references.
- **Bias:** the model reflects patterns, including unfair ones, in its training data.
- **Privacy:** anything you paste into a cloud tool may leave your institution. Do not paste student records.
- **Out-of-date knowledge:** the knowledge cutoff, as above.
- **Inconsistency:** the same question can get different answers.

> [!WARNING] You remain responsible for anything you publish or give to students, whoever or whatever drafted it.

## Words to know

- **Model:** the trained program.
- **Prompt:** what you type to the model.
- **Token:** a small chunk of text the model reads and writes.
- **Training vs inference:** training builds the model (done once, expensive); inference is using it (what we do all day).
- **Frontier model:** a leading, usually cloud-hosted model. **Local model:** one you run on your own machine (Session 5).

## Quick check (2 minutes)

1. Which of these is *machine learning* rather than traditional programming: a fee calculator, a spam filter trained on past emails, or a timetable printed from a table?
2. Why can an LLM write a fluent paragraph with a fake citation?
3. What does "knowledge cutoff" mean for a question about last week's news?

*Answers: 1) the spam filter. 2) It predicts likely text; it does not look up the source. 3) The model may not know it, unless a search tool supplies it.*

## Discussion (5 minutes)

Pick one task from Unit 3. Is it a *rules* task, a *learning* task or a *generative* task? Which parts would you not trust AI with?
