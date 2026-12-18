---
title: "Hybrid AI Models"
session_label: "Model types and choosing a model"
---
> **Hybrid = using a local model AND a cloud model together, and choosing the right one for each question.**

First, a quick reminder of the two building blocks:

| | **Local model** | **Cloud model** |
|---|---|---|
| Where it runs | On *your* laptop or server | On the provider's servers (Claude, ChatGPT, Gemini…) |
| Strength | Private, works offline, no per-use fee | Most powerful, no hardware needed |
| Weakness | Weaker, limited by your hardware | Costs money, needs internet, data leaves your device |

A **hybrid** setup does not pick just one. It uses both.

---

## 1. The easiest way to picture it

![Analogy](../images/hybrid-analogy.png)

- The **local model** is like a nurse in your room: fast, private, and good at simple things.
- The **cloud model** is like a specialist across town: the most skilled, but it takes a trip and costs a fee.
- The **router** is like the receptionist: it decides who should handle you.

You only see one clinic, and the receptionist sends you to the right person.

---

## 2. How it works, step by step

![Steps](../images/hybrid-steps.png)

1. You ask a question.
2. A **router** looks at it. Is it private? Is it easy? Is it hard?
3. It sends the question to the **local** model (easy or private) or the **cloud** model (hard).
4. You get the answer. You usually don't notice which model replied.

The router can be simple rules (for example "contains an email address, so keep it local"), or it can be a small AI model that makes the call.

---

## 3. Three common examples

![Scenarios](../images/hybrid-scenarios.png)

**A. Privacy routing.** Anything containing personal or confidential data stays on your machine. Everything else may use the cloud.

**B. Cascade (try cheap first).** The local model tries first. If it is confident, you are done. If not, the question is passed to the cloud model. Most easy questions never cost cloud money.

**C. Offline fallback.** With internet, you use the cloud. Without it, such as on a plane, the local model keeps working.

---

## 4. Why people use hybrid

![Balance](../images/hybrid-balance.png)

The chart is only an illustration of the idea, not measured data.

- **All local:** very cheap and private, but quality is limited.
- **All cloud:** best quality, but it costs more and sends data out.
- **Hybrid:** a middle path that keeps most of the quality, most of the privacy and a lower cost.

---

## 5. Where you already see hybrid

- **Phone assistants:** small on-device model for quick tasks, bigger cloud model for complex ones.
- **Coding tools:** fast local autocomplete plus cloud chat for large changes.
- **Companies:** confidential data stays on private or local models, and everything else goes to a public cloud.
- **Voice assistants:** the wake word ("Hey…") is detected locally, and the actual question goes to the cloud.

---

## 6. Downsides to know

| Challenge | What it means |
|---|---|
| More setup | You have to build and maintain a router |
| Routing mistakes | A hard question sent to a weak local model gives a poor answer |
| Two systems | Two sets of prompts, versions and monitoring |
| Inconsistent style | Local and cloud answers may sound different |
| Data safety | You must make sure private data is never sent to the cloud by mistake |

---

## 7. A tiny example in code

```python
def answer(prompt, has_private_data=False, hard=False):
    if has_private_data:
        return call_local(prompt)        # stays on your machine
    if hard:
        return call_cloud(prompt)        # best quality
    reply = call_local(prompt)           # try the cheap one first
    return reply if looks_confident(reply) else call_cloud(prompt)
```

To try it: run a small model with **Ollama** for `call_local`, and use **OpenRouter** or a provider API for `call_cloud`.

---

## 8. Should you use hybrid?

| Your situation | Best choice |
|---|---|
| Just starting, want the simplest path | Cloud |
| Everything must stay on your machine | Local |
| Mix of private and non-private data | **Hybrid** |
| Want to cut cloud costs but keep quality for hard tasks | **Hybrid** |
| Need offline use plus strong cloud quality | **Hybrid** |

---

## One-line summary

**Hybrid = a smart receptionist (the router) that sends each task to a private local model or a powerful cloud model, whichever fits best.**

---
