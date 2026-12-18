---
title: "Claude Code"
session_label: "AI programming tools"
---

Site: https://claude.com/product/claude-code

> Plans and limits change often. Confirm on Anthropic's support pages before paying.

## 1. Setup / Login

1. Get a **Claude Pro or Max subscription**, or a **Claude Console** account with API credits.
2. Install Claude Code. Open https://claude.com/product/claude-code and follow the install steps for your system. Common routes are the official install script or `npm install -g @anthropic-ai/claude-code`. The docs list the current commands.
3. Open a terminal in your project folder and run:
   ```
   claude
   ```
4. When asked, choose how to sign in and log in with the same credentials you use for Claude. A browser window opens to finish login.
5. To switch accounts later, run `/login` inside Claude Code.

**Tips**
- If an `ANTHROPIC_API_KEY` environment variable is set, Claude Code uses it instead of your subscription and you pay API rates.
- Claude Code also runs in IDEs such as VS Code, Cursor and JetBrains, on desktop and on the web. IDE use counts toward the same limits.
- Use `/status` to see your account and usage.

### Screenshots

**Home page**

![Claude Code home page](../images/claude-code-home.jpg)

*Claude Code product page with the Download button and a link to the documentation. A cookie banner is visible because I was not able to click on Claude's own sites from the browser pane.*

**Login page**

![Claude login page](../images/claude-code-login.jpg)

*The Claude sign-in page used by Claude Code: continue with Google, Apple or email.*

**Workspace**

![Claude Code workspace](../images/claude-code-workspace.jpg)

*The Claude Code desktop view as shown on Claude's product page: sidebar (New, Projects, Artifacts, Customize, Scheduled, Recents), the conversation about a bug fix, and the session list. A cookie banner covers the lower right because I could not dismiss it on Claude's own site.*

*Screenshots taken Dec 2026. The layout may change.*

## 2. What the tool is

Claude Code is Anthropic's **agentic coding tool**. You describe a task, and it reads your project, edits files, runs commands and tests, and reports back. You control what it may do through permissions.

Main features:

- **Terminal, IDE, desktop, Slack and web** access.
- **Permissions:** it asks before running commands or changing files, unless you allow them.
- **CLAUDE.md:** a project file with instructions Claude reads each session.
- **Slash commands:** for example `/init`, `/status`, `/login` and `/help`.
- **MCP servers and skills:** connect tools and reusable workflows.
- **Scheduled and multi-day tasks:** the product page describes handing over bug fixes, tests or migrations.

**Best for:** developers comfortable in a terminal who want to hand over larger tasks.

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

1. Make sure Claude Code is installed (Section 1 of this guide).
2. In your `student_marks` folder, start it:
   ```
   claude
   ```
3. Log in if asked. A browser window opens to finish the login.
4. At the bottom of the screen you can see the current **permission mode**. Press **Shift+Tab** to cycle through modes; one of them is **plan mode**, where Claude can read but not edit.
5. Open a **second terminal** in the same folder for running tests and `git` commands. (You can also ask Claude to run them, but running them yourself is a good check.)

### 3.4 Step 2: Plan only (no code)

**Goal:** the tool proposes a file structure, a plan and test cases, and **waits for your approval**.

**In Claude Code:** switch to **plan mode** with Shift+Tab. Paste the prompt. Claude shows its plan and asks whether to proceed. Do not accept the plan to start coding yet: use the reply below to approve it for a stage-by-stage build, then leave plan mode (Shift+Tab) before Step 3.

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

**In Claude Code:** leave plan mode so it can edit files, then paste the prompt. Claude will ask permission before each file edit or command. Read each request, then approve one at a time. Do not choose "always allow" for this demo.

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

You can also see what changed with `git status` and `git diff`.

You should see all tests pass. Then save your progress:

```
git add .
git commit -m "Add Student model with tests"
```

### 3.6 Step 4: Module 2, `repository.py` with tests

**Goal:** an in-memory store that adds, finds by register number, and lists students.

**In Claude Code:** paste the prompt and approve each edit or command after reading it.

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
| Claude Code | | | | | | |

### 3.11 If something goes wrong

| Problem | What to do |
|---|---|
| The tool writes all modules at once | Undo or discard the changes, then repeat the stage prompt with "Implement only <file>" |
| Tests fail | Paste the error and say: `Fix only the failing test or the module it tests. Do not change other files.` |
| The tool adds extra features | Say: `Remove that. It is outside the requirements.` |
| A grade is wrong at a boundary | Point to the row in the table in Step 3 and ask it to fix and re-run the tests |
| `pytest` is not found | Run `pip install pytest`, then use `python -m pytest` |
| Imports fail in tests | Run `python -m pytest` from the project root folder |
| Claude asks for many permissions | That is expected. Read each one. Deny anything outside the current stage |
| You want to undo a stage | `git restore .` for uncommitted changes, or `git reset --hard HEAD~1` to drop the last commit (careful: this discards work) |

## 4. Try it: hands-on exercise

- [ ] Install Claude Code and log in
- [ ] Run it in a small git project
- [ ] Run `/init` and read the generated CLAUDE.md
- [ ] Ask it to explain the codebase
- [ ] Ask for one small change and a test
- [ ] Approve or deny permission prompts deliberately
- [ ] Review `git diff`
- [ ] Check `/status`

**Prompts to reuse**

```
Explain this repository and list the main entry points.
Find the cause of this error and fix it: <paste error>
Write tests for <file>. Do not change the source files.
Plan the change first and wait for my approval before editing.
```

**Check yourself:** work on a git branch, keep permissions tight at first, and never paste secrets into prompts.

## 5. Free vs paid plans and limitations

Checked Dec 2026 against Anthropic's support pages. Prices in USD.

**Free trial:** Anthropic's Claude Code article lists Pro, Max and Ultra subscriptions as the ways to connect Claude Code to a plan. It does not list the free Claude plan. The other route is pay-as-you-go API credits through a Console account.

| Plan | Price per month | What you get | Main limitations |
|---|---|---|---|
| **Pro** | $20 | Claude and Claude Code in one subscription | Five-hour session limit and a weekly limit |
| **Max 5x** | $100 | Five times Pro usage every five hours and every week, priority access, monthly API credits | Still has session and weekly limits |
| **Max 20x** | $200 | Twenty times Pro usage | Highest standard tier |
| **Ultra** | See Anthropic's pricing page | Weekly limit and, for verified accounts, no five-hour session limit | Price not confirmed here |
| **Team / Enterprise** | Per seat | Admin controls | Set by your organization |
| **Console API** | Pay per use | Standard API rates, no subscription | Cost varies with usage |

**Other things to know**
- **Wrap-up allowance:** when you reach a limit, a small capped wrap-up allowance may appear. It still counts toward your weekly limit.
- **Extra usage:** on Pro and Max you can enable usage credits to continue after the limit, or switch to Console credits.
- **Separate limits:** Max and Ultra plans also have a separate weekly limit for one of the newest models.
- **Older numbers:** articles that say "10 to 40 prompts every five hours" describe an earlier Pro limit.
- **Mobile prices:** may differ from web prices.

**Budget tip:** Pro is enough to try it on small tasks. If you hit limits every day, compare Max with pay-as-you-go API credits.
