---
title: "Antigravity"
session_label: "AI programming tools"
---

Site: https://antigravity.google

> Antigravity's plans and limits have changed several times and Google does not publish exact numbers. Confirm on https://antigravity.google/pricing before paying.

## 1. Setup / Login

1. Open **https://antigravity.google**.
2. Click **Download** and install the app for your system, or click **Open web app** to try it in the browser.
3. Open Antigravity and click **Sign in**.
4. Sign in with your **Google account**.
5. Open a project folder and start with the agent panel.

**Tips**
- Antigravity is a full IDE, not a plugin. You use it instead of your usual editor.
- Work and school Google accounts may need admin approval, and Google Cloud customers have a separate Organization plan.

### Screenshots

**Home page**

![Antigravity home page](../images/antigravity-home.jpg)

*Antigravity home page: "Experience liftoff with the next-gen agent platform" with Open web app and Download buttons.*

**Login page**

![Antigravity sign-in page](../images/antigravity-login.jpg)

*"Welcome to Antigravity" sign-in screen, which continues to Google account sign-in.*

**Workspace**

![Antigravity workspace](../images/antigravity-workspace.jpg)

*The Antigravity desktop app as shown on Google's product page: a project ("Project One"), a prompt box ("Ask anything, @ to mention, / for actions"), a model picker (Gemini 3.1 Pro) and a Local setting. Google's site also lists a separate agentic IDE download, whose window is not shown here. Your own screen may differ.*

*Screenshots taken Dec 2026. The layout may change.*

## 2. What the tool is

Google Antigravity is an **agent-first coding platform**. Instead of mainly completing lines, it plans and carries out multi-step coding tasks with AI agents.

Main parts:

- **IDE:** an editor with tab completions and command requests.
- **Agent manager:** start and watch several agents working on tasks.
- **CLI:** a terminal version that shares the agent harness with the IDE. It replaced the Gemini CLI for free and individual accounts after June 18, 2026.
- **Web app:** a browser version.
- **Models:** Gemini models plus some third-party partner models, depending on your plan.

**Best for:** people who want to delegate whole tasks to agents and review the results.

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

Use the **standalone desktop app**, not the web app and not the CLI.

1. Download and install Antigravity from https://antigravity.google, then open it.
2. Sign in with your Google account when asked.
3. Open your `student_marks` folder as the project or workspace (the app's open-folder or add-project option).
4. Find the agent prompt box ("Ask anything, @ to mention, / for actions" in the screenshot above) and the model picker next to it. Any model your plan allows is fine for this demo.
5. Find the terminal inside the app (or keep a separate terminal open in the folder) for running tests.
6. Look at the approval or review settings. For this demo choose the setting where the agent **asks before running terminal commands and before changing files**, if the app offers one.

Menu and mode names change between versions, so follow what your copy shows.

### 3.4 Step 2: Plan only (no code)

**Goal:** the tool proposes a file structure, a plan and test cases, and **waits for your approval**.

**In Antigravity:** if the agent offers a **planning** mode (or a way to produce a plan before acting), choose it. Paste the prompt. Read the plan the agent produces. If the app lets you comment on the plan or task list, use that to remove extras before approving.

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

**In Antigravity:** paste the prompt in the agent box. Watch the steps it lists. When it asks to create files or run commands, read the request, then approve. When it finishes, open each changed file and review the changes before accepting them.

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

**Run the tests yourself** in the app's terminal or your own terminal:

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

**In Antigravity:** paste the prompt, approve only what matches this stage, and review the changes.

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
| Antigravity (standalone app) | | | | | | |

### 3.11 If something goes wrong

| Problem | What to do |
|---|---|
| The tool writes all modules at once | Undo or discard the changes, then repeat the stage prompt with "Implement only <file>" |
| Tests fail | Paste the error and say: `Fix only the failing test or the module it tests. Do not change other files.` |
| The tool adds extra features | Say: `Remove that. It is outside the requirements.` |
| A grade is wrong at a boundary | Point to the row in the table in Step 3 and ask it to fix and re-run the tests |
| `pytest` is not found | Run `pip install pytest`, then use `python -m pytest` |
| Imports fail in tests | Run `python -m pytest` from the project root folder |
| The agent starts several tasks at once | Stop it, and ask for one stage only. Quota is used by the amount of work, so keep stages small |
| You hit a usage limit | Wait for the refresh and continue from the last commit |

## 4. Try it: hands-on exercise

- [ ] Download Antigravity and sign in with Google
- [ ] Open a new empty folder
- [ ] Ask an agent to build a small tool with tests
- [ ] Read and approve the plan
- [ ] Run the tests yourself
- [ ] Make one follow-up request
- [ ] Note how much of your quota the session used

**Prompts to reuse**

```
Plan first, then wait for my approval before editing any files.
Explain this repository in 10 bullet points.
Fix this failing test and explain the root cause: <paste output>
Add input validation to <file> and update the tests.
```

**Check yourself:** agents can change many files at once. Use version control (git) so you can review and undo.

## 5. Free vs paid plans and limitations

Checked Dec 2026. Google does not publish exact quotas, and sources disagree on top-tier prices. Prices in USD.

**Free trial:** there is no time-limited trial. The **Individual plan is free** and does not expire, with weekly rate limits.

| Plan | Price per month | What you get | Main limitations |
|---|---|---|---|
| **Individual (free)** | $0 | Unlimited tab completions and command requests, multi-model access, basic weekly rate limits | Quota refreshes weekly, so you can wait days after hitting it; less capable models |
| **Google AI Pro** | About $20 | More generous rate limits, quota refreshed every five hours, flexible AI credit pool | Reports of multi-day lockouts after exceeding weekly caps |
| **Google AI Ultra** | About $100 and about $200 tiers (earlier reports said $250) | Higher multiples of Pro limits, priority access | Costs a lot; prices have changed more than once |
| **Organization** | Via Google Cloud | Enterprise terms for teams | Needs a Google Cloud contract |

**Other things to know**
- **How limits work:** limits are based on the amount of work the agent does, not a count of prompts or lines.
- **Bring your own key:** Google's plans page says it does not support bring-your-own-key for extra limits. One language version of the page mentions using an AI Studio key for local model usage on personal accounts, so check the current page.
- **Unreliable numbers:** some blogs quote exact free run counts such as "50 to 100 runs". I could not confirm these with Google, so do not rely on them.

**Budget tip:** use the free plan for small tasks. Upgrade only after you hit the weekly limit repeatedly.
