---
title: "VS Code"
session_label: "AI programming tools"
---

Site: https://code.visualstudio.com

> Plans and limits change often. Confirm in the GitHub Copilot docs before paying.

**What to know first:** VS Code is a free code editor from Microsoft and needs no account. Its AI features mostly come from **GitHub Copilot**, which you sign in to with a GitHub account. Other AI tools (Claude Code, Codex and others) also run as extensions inside VS Code.

## 1. Setup / Login

1. Go to **https://code.visualstudio.com** and click **Download** for your system.
2. Install and open VS Code.
3. Open the Copilot icon at the top of the window (or the Chat view) and choose **Sign up for Copilot Free**, or **Sign in** if you already have a plan.
4. Sign in with your **GitHub** account in the browser, then return to VS Code.
5. Open a project folder with **File, Open Folder**.

**Tips**
- Students, teachers and maintainers of popular open source projects may get Copilot free. Check GitHub's education pages.
- Copilot Free works only for individuals who do not already get Copilot through an organization.

### Screenshots

**Home page**

![VS Code home page](../images/vscode-home.jpg)

*VS Code home page: tagline, the Features / Release notes / Blog / Resources menu, and the Download button.*

**Login page**

![GitHub sign-in page](../images/vscode-login.jpg)

*VS Code has no login page of its own. This is the GitHub sign-in page that Copilot opens when you sign in.*

**Workspace**

![VS Code workspace](../images/vscode-workspace.jpg)

*VS Code for the web (vscode.dev) with no folder open: Explorer with Open Folder, the activity bar (Explorer, Search, Source Control, Run, Extensions), and the empty editor area. The desktop app has the same layout plus the Copilot Chat view.*

*Screenshots taken Dec 2026. The layout may change.*

## 2. What the tool is

VS Code is a free, open-source code editor with a huge extension marketplace. With Copilot it becomes an AI coding environment.

Main AI features:

- **Inline suggestions:** gray "ghost text" completions you accept with Tab.
- **Next edit suggestions:** predicts your next change elsewhere in the file.
- **Copilot Chat:** ask questions about your code in a side panel.
- **Inline chat:** edit a selected piece of code with a prompt.
- **Agent mode:** Copilot plans, edits several files, runs commands and fixes errors.
- **Extensions:** add other agents such as Claude Code or Codex.

**Best for:** people who want to stay in a familiar editor and add AI gradually.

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

1. Open VS Code. Choose **File, Open Folder** and select your `student_marks` folder.
2. Make sure you are signed in to GitHub Copilot (see Section 1 of this guide).
3. Open the **Copilot Chat** view from the top bar or the chat icon.
4. Open the built-in terminal with **Ctrl+`** (Terminal menu, New Terminal). Keep it open for running tests.
5. Check the mode selector at the bottom of the chat box. You will use **Ask** for the plan and **Agent** for building.

### 3.4 Step 2: Plan only (no code)

**Goal:** the tool proposes a file structure, a plan and test cases, and **waits for your approval**.

**In VS Code:** set the chat to **Ask** mode (or a Plan option, if your version has one) so Copilot cannot edit files. Paste the prompt and read the answer in the chat.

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

**In VS Code:** switch the chat to **Agent** mode. Paste the prompt. Copilot may ask permission before running a terminal command: read it, then allow it if it is only running tests. When it finishes, open each changed file and use **Keep** to accept or **Undo** to reject. Review the diff first.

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

**Run the tests yourself** in the VS Code terminal (even if Copilot says they pass):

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

**In VS Code:** stay in **Agent** mode, paste the prompt, and review the changed files with **Keep** or **Undo**.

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
| VS Code with Copilot | | | | | | |

### 3.11 If something goes wrong

| Problem | What to do |
|---|---|
| The tool writes all modules at once | Undo or discard the changes, then repeat the stage prompt with "Implement only <file>" |
| Tests fail | Paste the error and say: `Fix only the failing test or the module it tests. Do not change other files.` |
| The tool adds extra features | Say: `Remove that. It is outside the requirements.` |
| A grade is wrong at a boundary | Point to the row in the table in Step 3 and ask it to fix and re-run the tests |
| `pytest` is not found | Run `pip install pytest`, then use `python -m pytest` |
| Imports fail in tests | Run `python -m pytest` from the project root folder |
| Copilot edits files you did not expect | Use **Undo** on those files, or `git restore <file>` in the terminal |

## 4. Try it: hands-on exercise

- [ ] Install VS Code and sign in to Copilot Free
- [ ] Open or create a project
- [ ] Accept two inline suggestions
- [ ] Ask Chat to explain one file
- [ ] Use Agent mode to add a small feature
- [ ] Review the diff before keeping changes
- [ ] Check your remaining usage in the Copilot status area

**Prompts to reuse**

```
Explain what this function does and list edge cases it misses.
Write unit tests for the selected code.
Refactor this to remove duplication. Keep behavior the same.
Find the bug causing this error and propose a fix: <paste error>
```

**Check yourself:** AI code can look right and still be wrong or insecure. Read the diff, run the tests, and never paste secrets into chat.

## 5. Free vs paid plans and limitations

Checked Dec 2026 against GitHub's docs. Prices in USD. VS Code itself is always free.

**Free trial:** the editor is free forever. Copilot has a **Free plan** with no expiry. Older docs also mention a 30-day Pro trial for eligible users.

| Plan | Price per month | What you get | Main limitations |
|---|---|---|---|
| **Copilot Free** | $0 | 2,000 code completions per month plus a small AI credit allowance | Auto model selection only, limited chat and agent use |
| **Copilot Student** | Free (verified students) | Unlimited completions and an AI credit allowance | Auto model selection only, third-party agents excluded |
| **Copilot Pro** | $10 | Unlimited completions, 1,500 AI credits, selection of models | Opus-class models are not on Pro |
| **Copilot Pro+** | $39 | 7,000 AI credits, premium models | Credits can still run out |
| **Copilot Max** | $100 | 20,000 AI credits, priority access to premium models | Highest individual price |
| **Business / Enterprise** | Per user | Admin controls, policies | Set by your organization |

**Other things to know**
- **Credits:** GitHub moved to usage-based billing. Chat, agents, CLI and code review use AI credits, while completions and next edit suggestions are not billed in credits on paid plans.
- **Older numbers:** many articles still say "50 chat messages" and "300 premium requests". That was the earlier system.
- **Changes:** reports mention tightened limits and model changes on individual plans. Check GitHub's current plan page.

**Budget tip:** start on Copilot Free or Student. Upgrade only if you keep running out of credits.
