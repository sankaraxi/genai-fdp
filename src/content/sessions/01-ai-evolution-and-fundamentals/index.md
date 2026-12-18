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

## Good at, bad at

- **Good at:** drafting, summarising, rewriting, translating, explaining at different levels, brainstorming, writing small programs.
- **Bad at:** exact arithmetic without tools, knowing today's news, citing real sources reliably, knowing your private data unless you give it.

## Words to know

- **Model:** the trained program.
- **Prompt:** what you type to the model.
- **Token:** a small chunk of text the model reads and writes.
- **Training vs inference:** training builds the model (done once, expensive); inference is using it (what we do all day).
- **Frontier model:** a leading, usually cloud-hosted model. **Local model:** one you run on your own machine (Session 5).

## Discussion (5 minutes)

Pick one task from Unit 3. Is it a *rules* task, a *learning* task or a *generative* task? Which parts would you not trust AI with?
