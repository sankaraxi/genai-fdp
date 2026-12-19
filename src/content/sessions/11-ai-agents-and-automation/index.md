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

### The agent loop

```text
Goal  ->  Plan  ->  Choose a tool  ->  Act  ->  Look at the result  ->  Done? --no--> back to Plan
                                                                          |
                                                                         yes -> Report to the human
```

An agent is a **model + a loop + tools + (often) memory**. The model decides; the tools act; the loop repeats; memory keeps what was learned.

### Workflow or agent? A quick guide

| Question | If yes, lean towards |
|---|---|
| Are the steps the same every time? | A fixed **workflow** (for example a Zap) |
| Is the input messy and the path unclear? | An **agent** |
| Would a wrong action be costly or hard to undo? | A workflow with human approval, or no automation |
| Do you need the same result every run? | A workflow |
| Is it a one-off exploration? | An agent in a sandbox |

### A fixed automation, an assistant and an agent side by side

| | Fixed automation (Zapier Zap) | Chat assistant | Agent (OpenClaw, Hermes, OpenHands) |
|---|---|---|---|
| Who decides the steps | You, in advance | You, one message at a time | The model, as it goes |
| Predictable? | Very | Yes | Less so |
| Can act on other apps or files | Yes, in set ways | No | Yes, flexibly |
| Typical risk | A bad rule runs many times | A wrong answer | A wrong action taken on its own |
| Best for | Routine repeated jobs | Drafting and questions | Open-ended tasks with checks |

## The tools in the syllabus

Check each tool's own pages; they change fast.

- **OpenClaw.** An open-source AI assistant that runs on your own computer and connects to chat apps you already use. The project's README says models and agent harnesses are swappable plugins. Because it can act on your behalf, set it up carefully.
- **Hermes.** Here, "Hermes Agent" from Nous Research: an open-source agent you run from the command line with a model provider of your choice. (The name "Hermes" is also used for model families; the agent is the program that uses a model.)
- **OpenHands.** An open-source platform for AI-driven software development, with a documented quickstart. Use a sandbox such as Docker as its docs describe.
- **Zapier.** A no-code and low-code automation service connecting thousands of apps; Zapier also offers AI agents and AI steps. Free plans have limits that change. See the [Zapier guide](zapier/) for setup steps, key terms and a worked example that turns a request into a quiz.

> [!WARNING] Agents that can read files, run commands or send messages can also make costly mistakes. Run them in a throwaway folder or sandbox, give them the least access that works, and never connect them to accounts holding student records. Read an install script before running it.

## Tool guides

Each guide has what the tool is, setup steps, key terms, ideas for faculty and a safety checklist.

| Tool | Guide | What it is | Best for |
|---|---|---|---|
| Zapier | [Zapier guide](zapier/) | No-code automation connecting thousands of apps | Routine, rule-based workflows between apps |
| OpenClaw | [OpenClaw guide](openclaw/) | Personal assistant on your computer, reached through chat apps | Seeing how a personal agent works, on a test setup |
| Hermes Agent | [Hermes guide](hermes/) | Command-line agent with model choice, memory and skills | Learning agent behaviour from the terminal |
| OpenHands | [OpenHands guide](openhands/) | Coding agent that works inside a Docker sandbox | Small tools, scripts and tests |

### Which tool for which person?

| You are... | Start with |
|---|---|
| New to automation, no coding | Zapier |
| Curious about personal agents, comfortable installing software | OpenClaw or Hermes on a spare machine |
| Teaching programming or building small tools | OpenHands |
| Short of time today | Zapier only, then read the others later |

### What can go wrong, by tool

| Tool | Main risk | Simple guard |
|---|---|---|
| Zapier | A wrong rule fires on every new item; one step quietly fails | Test with dummy data; add a filter; check Zap history |
| OpenClaw | Acts on your behalf in real accounts; strangers might message it | Spare setup, allow list, least access |
| Hermes | Runs commands and keeps memory of what it saw | Test folder, approve commands, review memory |
| OpenHands | Changes files and runs code; costs from long tasks | Practice workspace, sandbox on, cost limit |

## Four rules for safe agents

1. **Least power.** Give only the tools and permissions the task needs.
2. **Human in the loop.** Approve actions that send, delete or spend.
3. **Log and review.** Keep a record of what the agent did.
4. **Start narrow.** Automate one boring task first.

## Real examples for a department

| Area | Task | Automation or agent? |
|---|---|---|
| Admissions | Enquiry form arrives, then a reply draft and a sheet row | Workflow |
| Examinations | Staff request form leads to AI-written questions (see the Zapier guide) | Workflow with AI step |
| Classroom | Assignment submitted, then filed in the right Drive folder | Workflow |
| Events | Registration, then a calendar invite and a reminder | Workflow |
| Research | "Find and compare these five papers' methods" | Agent with human review |
| Lab | "Write and test a script that grades these dummy submissions" | Coding agent in a sandbox |

## Designing a workflow before you build it

Write the plan in six lines, and only then open a tool:

| Line | Example |
|---|---|
| **Goal** | A tidy summary and draft reply for each enquiry |
| **Trigger** | A new response to the enquiry form |
| **Steps** | Check the input, summarise with AI, check the output, save a draft |
| **Human approval** | I read and send every reply myself |
| **Failure plan** | If the AI step returns nothing, stop and tell me |
| **Stop rule** | Turn it off after the test; never send automatically |

> [!TIP] Put a **check** before and after the AI step. Check 1: is the input usable? Check 2: is the answer complete? Together they stop most silent failures.

## Hands-on activity (about 30 minutes): a low-code workflow

Goal: **turn a feedback or enquiry email into a tidy summary and a draft reply**, with you approving the reply. This uses a free Zapier account; screens and names may differ from these steps.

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

## Terms to know

| Term | Meaning |
|---|---|
| **Agent** | A program that uses a model to pursue a goal by repeating decide, act and check |
| **Tool** | An action an agent can take, such as search, read a file or send an email |
| **Workflow** | A fixed series of steps set in advance |
| **Trigger and action** | The event that starts a workflow, and a task it performs |
| **Sandbox** | A sealed workspace where code runs without touching your main computer |
| **Human in the loop** | A person approves important actions |
| **Allow list** | The list of who may command an assistant |
| **API key** | A private code that gives a program access to a model account |
| **Memory** | Saved facts an assistant carries between chats |
| **Skill** | A saved method an agent can reuse |

## Before you leave: checklist

- Did I test with dummy data, never real student records?
- Is there a human approval step before anything is sent, deleted or paid for?
- Did I use the least access that works?
- Are my API keys out of chats, screenshots and shared folders?
- Is the workflow switched off, or the agent stopped, when I finish?

## Quick check (2 minutes)

1. What is the difference between a fixed automation and an agent?
2. Name two safety rules that apply to every agent tool.
3. For which kind of task would you choose a workflow instead of an agent?

*Answers: 1) A fixed automation follows steps you set; an agent decides its own steps in a loop. 2) For example: least access, human approval for risky actions, test with dummy data. 3) A routine task with the same steps every time.*

## Take-away

Start with a simple workflow. Add an agent only when the steps genuinely cannot be fixed in advance.
