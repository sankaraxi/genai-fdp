---
title: "OpenClaw"
session_label: "AI agents and automation"
---
**OpenClaw is an open-source personal AI assistant that runs on your own computer and that you talk to through chat apps you already use.**

- Runs a small background program (the **Gateway**) on your machine
- Connects to chat apps, so you message it like a contact
- Uses a model provider of your choice, through your own API key
- Can use **skills** and keep **memory**, so it can do more than answer questions

> Think of OpenClaw as a personal assistant that lives on your computer, listens on your chat apps and can act for you. That is exactly why it must be set up carefully.

## How it is different from a chat assistant

| | Chat assistant (website) | OpenClaw |
|---|---|---|
| Where it runs | Provider's servers | Your own computer |
| How you reach it | Provider's website or app | Chat apps you choose |
| What it can touch | Only what you paste in | Whatever you give it access to (files, tools, accounts) |
| Who sets the rules | The provider | You |
| Main risk | Data leaves your device | An agent with access can make costly mistakes |

## Set up and log in

### Useful links

| What | Link |
|---|---|
| Official site and installer | [openclaw.ai](https://openclaw.ai/) |
| Documentation | [docs.openclaw.ai](https://docs.openclaw.ai/) |
| Quickstart | [docs.openclaw.ai/quickstart](https://docs.openclaw.ai/quickstart) |
| Source code | [github.com/openclaw/openclaw](https://github.com/openclaw/openclaw) |

> [!WARNING] Do this on a **spare or test setup**, not on the laptop that holds student records, and not with your personal or official accounts. Read the project's security notes before you start.

### Step 1: Check what you need
1. A computer where you are allowed to install software. The docs describe macOS, Linux and Windows (Windows with WSL2 or the PowerShell installer).
2. An account and API key with a **model provider**. Keep the key private.
3. A chat app you are happy to connect for testing. The docs advise a **dedicated** account or number for the assistant and an **allow list** of who may message it.

### Step 2: Install
1. Open the official quickstart and follow the install step for your system.
2. The documented route is a one-line install script. **Read the script before running it** (open the address in a browser first), or choose another install option listed on the install page.

### Step 3: Run the onboarding wizard
1. The quickstart runs an onboarding command (`openclaw onboard`). An option can register a background service so the Gateway restarts after a reboot.
2. The wizard asks you to choose a **model provider**, paste its **API key**, and set up the **Gateway**.
3. You can run it again later. Re-running keeps existing channels, skills and memory.

### Step 4: Connect one chat channel
1. Add **one** channel only, for testing.
2. Set the **allow list** so only your test account can talk to it.
3. Send a first message such as *"Hello, what can you do right now?"*

### Step 5: Check that it works
1. Ask a harmless question and confirm a reply arrives in the chat app.
2. Ask it to do something small and safe, for example *"Summarise this paragraph"*.
3. Look at the logs or status screen to see what it did.

## Key OpenClaw terms

| Term | Meaning |
|---|---|
| **Gateway** | The background program on your computer that receives messages and runs the assistant |
| **Channel** | A chat app connected to the assistant |
| **Model provider** | The AI service that does the thinking, used through your API key |
| **Skill** | An add-on that teaches the assistant to do a particular job |
| **Memory** | Notes the assistant keeps so it can remember you across chats |
| **Allow list** | The list of people allowed to talk to your assistant |

## Ideas for faculty (use test data only)

| When you message it | It could do |
|---|---|
| "Remind me of tomorrow's three tasks" | Reply from notes you gave it |
| "Draft a polite reply to this email text" | Write a draft for you to approve |
| "Turn these bullet points into a circular" | Format a document draft |
| "Summarise this article link" | Fetch and summarise, if a skill allows it |

## Safety checklist

| Check | Why |
|---|---|
| Use a spare device or a clean user account | Limits what a mistake can reach |
| Connect only one channel and set an allow list | Strangers must not be able to command it |
| Give the least access that works | An assistant can only misuse what it can reach |
| Keep API keys out of chats and screenshots | Keys give others your account |
| Approve anything that sends, deletes or spends | Keep a human in the loop |
| No student records or personal data | Privacy and policy |
| Review skills and plugins before adding | Add-ons run with the assistant's access |
