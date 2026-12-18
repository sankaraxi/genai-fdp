---
title: "Google AI Studio"
session_label: "AI programming tools"
---

Site: https://aistudio.google.com

> Model names, limits and prices change often. Check https://ai.google.dev/pricing and the rate limits page in AI Studio.

## 1. Setup / Login

1. Open **https://aistudio.google.com**.
2. Click **Get started**.
3. Sign in with your **Google account** and accept the terms.
4. You land in the **Playground**, where you can pick a Gemini model and chat.
5. To use the API from your own code, open **Get API key** and create a key.

**Tips**
- Keep API keys private. Never paste them into public repos or chat.
- Use a personal Google account first. Work and school accounts may be restricted by your admin.

### Screenshots

**Home page**

![Google AI Studio home page](../images/google-ai-studio-home.jpg)

*AI Studio welcome page: "Try, build and ship with Google's latest AI models" with Templates, Pricing, Documentation and Get started.*

**Login page**

![Google sign-in for AI Studio](../images/google-ai-studio-login.jpg)

*Google sign-in page that says "to continue to Google AI Studio".*

**Workspace**

![Google AI Studio workspace](../images/google-ai-studio-workspace.jpg)

*The Playground as shown on the AI Studio welcome page: the Explore / Build / Manage sidebar, a chat with the model, and the Run settings panel with model, system instructions, Get code and tools. The real Playground needs a Google sign-in, so this is the page's own preview.*

*Screenshots taken Dec 2026. The layout may change.*

## 2. What the tool is

Google AI Studio is a **browser-based workspace for building with Gemini models**. It is less an editor and more a place to prototype prompts, generate apps from a description, and get the API key and code to move into your own project.

Main parts:

- **Playground:** test prompts with different Gemini models and settings, with system instructions and tools.
- **Build:** describe an app and AI Studio generates a working version you can run and edit.
- **Get code:** copies the code that reproduces your prompt (for example Python or JavaScript).
- **API keys and projects:** create keys and see your rate limits.
- **Templates:** starting points for common apps.

**Best for:** quick prototypes, learning prompt design, and getting a Gemini API key.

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

Google AI Studio runs in the browser and **cannot see or edit your files**. You copy each answer into your own files and run the tests on your machine. This is slower than an agent tool, and that difference is part of what you are comparing.

1. Open https://aistudio.google.com and sign in with Google.
2. Open the **Playground** (a chat). Do **not** use **Build**, which generates web apps rather than a Python command-line project.
3. Pick a Gemini model in the **Run settings** panel.
4. Keep this chat open for the whole demo so the model remembers earlier stages.
5. Open your `student_marks` folder in any editor (for example VS Code) and keep a terminal open there.

### 3.4 Step 2: Plan only (no code)

**Goal:** the tool proposes a file structure, a plan and test cases, and **waits for your approval**.

**In AI Studio:** paste the prompt in the Playground chat and read the answer. Nothing is created on your computer.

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

**In AI Studio:** paste the prompt. When the answer arrives, copy each code block into the file it names (for example `models.py` and `tests/test_models.py`), creating the `tests` folder if needed. Check that you copied the whole block.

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

**Run the tests yourself** in your terminal (AI Studio cannot run them for you here):

```
python -m pytest -q
```

If a test fails, paste the error into the chat and ask for a fix to that one file, then copy the fix.

You should see all tests pass. Then save your progress:

```
git add .
git commit -m "Add Student model with tests"
```

### 3.6 Step 4: Module 2, `repository.py` with tests

**Goal:** an in-memory store that adds, finds by register number, and lists students.

**In AI Studio:** paste the prompt in the same chat, then copy the code into `repository.py` and `tests/test_repository.py`.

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
| Google AI Studio | | | | | | |

### 3.11 If something goes wrong

| Problem | What to do |
|---|---|
| The tool writes all modules at once | Undo or discard the changes, then repeat the stage prompt with "Implement only <file>" |
| Tests fail | Paste the error and say: `Fix only the failing test or the module it tests. Do not change other files.` |
| The tool adds extra features | Say: `Remove that. It is outside the requirements.` |
| A grade is wrong at a boundary | Point to the row in the table in Step 3 and ask it to fix and re-run the tests |
| `pytest` is not found | Run `pip install pytest`, then use `python -m pytest` |
| Imports fail in tests | Run `python -m pytest` from the project root folder |
| The model forgets the earlier code | Paste the current content of the file the new stage depends on, then repeat the prompt |
| The answer rewrites old files | Say: `Give me only the new file. Do not repeat the old ones.` |

## 4. Try it: hands-on exercise

- [ ] Sign in with a Google account
- [ ] Run a prompt in the Playground
- [ ] Change the system instructions and compare results
- [ ] Generate a small app in Build
- [ ] Click Get code and read it
- [ ] Create an API key and store it safely
- [ ] Check your rate limits in AI Studio

**Prompts to reuse**

```
You are a senior code reviewer. Review this function and list bugs, then suggest a fix.
Build a single-page app that <describe it>. Keep it to one file.
Explain this code to a beginner, then give three practice exercises.
Convert this Python function to JavaScript and keep the behavior identical.
```

**Check yourself:** generated apps may have bugs or insecure defaults. Read the code before deploying.

## 5. Free vs paid plans and limitations

Checked Dec 2026 against Google's pricing and rate limit pages. Exact prices vary by model, so see the pricing page for current per-token rates.

**Free trial:** AI Studio itself is free. Google's pricing page says AI Studio usage is free in all available countries. The **Gemini API free tier** is a separate free allowance with lower rate limits, meant for testing.

| Tier | Cost | What you get | Main limitations |
|---|---|---|---|
| **Free** | $0 | Access to certain models in AI Studio and the Gemini API up to free-tier rate limits | Lower rate limits, preview models are more restricted, and free-tier content may be used to improve Google's products |
| **Paid (Tier 1 and up)** | Per token, billed through a linked billing account | Higher rate limits, context caching, batch API (50 percent lower cost), content not used to improve products | You must set up billing; tiers rise with spend and account age |

**Other things to know**
- **Rate limits:** measured as requests per minute, tokens per minute and requests per day. They apply per project, not per key, and the daily count resets at midnight Pacific time.
- **Upgrading:** to move from Free to a paid tier you first set up billing in AI Studio. Tier upgrades from Free to Tier 1 usually take effect instantly.
- **Spend caps:** paid tiers also have spend-based limits evaluated on a rolling window to prevent surprise charges.
- **Privacy:** on the free tier your prompts may be used to improve Google's products. Do not use private code or data there.

**Budget tip:** use the free tier to learn and prototype. Move to paid only when you need higher limits or privacy for real data.
