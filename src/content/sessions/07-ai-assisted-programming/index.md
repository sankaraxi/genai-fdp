---
title: "AI-Assisted Programming"
order: 7
summary: "Use AI-powered IDEs and coding agents such as Claude Code and OpenCode to write, explain and fix code, while staying in charge."
objectives:
  - "By the end you can explain how a chat assistant, an AI-powered editor and a coding agent differ."
  - "By the end you can ask an AI tool to explain, write, test and fix a small program, and review its changes."
  - "By the end you can list three habits that keep AI-written code safe and honest in a classroom."
topics:
  - "AI-powered IDEs"
  - "AI-assisted development with Claude and OpenCode"
hands_on: true
speaker: resource-person-2
prerequisites: ["2", "3"]
---

## AI assisted programming tools

An overview of the tools available for AI assisted programming. Each tool name opens its detailed guide (setup, home, login and workspace screenshots, description, demo, try it, plans and limits).

> Tools, names and plans change fast. This set was checked in Dec 2026. Confirm on each official site before paying.

### Available Tools

#### Detailed guides (see below)

| Tool | Type | Best for | Free option | Guide |
|---|---|---|---|---|
| [**VS Code**](vscode/) | Editor (with GitHub Copilot) | Adding AI to a familiar editor | Editor free, Copilot Free plan | [Open guide](vscode/) |
| [**Antigravity**](antigravity/) | Agent-first IDE, CLI and web app (Google) | Delegating tasks to agents | Yes, weekly limits | [Open guide](antigravity/) |
| [**Cursor**](cursor/) (now Grok Build) | AI code editor and agent | All-in-one AI editor with model choice | Hobby plan | [Open guide](cursor/) |
| [**Claude Code**](claude-code/) | Terminal, IDE, desktop and web agent (Anthropic) | Larger tasks driven from the terminal | No free plan listed | [Open guide](claude-code/) |
| [**Google AI Studio**](google-ai-studio/) | Browser workspace for Gemini | Prototypes, prompts, API keys | Yes | [Open guide](google-ai-studio/) |
| [**OpenCode**](opencode/) | Open-source terminal, desktop and mobile agent | Model freedom, no lock-in | Free software and free models | [Open guide](opencode/) |
| [**Codex**](codex/) | Agent in app, web, CLI and IDE (OpenAI) | People who already use ChatGPT | Included in Free plan | [Open guide](codex/) |

#### How they differ

| Kind | Tools | What it means |
|---|---|---|
| **Editors you work inside** | VS Code, Cursor, Antigravity | You see your files and the AI next to each other |
| **Terminal-first agents** | Claude Code, OpenCode, Codex CLI | You describe a task in a terminal and review the diff |
| **Browser workspace** | Google AI Studio | Prototype and get API keys without installing anything |

Many tools overlap. For example, Claude Code and Codex also run inside VS Code, and Antigravity has a CLI and a web app.

### Plans at a glance

Every tool has a free way in, with limits. Details and current limits are in each guide.

| Tool | Free option | First paid step (approx., USD per month) |
|---|---|---|
| [VS Code](vscode/) | Editor free, Copilot Free (2,000 completions plus a small credit allowance) | Copilot Pro, about $10 |
| [Antigravity](antigravity/) | Individual plan with weekly rate limits | Google AI Pro, about $20 |
| [Cursor](cursor/) | Hobby, limited agent and Tab | Pro, about $20 |
| [Claude Code](claude-code/) | None listed; pay-as-you-go API possible | Pro, about $20 |
| [Google AI Studio](google-ai-studio/) | Free tier with lower rate limits | Pay per token on a paid tier |
| [OpenCode](opencode/) | Free software and included free models | Zen pay-as-you-go, add balance |
| [Codex](codex/) | Included in ChatGPT Free | Go $8, Plus $20 |

Prices were checked in Dec 2026 and change often.

### Common demo: Student Marks Management System

All seven guides use the **same demo** so the tools can be compared fairly. Open any tool guide and go to **Section 3 (Demo)** for the full step-by-step process, with the prompts, test cases, expected results and a scoring table.

**The task:** build a simple Student Marks Management System in Python that stores name, register number and marks for three subjects; calculates total, average and grade; searches by register number; displays all records; and exports to CSV.

**The rules:** the tool must plan first and wait for approval, then build **one module at a time with test cases**, and must **not add features** beyond the requirements.

| Step | What happens |
|---|---|
| 0 | Prepare a folder, `git init`, install `pytest` |
| 1 | Start the tool and open the folder |
| 2 | Plan only: file structure, steps and test cases, no code |
| 3 | `models.py` with tests |
| 4 | `repository.py` with tests |
| 5 | `exporter.py` with tests |
| 6 | `main.py` text menu, with a manual test |
| 7 | Final review against the requirements |
| 8 | Score the tool |

Antigravity runs the demo in the **standalone desktop app**.

### Which one should I try first?

| If you... | Start with |
|---|---|
| Already use VS Code and want a gentle start | [VS Code](vscode/) with Copilot Free |
| Want to hand whole tasks to agents for free | [Antigravity](antigravity/) |
| Want an AI-first editor and don't mind paying $20 | [Cursor](cursor/) |
| Like the terminal and want strong autonomous work | [Claude Code](claude-code/) or [Codex](codex/) |
| Want to prototype an idea or get a Gemini API key | [Google AI Studio](google-ai-studio/) |
| Want open source and the choice of any model | [OpenCode](opencode/) |

### Suggested learning path

1. Learn the basics in **VS Code** with Copilot Free.
2. Prototype an idea in **Google AI Studio**.
3. Try an agent on a small project: **Antigravity**, **Codex** or **OpenCode** on a free plan.
4. Compare with **Claude Code** or **Cursor** when you want to go deeper.
5. Keep using git and tests no matter which tool you pick.

### Other tools worth knowing

- **Gemini CLI:** Google's terminal tool. Per a 2026 report it stopped serving free and individual Google AI accounts on June 18, 2026, and the Antigravity CLI replaced it.
- **GitHub Copilot in other editors:** works in JetBrains IDEs and others, not only VS Code.
- **Other AI editors and agents** (for example Windsurf, Cline, Aider, Zed AI): not covered here. Search their sites for current plans.

### Good practice

- Use **git** and work on a branch. Review every diff before you commit.
- Run tests yourself. Do not trust "it works" without a check.
- Never paste passwords, API keys or private customer data into prompts.
- Free tiers may use your prompts to improve products. Read the data policy before using private code.
- Watch usage. Agents can use a lot of quota on large or vague tasks.
- Check your school or employer's rules on AI tools.

### Coding session log template

| # | Date | Tool | Task | Prompt that worked | Result | Time saved or lost | Notes |
|---|---|---|---|---|---|---|---|
| 1 | | | | | | | |
| 2 | | | | | | | |
