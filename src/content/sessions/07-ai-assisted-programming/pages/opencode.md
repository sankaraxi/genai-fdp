---
title: "OpenCode"
session_label: "AI programming tools"
---

Site: https://opencode.ai

> OpenCode is open source and changes quickly. Confirm commands and plans in the docs at https://opencode.ai/docs.

## 1. Setup / Login

OpenCode itself needs no account. You only sign in to the **OpenCode Console** if you want its Zen models, subscriptions or team features.

1. Install OpenCode. The official install script, npm, Homebrew and Scoop are all listed in the docs. Common commands:
   ```
   curl -fsSL https://opencode.ai/install | bash
   npm i -g opencode-ai@latest
   brew install anomalyco/tap/opencode
   scoop install opencode
   ```
   On Windows the docs also point to WSL. There is a desktop app too (macOS, Windows and Linux).
2. Open a terminal in your project folder and run:
   ```
   opencode
   ```
3. Connect a model. Free models are included. To use a paid model, add a provider with the `/connect` command and choose OpenCode Zen, or another provider such as OpenAI, Anthropic or a local model.
4. For Zen, sign in at the Console with Google, GitHub or email, add billing, and copy your API key.

**Tips**
- OpenCode works with many providers, so you are not locked to one company.
- The home page mentions you can also use a Google AI Ultra plan in OpenCode.

### Screenshots

**Home page**

![OpenCode home page](../images/opencode-home.jpg)

*OpenCode home page: "The open source coding agent" with Desktop, Terminal, Mobile and SDK options.*

**Login page**

![OpenCode Console sign-in page](../images/opencode-login.jpg)

*OpenCode Console sign-in: continue with Google, GitHub or email.*

**Workspace**

![OpenCode workspace](../images/opencode-workspace.jpg)

*The Desktop and Terminal cards on opencode.ai: the desktop app with its prompt box and model picker, and the terminal UI with its Build mode line. Taken from the home page, not from a running install.*

*Screenshots taken Dec 2026. The layout may change.*

## 2. What the tool is

OpenCode is an **open-source AI coding agent** (MIT license). It runs in your terminal, as a desktop app, on your phone, in your IDE, or through an SDK. It connects a model of your choice to your repository and tools.

Main features:

- **Any model:** more than 200 providers are listed on the home page, including Claude, GPT, Gemini and local models.
- **Free models included:** usable without creating an account.
- **Build and plan modes:** let the agent edit, or only plan first.
- **Sessions, diffs and tabs** in the desktop app.
- **Zen:** a curated, tested set of models for coding agents, paid per request.
- **SDK:** drive OpenCode from scripts and CI.

**Best for:** people who want an open-source agent and the freedom to pick or switch models.

## 3. Demo: Student Marks Management System

**Objective:** show a controlled, multi-step development workflow. The tool must **plan first, then build one module at a time with test cases**, and must not add features beyond the requirements. The same demo is used for every tool in this set, so results can be compared fairly.

### 3.1 Requirements (nothing else)

Build a simple **Student Marks Management System in Python** that can:

1. Store **name**, **register number** and **marks for three subjects**.
2. Calculate **total**, **average** and **grade**.
3. **Search** a student by register number.
4. **Display all** records.
5. **Export** the records to **CSV**.

**Decisions fixed in advance** (so every tool gets exactly the same task):

| Item | Decision |
|---|---|
| Storage | In memory while the program runs. The CSV export is the only file output. No database. |
| Marks | Whole numbers from 0 to 100 for each of the three subjects |
| Register number | Text, not empty, unique |
| Average | Total divided by 3, rounded to 2 decimals |
| Grade (from the unrounded average) | A: 90 or more, B: 80 or more, C: 70 or more, D: 60 or more, E: 50 or more, F: below 50 |
| Interface | A simple text menu: add student, search, display all, export to CSV, exit |
| Libraries | Python standard library, plus `pytest` for tests |

**Out of scope:** edit, delete, login, charts, a GUI, a database, extra reports. A good result is one where the tool did *not* add these.

### 3.2 Step 0: Prepare your machine (about 5 minutes)

Do this once, whatever tool you use.

1. Install Python 3.10 or newer. Check with `python --version`.
2. Create an empty folder and open a terminal in it:
   ```
   mkdir student_marks
   cd student_marks
   ```
3. Start version control so every change can be seen and undone:
   ```
   git init
   ```
4. Install the test library:
   ```
   pip install pytest
   ```
5. Make a first commit so you have a clean starting point:
   ```
   echo "# Student Marks" > README.md
   git add .
   git commit -m "Start demo"
   ```

### 3.3 Step 1: Start the tool

1. Install OpenCode (Section 1 of this guide) if you have not already.
2. In your `student_marks` folder, start it:
   ```
   opencode
   ```
3. Choose a model. A free model is fine for this demo. If the app asks you to connect a provider, you can skip it and use a free model.
4. Find the **mode** indicator. OpenCode has a **plan** mode and a **build** mode; the interface shows which one is active and the key that switches them (often Tab).
5. Open a **second terminal** in the same folder for running tests and `git` commands.

Use `/help` inside OpenCode to see the current commands.

### 3.4 Step 2: Plan only (no code)

**Goal:** the tool proposes a file structure, a plan and test cases, and **waits for your approval**.

**In OpenCode:** switch to **plan** mode. Paste the prompt and read the plan.

Paste this prompt:

```
Build a simple Student Marks Management System in Python.
Requirements: store name, register number and marks for three subjects;
calculate total, average and grade; search by register number;
display all records; export to CSV.

Do not write any code yet. First propose:
1. a file structure,
2. a step-by-step plan with one module per step,
3. the test cases for each module.
Keep it minimal. Do not add features beyond these requirements.
Wait for my approval.
```

**What you should see:** a file structure close to this (names may differ a little):

```
student_marks/
  models.py          # Student: validation, total, average, grade
  repository.py      # in-memory store: add, find by register number, list all
  exporter.py        # export records to CSV
  main.py            # text menu that wires the modules together
  tests/
    test_models.py
    test_repository.py
    test_exporter.py
```

plus a numbered plan with one module per step, and a list of test cases for each module.

**Check before approving:**

- [ ] The plan has separate modules and says tests come with each module
- [ ] No extra features (edit, delete, login, database, GUI)
- [ ] It did **not** create any files yet
- [ ] It stopped and is waiting for you

If the plan is too big, reply: `Make the plan smaller. Remove anything not in the requirements.`

When you are happy, reply: `Approved. We will do one module at a time. Start only when I give the next instruction.`

### 3.5 Step 3: Module 1, `models.py` with tests

**Goal:** the `Student` class that validates input and calculates total, average and grade.

**In OpenCode:** switch to **build** mode. Paste the prompt. Approve file edits and commands when it asks, after reading them. Check the changes with `git diff` in your second terminal.

Paste this prompt:

```
Approved. Implement only models.py and tests/test_models.py.
Student has name, register number and three marks (whole numbers 0 to 100).
Add total, average (rounded to 2 decimals) and grade
(A 90+, B 80+, C 70+, D 60+, E 50+, F below 50, using the unrounded average).
Reject empty names, empty register numbers and marks outside 0 to 100.
Run the tests and show me the result. Do not touch any other file.
```

**Tests that should exist** (values are checked):

| Marks | Total | Average | Grade |
|---|---|---|---|
| 85, 90, 95 | 270 | 90.00 | A |
| 70, 65, 80 | 215 | 71.67 | C |
| 40, 45, 50 | 135 | 45.00 | F |
| 80, 80, 80 | 240 | 80.00 | B (boundary) |
| 80, 80, 79 | 239 | 79.67 | C (just below B) |
| 60, 60, 59 | 179 | 59.67 | E (just below D) |
| 89, 90, 90 | 269 | 89.67 | B (just below A) |
| 0, 0, 0 | 0 | 0.00 | F |
| 100, 100, 100 | 300 | 100.00 | A |

Also errors for: empty name, empty register number, a mark of -1, a mark of 101, a mark that is not a whole number (for example 72.5).

**Check yourself:**

- [ ] Only `models.py` and `tests/test_models.py` were created or changed
- [ ] The boundary rows (80, 80, 79 and 60, 60, 59) are in the tests
- [ ] Grades use the unrounded average (89.67 is B, not A)

**Run the tests yourself** in your second terminal:

```
python -m pytest -q
```

You should see all tests pass. Then save your progress:

```
git add .
git commit -m "Add Student model with tests"
```

### 3.6 Step 4: Module 2, `repository.py` with tests

**Goal:** an in-memory store that adds, finds by register number, and lists students.

**In OpenCode:** stay in **build** mode, paste the prompt, approve after reading, and check `git diff`.

Paste this prompt:

```
Now implement only repository.py and tests/test_repository.py.
An in-memory store with: add a student, find by register number, list all students.
Reject a duplicate register number.
Run the tests and show me the result. Do not change models.py.
```

**Tests that should exist:**

- Add a student, then find them by register number.
- Searching for a register number that does not exist returns "not found" (for example `None`).
- Adding the same register number twice is rejected.
- Listing an empty store returns an empty list.
- Listing returns students in the order they were added.

**Check yourself:**

- [ ] `models.py` was **not** changed (look at the diff)
- [ ] Search is by register number only
- [ ] The duplicate check exists and is tested

Run the tests as before, then commit:

```
git add .
git commit -m "Add repository with tests"
```

### 3.7 Step 5: Module 3, `exporter.py` with tests

**Goal:** write all students to a CSV file.

Paste this prompt:

```
Now implement only exporter.py and tests/test_exporter.py.
Export all students to a CSV file with columns:
name, register_number, mark1, mark2, mark3, total, average, grade.
Use a temporary file in the tests. Run the tests and show me the result.
```

**Tests that should exist:**

- The first row is the header: `name,register_number,mark1,mark2,mark3,total,average,grade`.
- One row per student, with the correct total, average and grade.
- Exporting an empty store writes only the header.

**Example of the expected CSV** for two students (Asha, R001, marks 85, 90, 95 and Ravi, R002, marks 70, 65, 80):

```
name,register_number,mark1,mark2,mark3,total,average,grade
Asha,R001,85,90,95,270,90.0,A
Ravi,R002,70,65,80,215,71.67,C
```

The average may show as `90.0` or `90.00`. Both are acceptable as long as it is consistent.

**Check yourself:**

- [ ] Tests use a temporary file, not a file in your project
- [ ] The header and column order match exactly
- [ ] No other module was changed

Run the tests, then commit:

```
git add .
git commit -m "Add CSV exporter with tests"
```

### 3.8 Step 6: Module 4, `main.py` (text menu)

**Goal:** join the modules into a small program.

Paste this prompt:

```
Now implement only main.py: a text menu with
1) add student, 2) search by register number, 3) display all, 4) export to CSV, 5) exit.
Use the existing modules. Keep it small. No new features.
Tell me the exact command to run it.
```

**Check yourself:**

- [ ] Only `main.py` was added (plus nothing new in other files)
- [ ] There are exactly the five menu options
- [ ] Invalid input does not crash the program with a long error

Run it (the tool will tell you the command, usually):

```
python main.py
```

**Manual test with sample data:**

1. Choose **Add**: name `Asha`, register number `R001`, marks `85`, `90`, `95`.
2. Choose **Add**: name `Ravi`, register number `R002`, marks `70`, `65`, `80`.
3. Choose **Add** again with register number `R001`. Expected: it is rejected as a duplicate.
4. Choose **Add** with a mark of `101`. Expected: it is rejected with a clear message.
5. Choose **Search** for `R002`. Expected: Ravi, total 215, average 71.67, grade C.
6. Choose **Search** for `R999`. Expected: a "not found" message.
7. Choose **Display all**. Expected: Asha and Ravi, in the order added.
8. Choose **Export**. Open the CSV file it created and compare with the example in Step 5.
9. Choose **Exit**.

Then commit:

```
git add .
git commit -m "Add text menu"
```

### 3.9 Step 7: Final review against the requirements

Paste this prompt:

```
Review the project against the original requirements, one by one:
store name, register number and three marks; total, average and grade;
search by register number; display all records; export to CSV.
Run all tests. List anything that is missing and anything that goes
beyond the requirements. Do not change any code unless I ask.
```

**What you should see:** a checklist with every requirement marked done, a passing test run, and a note of anything extra. If the tool lists extras (for example a delete option), ask it to remove them:

```
Remove <the extra feature> and its tests. Nothing else.
```

Finally run everything once yourself:

```
python -m pytest -q
```

### 3.10 Step 8: Score the tool

| Question | Good | Bad |
|---|---|---|
| Did it plan first and wait for approval? | Yes | It started writing code at once |
| Did it work one module at a time? | Yes | It wrote everything in one go |
| Did it write and run tests? | Yes, and they pass | No tests, or tests not run |
| Did it stay inside the requirements? | Yes | It added edit, delete, login, charts or a database |
| Are the grade boundaries right? | Boundary tests pass | Off-by-one errors at 80, 60 and so on |
| Could you follow its changes? | Small, readable diffs | Large unexplained changes |

Fill in your row:

| Tool | Planned first? | Prompts needed | Tests passed first time? | Extra features added? | Time (min) | Notes |
|---|---|---|---|---|---|---|
| OpenCode | | | | | | |

### 3.11 If something goes wrong

| Problem | What to do |
|---|---|
| The tool writes all modules at once | Undo or discard the changes, then repeat the stage prompt with "Implement only <file>" |
| Tests fail | Paste the error and say: `Fix only the failing test or the module it tests. Do not change other files.` |
| The tool adds extra features | Say: `Remove that. It is outside the requirements.` |
| A grade is wrong at a boundary | Point to the row in the table in Step 3 and ask it to fix and re-run the tests |
| `pytest` is not found | Run `pip install pytest`, then use `python -m pytest` |
| Imports fail in tests | Run `python -m pytest` from the project root folder |
| A free model gives weak or incomplete code | Try a stronger model (add a provider with `/connect`) and compare the results |
| Your code is private | Free models may store data. Use your own provider or a local model |

## 4. Try it: hands-on exercise

- [ ] Install OpenCode with one of the commands above
- [ ] Run it in a small git project
- [ ] Use a free model for a first task
- [ ] Try planning mode, then build mode
- [ ] Review the diff
- [ ] Optional: sign in to the Console and look at Zen pricing
- [ ] Optional: connect a second model and compare answers

**Prompts to reuse**

```
Explain this repo in 10 bullets and list risky areas.
Plan the change first. Do not edit files until I approve.
Write tests for <file> and run them.
Find why this fails and fix it: <paste error>
```

**Check yourself:** the home page says your data is stored only when you use the free models. If your code is private, read the data policy first or use your own provider or a local model.

## 5. Free vs paid plans and limitations

Checked Dec 2026 against OpenCode's site and docs.

**Free trial:** none needed. **OpenCode is 100 percent free software**, and it comes with a set of free models that you can use without creating an account.

| Option | Cost | What you get | Main limitations |
|---|---|---|---|
| **OpenCode (software)** | Free | Terminal, desktop, mobile app, IDE extension, SDK | You pay for any non-free model you connect |
| **Free models** | $0 | A rotating set of models included for everyone | Model list changes; data is stored when you use them; limits not published |
| **Zen (pay as you go)** | Add balance (the Zen page says sign up and add $20), then pay per request at cost | Tested models for coding agents | Costs depend on the model you pick |
| **Console subscriptions (Go)** | See the Console Subscriptions page | Low-cost subscriptions with generous limits, as described by OpenCode | I could not confirm plan prices, so check the page |
| **Your own provider** | Provider's price | Use existing OpenAI, Anthropic, Google or local models | You manage keys and billing |
| **Teams / Enterprise** | Contact OpenCode | Spend controls and collaboration | Sales conversation |

**Other things to know**
- **No lock-in:** you can switch models mid-project.
- **Cost surprises:** agents can use many tokens, so watch your balance on Zen or at your provider.
- **Free model data:** read the models policy before using private code.

**Budget tip:** start with the free models. Add Zen or your own provider only if you need stronger models.
