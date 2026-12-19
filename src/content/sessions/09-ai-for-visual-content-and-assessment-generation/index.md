---
title: "AI for Visual Content and Assessment Generation"
order: 9
summary: "Create diagrams and visuals for lectures, and draft question banks aligned to outcomes, with human review."
objectives:
  - "By the end you can produce a lecture diagram from a text description using a text-to-diagram or image tool."
  - "By the end you can draft a set of questions mapped to learning outcomes and difficulty levels."
  - "By the end you can review AI-generated questions for correctness, fairness and clarity."
topics:
  - "AI visual content creation"
  - "Assessment and question generation"
hands_on: true
speaker: resource-person-2
prerequisites: ["2", "3"]
---

## Two jobs, one habit

AI can draft **visuals** and **questions** in minutes. The habit that makes it safe: **you review everything before students see it.**

## Visual content

Three routes, from most to least reliable for teaching:

1. **Diagrams from text (best for accuracy).** Ask the model to write diagram code, such as Mermaid, and render it. The diagram stays editable and exact. Mermaid is a text-based diagramming language.
2. **Whiteboard-style sketches.** Tools like Excalidraw let you draw simply; AI can give you a layout idea.
3. **Image generation (illustrations).** Good for mood and cover pictures. Weak at labels and accurate scientific diagrams, since text inside generated images is often garbled. Check licence and your institution's rules before reuse.

> [!NOTE] For anything with labels, equations or data, prefer route 1 and check every label.

## Assessment generation

Good questions start from **outcomes**, not from topics. A common scale for thinking levels is Bloom's taxonomy (remember, understand, apply, analyse, evaluate, create); see the Vanderbilt guide in the resources.

A solid workflow:

1. Paste your **outcomes** and **syllabus extract**.
2. Say the **mix**: how many questions per level and type (MCQ, short answer, case).
3. Ask for an **answer key with marking points**.
4. **Review:** is the key correct? Is there one best answer? Is any option a trick?
5. **Pilot** with a colleague.

Review checklist for each question: correct answer verified; clear wording; no hidden clue; matches the outcome; suitable difficulty; not a copy of a known public question; fair for all students.

## Hands-on activity (about 25 minutes)

Use your own Unit 3 outcomes.

### Part A: A lecture diagram

Prompt:

```text
Create a Mermaid flowchart for the process: [describe a process from your Unit 3, 6 to 8 steps]. Use short labels, top-to-bottom layout. Return only the Mermaid code in a code block.
```

Paste the code into the Mermaid live editor (link in resources) and check each box. Fix one label by hand.

### Part B: A mini question bank

Prompt:

```text
You are an assessment designer for [course], third year.
Outcomes:
1. [outcome]
2. [outcome]
Topic extract: [paste 150 to 250 words of your notes]
Create 6 questions: 2 MCQ (4 options, mark the correct one), 2 short-answer, 2 case-based.
Map each question to an outcome and a Bloom level.
For each give an answer key with 2 to 3 marking points.
Use only the topic extract. If it is not enough to write a good question, say so.
```

### Part C: Review it

1. Verify every answer yourself.
2. Ask the tool: `Find any question with more than one defensible answer, or an ambiguous word.`
3. Rewrite one weak question and note what was wrong.

### Part D: Make it fair

Ask: `Rewrite question 2 in simpler English without changing difficulty.` Compare.

## Take-away

AI gives you a draft question bank; you provide the validity.

## More detail: tools, prompts and scenarios

*The material below adds tool lists, prompt patterns and department scenarios.*

- **Audience:** Engineering college faculty (Computer Science, Electronics, Science, Humanities)
- **Duration:** 2 hours (about 30 min concept and demo, 75 min hands-on, 15 min review)
- **Level:** Beginner. No coding needed.
- **Prepared:** 19 December 2026

### Brief

Faculty spend many hours making diagrams, slides, infographics, question papers and quizzes. In this session you will use generative AI tools to make the first draft of these in minutes. Your job as a teacher stays the same: check the content for accuracy, fix errors, and make it fit your course outcomes.

The session has two parts:

1. **Visual content:** images, diagrams, flowcharts, infographics and slide visuals for teaching.
2. **Assessment generation:** quiz questions, question banks, rubrics and answer keys, aligned to Bloom's levels.

> **Key message:** Generative AI gives a fast first draft. It can make wrong facts, wrong numbers and wrong diagrams. Always verify before you use anything in class or in an exam.

### Handout learning objectives

By the end of this session, you will be able to:

1. Write a clear prompt for an image, diagram or infographic that suits your subject.
2. Choose the right type of generative AI tool for the job (image, diagram, infographic, slides, quiz).
3. Generate a flowchart or block diagram from plain text.
4. Generate MCQs, short-answer questions, numerical problems and case questions from your own syllabus or notes.
5. Map generated questions to Bloom's levels and course outcomes (COs).
6. Create a marking rubric and answer key, and check them for errors.
7. Apply a simple checklist for accuracy, bias, copyright and student data privacy.

### Topics covered

| # | Topic | What you will learn |
|---|-------|---------------------|
| 1 | Where generative AI helps in teaching | Which tasks suit AI and which do not |
| 2 | Prompting for images | Subject, style, labels, background, size |
| 3 | Text to diagram | Flowcharts, block diagrams, mind maps, timelines |
| 4 | Infographics and visual explainers | Turn a topic or notes into a one-page visual |
| 5 | Slide visuals | Prompt-to-deck tools and how to edit the result |
| 6 | Limits of AI visuals | Wrong labels, garbled text, wrong circuit symbols |
| 7 | Assessment generation basics | Prompt structure for MCQ, short answer, numericals, case questions |
| 8 | Bloom's taxonomy and CO mapping | Ask AI to tag each question by level and outcome |
| 9 | Rubrics and answer keys | Build rubrics for lab reports, projects and essays |
| 10 | Quality, ethics and privacy | Fact check, bias check, citations, what not to upload |

### Tool suggestions (generative AI tools only)

All links go to official sites. **Free plans, limits and prices change often and can differ by country.** Check each tool's own pricing page before you rely on it. This handout gives no prices or credit counts because they were not verified. Whether a given AI feature is on the free plan is **unverified** until you check the tool's pricing page.

#### General AI assistants (text, questions, rubrics, diagram code)

| Tool | Best for | Link |
|------|----------|------|
| Claude | Question banks, rubrics, diagram code, explanations | https://claude.ai |
| ChatGPT | Question banks, image generation, drafting | https://chatgpt.com |
| Google Gemini | Quizzes, image generation, Google Workspace | https://gemini.google.com |
| Microsoft Copilot | Drafting, image generation, Microsoft 365 | https://copilot.microsoft.com |

#### Image creation

| Tool | Best for | Link |
|------|----------|------|
| Adobe Firefly | Clean illustrations and graphics | https://firefly.adobe.com |
| Ideogram | Images that contain text (posters, title cards) | https://ideogram.ai |
| Leonardo AI | Illustration styles, concept art | https://leonardo.ai |
| Canva Magic Media | AI image plus layout in one place | https://www.canva.com |
| Microsoft Designer | AI posters and images | https://designer.microsoft.com |

#### Text-to-diagram and flowcharts

| Tool | Best for | Link |
|------|----------|------|
| Claude / ChatGPT / Gemini | Describe a process in words; get a flowchart (Mermaid code or SVG) | see General AI assistants |
| Mermaid Chart (AI features) | AI-assisted flowcharts, sequence and ER diagrams | https://www.mermaidchart.com |
| Eraser (DiagramGPT) | Architecture and flow diagrams from text | https://www.eraser.io |
| Lucidchart (AI diagram generation) | Flowcharts and org charts from a prompt | https://www.lucidchart.com |
| Miro (Miro AI) | Mind maps and boards from a prompt | https://miro.com |
| Whimsical (AI) | Flowcharts and mind maps from a prompt | https://whimsical.com |

#### Infographics and visual explainers

| Tool | Best for | Link |
|------|----------|------|
| Napkin AI | Paste text, get a diagram or infographic | https://www.napkin.ai |
| Canva Magic Studio | Infographic templates with AI generation | https://www.canva.com |
| Piktochart AI | Infographics and posters from a prompt | https://piktochart.com |
| Visme AI | Infographics, charts, presentations | https://www.visme.co |

#### Slides

| Tool | Best for | Link |
|------|----------|------|
| Gamma | Prompt to deck | https://gamma.app |
| Canva Magic Design for Presentations | Prompt to template-based deck | https://www.canva.com/presentations |
| Gemini in Google Slides | Decks inside Google Workspace | https://workspace.google.com/products/slides |
| Copilot in PowerPoint | Decks inside Microsoft 365 | https://www.microsoft.com/microsoft-365/powerpoint |

#### Assessment and quiz generation

| Tool | Best for | Link |
|------|----------|------|
| Claude / ChatGPT / Gemini | Full question banks with keys, Bloom's tags and rubrics | see General AI assistants |
| Quizizz (AI quiz generator) | Quiz from a topic or document | https://quizizz.com |
| Kahoot! (AI quiz generator) | Live class quiz from a topic or document | https://kahoot.com |
| MagicSchool | Teacher AI tools: quizzes, rubrics, lesson plans | https://www.magicschool.ai |
| Diffit | Reading material and questions at different levels | https://web.diffit.me |
| Conker | AI quiz generation for teachers | https://conker.ai |

> **Note:** Tools without generative AI (for example plain simulators and graphing tools) are left out of this list on purpose. You still need to check technical answers yourself, with a calculator, your textbook or your own lab knowledge.

### Prompt patterns to use

#### Image prompt pattern
```
Create a [type: diagram / illustration / poster] showing [topic].
Style: [flat, clean, white background, high contrast].
Include labels: [list of exact labels].
Audience: [second-year B.Tech students].
No extra text and no logos.
```

#### Diagram prompt pattern
```
Draw a flowchart of [process].
Use short node names. Use top-to-bottom direction.
Show decision points as diamonds.
Give it as Mermaid code and render it if you can.
```

#### Question generation pattern
```
Act as a [subject] lecturer. Using the notes below, write [N] questions.
Course outcome: [CO text]. Bloom's level: [Apply].
Format: [MCQ with 4 options / numerical / short answer].
For each question give: the answer, a 2-line explanation, the Bloom's level, and the marks.
Notes: [paste your syllabus or notes here]
```

#### Rubric pattern
```
Create a rubric for [assignment] with 4 criteria and 4 performance levels.
Total marks: [N]. Use simple words. Show it as a table.
```

### Department scenarios (hands-on)

- **Format:** Individual or pairs. Pick the scenario closest to your department. Each scenario has a visual task and an assessment task.
- **Time:** 75 minutes (5 min setup, 30 min visual task, 30 min assessment task, 10 min peer check).

#### Scenario A: Computer Science (Data Structures and Algorithms)

**Context:** You teach second-year B.Tech CS. Topics: **Binary Search Tree (insertion and deletion)** and **Big-O of sorting algorithms**.

**Visual task (30 min)**
1. In Claude, ChatGPT or Gemini, ask for a flowchart of "BST insertion of a key". Fix any wrong branch (for example, left versus right).
2. In Napkin AI or Canva Magic Studio, make a one-page infographic comparing Bubble, Merge and Quick Sort: time complexity, space, stable or not.
3. Check every complexity value against your textbook.

**Assessment task (30 min)**
1. Ask the AI for 10 questions on BST: 4 MCQs (Remember/Understand), 3 code-trace questions (Apply), 2 short answer (Analyze), 1 design question (Create).
2. Ask for the answer key and a 2-line explanation for each.
3. Use Quizizz AI or Kahoot AI to turn the same topic into a live quiz. Compare it with your own set.
4. Find at least 2 errors or weak options in the AI output and fix them.

**Deliverables:** 1 flowchart, 1 infographic, 1 quiz of 10 questions with key.

#### Scenario B: Electronics (Analog Circuits and Digital Electronics)

**Context:** You teach second-year ECE. Topics: **RC low-pass filter** and **Op-amp inverting amplifier**.

**Visual task (30 min)**
1. Ask Claude or ChatGPT for a **block diagram** of the signal chain: Input, RC filter, Op-amp stage, Output.
2. Ask the AI to draw the RC circuit as a simple schematic (SVG or text). Check every symbol and connection yourself.
3. Ask an image tool (Firefly or Ideogram) for a cover image for the unit, then ask it for a schematic. Compare the two. Write one line on what it gets wrong.
4. Use Napkin AI or Canva to make a one-page "Cut-off frequency" explainer. Check the formula yourself: f_c = 1 / (2πRC).

**Assessment task (30 min)**
1. Ask the AI for 8 numerical questions with changed values of R, C and gain. Ask for answers with steps.
2. **Recalculate at least 3 answers with a calculator.** Mark any wrong ones.
3. Ask for 2 conceptual questions: "What happens to the cut-off frequency if C is doubled?" and "Why is the gain negative?"
4. Ask for a rubric for a lab report on this experiment (setup, observation table, graph, result and inference).

**Deliverables:** 1 block diagram, 1 checked schematic, 1 explainer, 10 questions with checked answers, 1 lab rubric.

#### Scenario C: Science (Physics, Chemistry, Biology, Mathematics)

**Context:** You teach first-year B.Tech Engineering Physics or Chemistry. Pick one topic: **Interference of light (Young's double slit)**, **Galvanic cell**, or **Photosynthesis**.

**Visual task (30 min)**
1. Ask for a labelled concept diagram in Napkin AI or Canva Magic Studio.
2. Make a one-page visual summary: definition, formula, diagram, 2 real-life uses.
3. Check labels, units and symbols against your textbook.

**Assessment task (30 min)**
1. Ask the AI for a 12-question set: 5 MCQs, 4 numericals, 2 short answers, 1 assertion-reason question.
2. Ask it to tag each question with difficulty (easy, medium, hard) and Bloom's level.
3. Ask for three **distractors** for each MCQ based on common student mistakes. Check that they are believable but wrong.
4. Ask MagicSchool or Quizizz AI to build the same set as a quiz. Compare quality.

**Deliverables:** 1 summary visual, 1 quiz with tags and key.

#### Scenario D: Humanities (English, Communication Skills, Social Science, Management)

**Context:** You teach Professional Communication or a humanities elective to engineering students. Pick one topic: **Writing a technical report**, **The Indian freedom movement (timeline)**, or **Ethics in engineering**.

**Visual task (30 min)**
1. Ask the AI for a timeline or mind map (Claude, Miro AI or Whimsical AI).
2. Make a poster or infographic in Canva Magic Studio: key dates or key concepts, one summary line each.
3. Check every date, name and event against a reliable source. AI often mixes up dates.
4. Ask for an alternate text description of the image so it is accessible to all students.

**Assessment task (30 min)**
1. Give the AI a short passage you wrote or a public-domain text. Ask for 6 comprehension questions: 2 literal, 2 inferential, 2 critical.
2. Ask for 2 case-based questions, for example "A team member copies code without credit. What should the engineer do?"
3. Ask for a 4-level rubric for a 500-word essay: content, structure, language, evidence.
4. Ask the AI to review your rubric for bias and unclear words.

**Deliverables:** 1 timeline or mind map, 1 poster, 8 questions, 1 essay rubric.

#### Common wrap-up (all scenarios, 10 minutes)

Swap your outputs with a partner. Use the checklist below and write one improvement for each other.

| Check | Pass? |
|-------|-------|
| Facts, formulas, dates and units are correct | |
| Every numerical answer was recalculated | |
| Diagram labels are spelled correctly and match the topic | |
| Each MCQ has exactly one correct answer | |
| Questions match the CO and the Bloom's level | |
| No copyrighted text or image copied without permission | |
| No student names, marks or personal data were uploaded | |
| Language is clear for non-native English readers | |

### Common problems and how to handle them

| Problem | What to do |
|---------|------------|
| AI draws wrong circuit symbols or garbled text in images | Use AI for style and layout only. Check every label by hand, or ask for a simple SVG or Mermaid version and review it line by line. |
| Wrong numerical answers | Always recalculate. Ask the AI to "show every step" so errors are easy to spot. |
| MCQs with two correct options | Ask the AI to "double-check that only one option is correct", then verify yourself. |
| Questions too easy or too repetitive | Give the Bloom's level and ask for "different sub-topics for each question". |
| Made-up references or facts | Do not trust citation lists from AI. Verify each one. |
| Free plan limit reached | Try another tool from the same list, or wait for the limit to reset. |

### Responsible use

1. **Verify before you use.** You remain responsible for every question and every figure.
2. **Do not upload student data.** No names, roll numbers, marks or answer scripts.
3. **Do not upload unpublished exam papers** to any AI tool unless your institution allows it.
4. **Check copyright.** Do not paste a full textbook chapter. Use your own notes or open material.
5. **Check each tool's terms** for commercial or institutional use.
6. **Disclose AI use** where your institution requires it.
7. **Keep an original question bank.** Rotate and change AI questions.

### Take-home task

Within one week:

1. Pick one unit from your next course.
2. Create 1 diagram, 1 infographic or slide visual, and a 10-question quiz with key.
3. Verify them with the checklist in Department scenarios.
4. Use them in class, and note what students said.

### Sources and assumptions

- Links point to each tool's official site. Names, AI features and free-plan terms were **not** checked against official pricing pages for this handout, so treat any such detail as **unverified**.
- Bloom's levels used: Remember, Understand, Apply, Analyze, Evaluate, Create (revised taxonomy).

**Assumptions**

- The audience is faculty in Indian engineering colleges.
- Participants have a laptop and a free Google or Microsoft account.
- For a 90-minute slot, do only the visual task or only the assessment task.
