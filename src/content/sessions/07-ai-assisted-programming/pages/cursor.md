---
title: "Cursor"
session_label: "AI programming tools"
---

Site: https://cursor.com

> **Name change:** on 30 November 2026 SpaceXSI announced that **Cursor is now Grok Build**. The desktop app became the Grok Build desktop app and keeps the Cursor logo. This guide still says Cursor because that is the name most help pages and plan names use. Plan details below come from Cursor's own pricing pages and may change after the rebrand, so confirm before paying.

## 1. Setup / Login

1. Open **https://cursor.com** and click **Download**.
2. Install and open the app.
3. Click **Sign in**. The sign-in page is now titled "Log into your Grok Build account".
4. Choose Google, X, Apple, GitHub, email or phone.
5. Optionally import your VS Code settings and extensions when the app offers it.
6. Open a project folder.

**Tips**
- Cursor is a separate app built on the VS Code foundation, so most VS Code extensions and themes work.
- Teams that tag @Cursor in GitHub or Slack need to use @Build from 7 December 2026, according to the announcement.

### Screenshots

**Home page**

![Cursor home page](../images/cursor-home.jpg)

*Home page showing "Cursor is now Grok Build", with Download, Sign in and Contact sales buttons.*

**Login page**

![Grok Build sign-in page](../images/cursor-login.jpg)

*Sign-in page: Login with Google, X, Apple, GitHub, email or phone.*

**Workspace**

![Cursor (Grok Build) workspace](../images/cursor-workspace.jpg)

*The desktop app as shown on the product page: a list of agents (in progress, ready for review) on the left, the agent chat in the middle, and a live preview on the right, with a CLI window floating in front.*

*Screenshots taken Dec 2026. The layout may change.*

## 2. What the tool is

Cursor is an AI code editor and coding agent. It is a standalone app (not a plugin) that understands your whole project.

Main features:

- **Tab completion:** predicts multi-line edits as you type.
- **Agent:** describe a task and it edits several files, runs commands and fixes errors.
- **Inline edit:** select code and ask for a change.
- **Chat with your codebase:** ask questions about the project.
- **Rules:** project instructions the agent follows.
- **Cloud agents and Bugbot:** run agents remotely and review pull requests.
- **Agents Window:** a rewritten multi-agent view, in open beta at the time of the rebrand.
- **Terminal tool:** the old Cursor CLI and the Grok Build TUI were merged into one tool.

**Best for:** developers who want an all-in-one AI editor with a choice of models.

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

1. Open the app (it may now be called **Grok Build**; the Cursor logo is kept) and sign in.
2. Choose **Open Folder** and select your `student_marks` folder.
3. Open the **Agent** chat panel (the chat or agent icon, or the command palette).
4. Open the built-in terminal (Terminal menu, New Terminal) for running tests.
5. Look at the mode picker in the chat. Use **Plan** mode for the plan if the app offers it, and **Agent** mode for building.

Menu names and shortcuts may have changed since the rebrand, so use the command palette to find things.

### 3.4 Step 2: Plan only (no code)

**Goal:** the tool proposes a file structure, a plan and test cases, and **waits for your approval**.

**In Cursor:** choose **Plan** mode if it exists. If not, rely on the line "Do not write any code yet" in the prompt. Paste the prompt and read the plan.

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

**In Cursor:** switch to **Agent** mode and paste the prompt. When files are changed, open each one and use the accept or reject buttons on the diff. Allow terminal commands only when they run the tests.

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

**Run the tests yourself** in the built-in terminal:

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

**In Cursor:** stay in **Agent** mode, paste the prompt, and accept or reject each diff.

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
| Cursor (Grok Build) | | | | | | |

### 3.11 If something goes wrong

| Problem | What to do |
|---|---|
| The tool writes all modules at once | Undo or discard the changes, then repeat the stage prompt with "Implement only <file>" |
| Tests fail | Paste the error and say: `Fix only the failing test or the module it tests. Do not change other files.` |
| The tool adds extra features | Say: `Remove that. It is outside the requirements.` |
| A grade is wrong at a boundary | Point to the row in the table in Step 3 and ask it to fix and re-run the tests |
| `pytest` is not found | Run `pip install pytest`, then use `python -m pytest` |
| Imports fail in tests | Run `python -m pytest` from the project root folder |
| The agent edits files outside the stage | Reject those diffs, or use `git restore <file>` |

## 4. Try it: hands-on exercise

- [ ] Download the app and sign in
- [ ] Open a small project
- [ ] Ask the agent to explain the project
- [ ] Ask for a small feature with a test
- [ ] Review and accept the diffs
- [ ] Use Tab completion for five minutes
- [ ] Open the usage page to see what you consumed

**Prompts to reuse**

```
Explain the architecture of this repo and where to add a new feature.
Add tests for <file> covering edge cases.
Refactor <function> for readability without changing behavior.
Find why this error happens and fix it: <paste error>
```

**Check yourself:** keep the agent on a git branch and review every diff. Agents can edit more files than you expect.

## 5. Free vs paid plans and limitations

Checked Dec 2026 against Cursor's pricing pages and third-party summaries. Prices in USD. Pricing may change after the Grok Build rebrand.

**Free trial:** there is no card needed for the **Hobby plan**, which does not expire. Sources say it includes a short Pro trial (one week in some sources, two weeks in others).

| Plan | Price per month | What you get | Main limitations |
|---|---|---|---|
| **Hobby (free)** | $0 | Limited agent requests, limited Tab completions | Small allowance, no unlimited Tab |
| **Pro** | $20 ($16 on annual billing) | Unlimited Tab, extended agent limits, Bugbot and cloud agents, about $20 of API agent usage plus bonus | Heavy agent use can use the pool in days |
| **Pro+** | $60 | About three times the Pro usage pool | Same features as Pro |
| **Ultra** | $200 | About 20 times the Pro usage | Very high price |
| **Teams** | $40 per user | Pooled usage, admin controls | Per-seat cost |
| **Enterprise** | Custom | Invoicing, advanced security | Sales conversation |
| **Start (India only)** | About ₹649 | Smaller plan for India | Only the Cursor Models usage pool |

**Other things to know**
- **Usage pools:** usage is measured in dollars of underlying model cost. After you use your allowance you can pay overage, upgrade or fall back to slower Auto mode.
- **Annual billing:** about 20 percent off.
- **Older numbers:** articles that mention "500 fast requests" describe an earlier plan system.
- **Legacy plans:** Cursor's docs say existing Hobby, Pro, Pro+, Ultra and Teams plans continue for current customers.

**Budget tip:** start on Hobby. If you reach the limit within days, Pro is the usual next step.
