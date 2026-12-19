---
title: "Hermes Agent"
session_label: "AI agents and automation"
---
**Hermes Agent is an open-source AI agent from Nous Research that you run yourself, from a command line, using a model provider of your choice.**

- Works from the terminal, with a guided setup
- Lets you choose and change the model and provider
- Can use tools, and can keep memory and skills that grow over time
- Free and open source; you pay only for the model provider you choose

> [!NOTE] The word "Hermes" is also used for Nous Research's **model** families. This guide is about **Hermes Agent**, the agent software. Models and agents are different things: the model thinks; the agent is the program that loops, uses tools and keeps notes.

## What an agent program adds to a model

| Part | What it does |
|---|---|
| **Model** | Reads text and decides what to do next |
| **Agent loop** | Repeats: decide, use a tool, read the result, decide again |
| **Tools** | Actions the agent can take, such as search or file access |
| **Memory and skills** | Saved facts and saved methods, so it improves with use |

## Set up

### Useful links

| What | Link |
|---|---|
| Official site | [hermes-agent.nousresearch.com](https://hermes-agent.nousresearch.com/) |
| Documentation | [hermes-agent.nousresearch.com/docs](https://hermes-agent.nousresearch.com/docs) |
| Quickstart | [Quickstart page](https://hermes-agent.nousresearch.com/docs/getting-started/quickstart) |
| Installation | [Installation page](https://hermes-agent.nousresearch.com/docs/getting-started/installation) |

> [!WARNING] Use a throwaway folder or machine for practice. Windows support has differed between pages of the documentation; if the native installer does not work, the docs describe using **WSL2** (Linux inside Windows).

### Step 1: Check what you need
1. A computer with a terminal, and **Git** installed (the documented prerequisite).
2. An account or API key for a model provider. Some local-model tools can also be used as a provider; see the Ollama integration in its docs and Session 5.

### Step 2: Install
1. Open the installation page and choose the command for your system.
2. The documented routes are a one-line install script, or installing it as a Python package. **Read an install script before running it.**
3. Close and reopen the terminal, so the new command is found.

### Step 3: Set up the model
1. Run the setup command (`hermes setup`) and follow the questions: choose a provider and model and add your key.
2. To change model later, run `hermes model`.

### Step 4: Check it works
1. Run `hermes doctor`. It checks your installation and points out problems.
2. Start a chat and ask a harmless question.
3. Try a small task in a **test folder**, such as *"List the files here and suggest better names"*.

### Step 5: Keep it up to date
1. Run `hermes update` now and then.
2. Review what memory and skills it has saved, and delete anything you do not want kept.

## Key Hermes terms

| Term | Meaning |
|---|---|
| **Agent** | A program that uses a model to pursue a goal in repeated steps |
| **Provider** | The service that supplies the model |
| **Tool** | An action the agent may take |
| **Skill** | A saved method the agent can reuse |
| **Memory** | Facts the agent keeps between sessions |
| **Doctor** | The built-in check for installation problems |

## Ideas for faculty

| Task | How an agent helps |
|---|---|
| Tidy a folder of lecture files | Suggests names and a folder structure |
| Prepare a weekly summary from your notes folder | Reads notes and drafts a summary |
| Compare two documents | Lists differences and open questions |
| Build a small script for marks formatting | Drafts it; you test with dummy data |

## Safety checklist

| Check | Why |
|---|---|
| Work in a test folder | The agent can read and change files it can reach |
| Approve commands before they run | A wrong command can delete or overwrite work |
| Keep keys out of the folder it can see | Agents read what is in front of them |
| Review saved memory and skills | Wrong or private details can be remembered |
| No student data | Privacy and policy |
