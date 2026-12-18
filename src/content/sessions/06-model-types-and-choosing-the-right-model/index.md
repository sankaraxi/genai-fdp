---
title: "Model Types and Choosing the Right Model"
order: 6
summary: "Know the main kinds of AI models, compare local and frontier models, and choose one by task."
objectives:
  - "By the end you can explain what a multimodal model is and give one classroom use."
  - "By the end you can compare a self-hosted or local model with a frontier model on privacy, cost, quality and effort."
  - "By the end you can choose a model for a given task using a simple checklist."
topics:
  - "Multimodal AI"
  - "Self-hosted and local models vs frontier models"
  - "Selecting a model by task"
hands_on: false
speaker: resource-person-2
prerequisites: ["5"]
---

## Guides

| # | Guide | What it covers |
|---|-------|----------------|
| 1 | [Choosing a Model](choosing-models/) | Where to get free, paid and pretrained models, and how to choose the right one for your task and hardware |
| 2 | [Hybrid AI Models](hybrid/) | Using a local and a cloud model together, and when that is worth it |
| 3 | [OpenRouter](openrouter/) | One account and API key for hundreds of cloud models |

## Kinds of models

- **Text models (LLMs):** read and write text and code.
- **Multimodal models:** accept or produce more than text, such as images, audio or documents. Example: photograph a whiteboard and ask for typed notes. **Modality** just means type of data.
- **Image generation models:** make pictures from text descriptions (Session 9).
- **Speech models:** turn speech into text, or text into speech.
- **Embedding models:** turn text into numbers so similar meanings sit close together. They power search (Session 10).
- **Reasoning-focused models:** spend extra effort "thinking" before answering. Names and features change fast, so check the provider's page. [VERIFY]

## Open, local and frontier

| | Local / self-hosted (open-weight) | Frontier (cloud) |
|---|---|---|
| Where it runs | Your laptop or your institution's server | Provider's data centres |
| Privacy | Data can stay in-house | Data goes to the provider; read their terms |
| Cost | No per-message fee; you pay hardware and effort | Subscription or pay-per-use |
| Capability | Smaller models are weaker on hard tasks | Usually strongest on hard tasks |
| Setup | You install and maintain | Open a website |
| Works offline | Yes | No |

"Open-weight" means the trained model file is published so anyone can run it; licences differ, so read the licence before using a model in a course. [VERIFY licences of any model you adopt]

## Choose by task

Ask five questions:

1. **How sensitive is the data?** Student records or unpublished research point to local or institution-approved tools.
2. **How hard is the task?** Drafting a practice worksheet is easy; analysing a complex proof is hard.
3. **What input type?** Images or PDFs need a multimodal model.
4. **How long is the input?** Very long documents need a big context window (and care; see Session 4).
5. **What is the budget and the connectivity?**

| Task | Reasonable starting point |
|---|---|
| Rewrite a paragraph, brainstorm | Small local model is often enough |
| Summarise private feedback comments | Local model |
| Explain a diagram or a photo | Multimodal frontier model |
| Draft a 30-question bank | Frontier model, then your review |
| Help with a hard coding task | Frontier model or coding tool (Session 7) |

## A habit that saves time

Start small. Try the cheap or local model first. If the answer is not good enough, move up. Keep a simple log: *task, model, result, time*. After a week you will know your own rules.

## Benchmarks and leaderboards

Public leaderboards rank models on tests, but a high score on a test is not the same as being best for your course. Treat rankings as a starting list and try two models on your own task. [VERIFY any leaderboard before quoting it]

## Responsible use

- Do not paste student data into a tool your institution has not approved.
- Check the licence and the data-use policy of any model.
- Say in your course policy when AI use is allowed.

## Discussion (5 minutes)

Pick three tasks from your next month. For each, name the model type you would try first and why.
