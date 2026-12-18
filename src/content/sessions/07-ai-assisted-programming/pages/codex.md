---
title: "Codex"
session_label: "AI programming tools"
---

Site: https://openai.com/codex

> Plans and model names change often. Confirm on OpenAI's Codex pricing page before paying.

## 1. Setup / Login

Codex signs in with a **ChatGPT account**, and it is included across ChatGPT plans, including Free.

1. Create or log in to your ChatGPT account at https://chatgpt.com.
2. Pick where to use Codex:
   - **Desktop app:** click **Download** on https://openai.com/codex.
   - **Web:** click **Try on web**.
   - **CLI:** install it (OpenAI's help article describes the terminal route), open your project directory, run `codex` and sign in with ChatGPT when prompted. A common install command is `npm i -g @openai/codex`. Check the docs for the current command.
   - **IDE extension and iOS app** are also available.
3. Open a project folder or connect a GitHub repository (for cloud tasks).
4. In a CLI session, type `/status` to see usage.

**Tips**
- If you prefer pay-as-you-go, you can use an API key instead of your ChatGPT plan, billed at API prices.
- Codex Cloud is available only on some plans and depends on workspace settings.

### Screenshots

**Home page**

![Codex home page](../images/codex-home.jpg)

*Codex page on openai.com: "Build anything with Codex", with Download, Try on web and a Log in menu (ChatGPT or API Platform).*

**Login page**

![ChatGPT login page](../images/codex-login.jpg)

*ChatGPT "Log in or sign up" page used by Codex: Google, Apple, phone or email.*

**Workspace**

![Codex workspace](../images/codex-workspace.jpg)

*The Codex app as shown on OpenAI's Codex page: recent tasks and projects on the left and the "What should we build?" start screen. Taken from the page's own preview, not from a signed-in account.*

*Screenshots taken Dec 2026. The layout may change.*

## 2. What the tool is

Codex is OpenAI's **coding agent**. It writes, reviews and ships code. You can run tasks on your own machine (desktop app, CLI, IDE) or in the cloud, where tasks run in separate environments and can open pull requests.

Main features:

- **Desktop, web, CLI, IDE extension and mobile** access.
- **Local and cloud tasks:** work on your files or hand off tasks to run remotely.
- **Worktrees:** keep separate tasks in separate git worktrees.
- **Code review:** auto-review safety checks are free and do not count toward plan limits when signed in with ChatGPT.
- **Shared usage:** Codex, ChatGPT Work and some other agent features draw from one shared allowance.

**Best for:** people who already use ChatGPT and want to delegate coding tasks.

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

These steps use the **CLI**. The desktop app works the same way, using the project folder you choose.

1. Make sure Codex is installed (Section 1 of this guide).
2. In your `student_marks` folder, start it:
   ```
   codex
   ```
3. Sign in with your ChatGPT account when asked.
4. Check the **approval setting** shown in the interface. For this demo use a setting where Codex **asks before running commands and before editing files**.
5. Open a **second terminal** in the same folder for running tests and `git` commands.

### 3.4 Step 2: Plan only (no code)

**Goal:** the tool proposes a file structure, a plan and test cases, and **waits for your approval**.

**In Codex:** paste the prompt. The line "Do not write any code yet" keeps it to a plan. Read the plan and check that no files were created.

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

**In Codex:** paste the prompt. When it proposes file changes or commands, read them and approve one at a time. Afterwards check the changes with `git diff` in your second terminal.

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

At the end of the demo, type `/status` in Codex to see how much usage the demo consumed.

You should see all tests pass. Then save your progress:

```
git add .
git commit -m "Add Student model with tests"
```

### 3.6 Step 4: Module 2, `repository.py` with tests

**Goal:** an in-memory store that adds, finds by register number, and lists students.

**In Codex:** paste the prompt, approve after reading, and check `git diff`.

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
| Codex | | | | | | |

### 3.11 If something goes wrong

| Problem | What to do |
|---|---|
| The tool writes all modules at once | Undo or discard the changes, then repeat the stage prompt with "Implement only <file>" |
| Tests fail | Paste the error and say: `Fix only the failing test or the module it tests. Do not change other files.` |
| The tool adds extra features | Say: `Remove that. It is outside the requirements.` |
| A grade is wrong at a boundary | Point to the row in the table in Step 3 and ask it to fix and re-run the tests |
| `pytest` is not found | Run `pip install pytest`, then use `python -m pytest` |
| Imports fail in tests | Run `python -m pytest` from the project root folder |
| Codex runs commands without asking | Change the approval setting to a stricter one before continuing |

## 4. Try it: hands-on exercise

- [ ] Log in to ChatGPT
- [ ] Install Codex (desktop app or CLI)
- [ ] Open a small git project
- [ ] Ask Codex to explain the project
- [ ] Ask for one change and a test
- [ ] Review the diff before committing
- [ ] Check your usage

**Prompts to reuse**

```
Explain this repository and list the main modules.
Find the bug behind this failing test and fix it: <paste output>
Add unit tests for <file>. Do not change the source.
Review my uncommitted changes and list risks.
```

**Check yourself:** use a git branch, read every diff, and avoid putting secrets in prompts.

## 5. Free vs paid plans and limitations

Checked Dec 2026 against OpenAI's Codex pricing page. Prices in USD. Model names on the page change often.

**Free trial:** Codex is included in the **ChatGPT Free** plan with limited access, which does not expire.

| Plan | Price per month | What you get | Main limitations |
|---|---|---|---|
| **Free** | $0 | Explore Codex on quick coding tasks, with a small model in the desktop app (subject to rollout) | Limited; some features such as cloud are not included |
| **Go** | $8 | Lightweight coding tasks, same model access as Free | Limited usage |
| **Plus** | $20 | Codex on web, CLI, IDE extension and iOS; local messages per five-hour window estimated by model (for example 18 to 150 on a top model, 350 to 3,000 on the lightest) | Weekly limits may also apply; credits can extend usage |
| **Pro** | From $100 (tiers at $100, $200 and $500) | Much more usage than Plus, faster options | The page says Pro currently has no five-hour limit |
| **Business** | $20 per user per month billed annually, or $25 monthly | Team features; same five-hour estimates as Plus | Credits needed for extra usage |
| **API key** | Pay at API rates | No ChatGPT plan needed | Billed per token, so costs vary |

**Other things to know**
- **Shared pool:** Codex, ChatGPT Work and some agent features share one usage allowance and credits.
- **When you run out:** some Plus and Pro users can add credits. Others need to upgrade or wait for the reset.
- **Estimates:** the five-hour numbers are estimates and depend on the model and task size.
- **Code review checks:** the automatic safety review does not use your limits.

**Budget tip:** try Codex on the free plan. If you often hit the five-hour limit, compare Plus with an API key.
