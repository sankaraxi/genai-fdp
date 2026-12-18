---
title: "AI Agents and Automation"
order: 11
summary: "Understand what an AI agent is, survey tools such as OpenClaw, Hermes, OpenHands and Zapier, and build a low-code agentic workflow."
objectives:
  - "By the end you can explain what an AI agent is and how it differs from a chat assistant and from a fixed automation."
  - "By the end you can describe what OpenClaw, Hermes, OpenHands and Zapier are for, and the main risk of each kind of tool."
  - "By the end you can build and test a small low-code workflow for a routine academic task."
topics:
  - "Introduction to AI agents"
  - "OpenClaw, Hermes, OpenHands and Zapier"
  - "Low-code agentic workflows"
hands_on: true
speaker: resource-person-2
prerequisites: ["2", "3", "7"]
---

## What is an agent?

A **chat assistant** answers and stops. A **fixed automation** follows steps you set: *when X happens, do Y*. An **AI agent** is given a **goal**, then loops: it **decides** the next step, **uses a tool** (search, read a file, send an email), **looks at the result**, and continues until done or stuck.

Analogy: a chat assistant is a helpful librarian answering at the desk; an automation is a photocopier with a timer; an agent is a research assistant you send to the library with a list.

Anthropic's article "Building effective agents" (see resources) separates **workflows** (steps set by code) from **agents** (the model chooses the steps) and advises using the simplest option that works. For most routine tasks, a plain workflow is enough.

## The tools in the syllabus

Check each tool's own pages; they change fast. [VERIFY all descriptions below on the official pages before the day]

- **OpenClaw.** An open-source AI assistant that runs on your own computer and connects to chat apps you already use. The project's README says models and agent harnesses are swappable plugins. Because it can act on your behalf, set it up carefully. [VERIFY]
- **Hermes.** The syllabus name matches "Hermes Agent" from Nous Research, an open-source agent project on GitHub, but "Hermes" is also used for model families. Confirm which one the trainers mean. [VERIFY]
- **OpenHands.** An open-source platform for AI-driven software development, with a documented quickstart. Use a sandbox such as Docker as its docs describe. [VERIFY]
- **Zapier.** A no-code and low-code automation service connecting thousands of apps; Zapier also offers AI agents and AI steps. Free plans have limits that change. [VERIFY] See the [Zapier guide](zapier/) for setup steps, key terms and a worked example that turns a request into a quiz.

> [!WARNING] Agents that can read files, run commands or send messages can also make costly mistakes. Run them in a throwaway folder or sandbox, give them the least access that works, and never connect them to accounts holding student records. Read an install script before running it.

## Four rules for safe agents

1. **Least power.** Give only the tools and permissions the task needs.
2. **Human in the loop.** Approve actions that send, delete or spend.
3. **Log and review.** Keep a record of what the agent did.
4. **Start narrow.** Automate one boring task first.

## Hands-on activity (about 30 minutes): a low-code workflow

Goal: **turn a feedback or enquiry email into a tidy summary and a draft reply**, with you approving the reply. This uses a free Zapier account; screens and names may differ from these steps. [VERIFY on the day]

1. Sign in to Zapier and create a new automated workflow (a "Zap").
2. **Trigger:** choose a Gmail or Google Forms event, or a "Catch Webhook" if you prefer to test with a manual input. For safety, use a **test mailbox or a test form**, not your real inbox.
3. **Step 2 (AI):** add an AI step and give it this instruction:

   ```text
   You help a faculty member. From the message below, return:
   1. Category: question / complaint / request / other
   2. Two-sentence summary
   3. A polite draft reply under 100 words
   Do not make promises about marks, dates or fees. If information is missing, write "needs staff input".
   Message: [map the message text field here]
   ```

4. **Step 3 (action):** save the result to a Google Sheet row, or create a **draft** (not a sent email).
5. **Test** with three sample messages: a normal question, an angry message, and one with missing details.
6. **Review:** Did it ever promise something? Add a rule to the instruction and retest.
7. Turn the workflow **off** when you finish.

### Trainer demo (not for you to run on your laptop)

The trainers may show one agent tool in a controlled sandbox: what it asks permission for, how to read its log, and what happens when it makes a wrong move.

### Extension: design your own

On paper, write: **Goal, Trigger, Tools, Human approval point, Risk, Stop rule** for one task in your department.

## Take-away

Start with a simple workflow. Add an agent only when the steps genuinely cannot be fixed in advance.
