---
title: "OpenHands"
session_label: "AI agents and automation"
---
**OpenHands is an open-source AI software-development agent. You describe a coding task, and it writes code, runs commands and tests inside a protected workspace.**

- Works from a web page on your own computer, or from a command line
- Uses a model of your choice through your own key, or a local model
- Runs its work in a **sandbox** (a sealed workspace in Docker), which limits harm
- Best for coding tasks such as small tools, scripts, fixes and tests

> Think of OpenHands as a junior developer in a glass room. It can build things, but it works inside the room, and you watch.

## What it is good for in a college

| Task | Example |
|---|---|
| Make a small tool | A page that converts marks to grades from a CSV |
| Write and run tests | Check a student-style program against sample inputs |
| Explain code | Read a project and describe it for a lab manual |
| Fix a bug | Find why a lab program fails |

## Set up

### Useful links

| What | Link |
|---|---|
| Documentation | [docs.openhands.dev](https://docs.openhands.dev/) |
| Local setup | [Local setup guide](https://docs.openhands.dev/openhands/usage/run-openhands/local-setup) |
| GUI server | [GUI server page](https://docs.openhands.dev/openhands/usage/cli/gui-server) |
| Local models | [Local LLMs page](https://docs.openhands.dev/openhands/usage/llms/local-llms) |

> [!WARNING] OpenHands uses **Docker** to make the sandbox. Do the first run on a practice project, with no private files in the folder you share with it. Run it only as the docs describe, and read any install script first.

### Step 1: Check what you need
1. A computer that can run **Docker** (Docker Desktop on Windows or macOS). Allow about 2 GB of disk space for the images.
2. A model provider account and API key, or a local model (Session 5).
3. Windows users: check the official docs for the Windows route, since some steps are written for macOS and Linux.

### Step 2: Start it
1. Follow the local setup guide. The current recommended route is a single command, `openhands serve`, which checks Docker, downloads what it needs and starts the web interface.
2. Open **http://localhost:3000** in your browser.
3. The docs also describe a longer `docker run` command. Image names and version tags change, so copy the current one from the official page and never from an old blog post.

### Step 3: Connect a model
1. In the settings screen, choose a provider and model, and paste your key.
2. To use a local model, follow the Local LLMs page and use the address of your local server (for example one from Session 5).

### Step 4: Give it a first task
1. Start a new conversation and type a small task:

   ```text
   Create a Python script that reads marks.csv (columns: name, marks)
   and prints each student's grade: A for 80+, B for 60-79, C for 40-59, F below 40.
   Make a sample marks.csv with 5 dummy students and run it.
   ```

2. Watch the steps it takes: it writes files, runs commands and shows the output.
3. Read the code it wrote. Ask it to explain anything you do not understand.

### Step 5: Check the result
1. Run the script yourself, with your own dummy data.
2. Ask for a test case where the marks are exactly on a boundary (such as 80 and 40). Does it pass?
3. Stop the server when you finish, and keep or discard the workspace.

## Key OpenHands terms

| Term | Meaning |
|---|---|
| **Agent** | The AI that plans and carries out the coding task |
| **Sandbox** | A sealed workspace where the agent runs code, so your computer is protected |
| **Docker** | The tool that creates the sandbox |
| **Workspace** | The folder the agent works in |
| **Provider and key** | The model service it uses, and your private access key |
| **Trajectory** | The recorded list of steps the agent took |

## Safety checklist

| Check | Why |
|---|---|
| Use a practice workspace | The agent can change files in the folder you give it |
| Keep the sandbox on | Code it runs stays inside the sandbox |
| Share only what is needed | Every file shared is a file it can read |
| No keys or student data in the workspace | They could end up in logs or code |
| Review all code before real use | Code that runs is not always code that is correct |
| Watch the cost | Long tasks can use many paid model calls; set a limit with your provider |
