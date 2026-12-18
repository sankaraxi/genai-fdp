---
title: "Zapier"
---
**Zapier is an online tool that connects apps and makes them work together automatically with no coding.**

- Connects thousands of apps, such as Google Forms, Gmail, Sheets and Slack
- Has built-in AI that can write and check text
- Runs in the cloud, so it works even when your laptop is off


> Think of Zapier as a digital assistant that copies, sends and updates information between apps, so people don't have to.

### Zapier in more detail

**Zapier is a cloud-based, no-code automation platform.** It links the web apps you already use, so that when something happens in one app, Zapier automatically does tasks in other apps.

Each automation is called a **Zap**. You build it once in a point-and-click editor, and it keeps running on its own, around the clock.

---

## How to set up and log in to Zapier

### 🔗 Useful links

| What | Link |
|---|---|
| Create a free account | [zapier.com/sign-up](https://zapier.com/sign-up) |
| Log in | [zapier.com/app/login](https://zapier.com/app/login) |
| Plans and prices | [zapier.com/pricing](https://zapier.com/pricing) |
| Help centre | [help.zapier.com](https://help.zapier.com) |

### Step 1: Create an account
1. Open **[zapier.com/sign-up](https://zapier.com/sign-up)**
2. Choose **Continue with Google** (easiest if you use Google Forms), **Microsoft**, or sign up with an email and password
3. Answer the short welcome questions (your role and the apps you use)
4. You land on the **Zapier dashboard**

### Step 2: Log in next time
1. Open **[zapier.com/app/login](https://zapier.com/app/login)**
2. Sign in the **same way** you signed up (for example **Continue with Google**)

### Step 3: Connect your apps
1. When you add a Google Forms step, Zapier asks you to **Sign in to Google Forms**
2. Pick your Google account and click **Allow**, so Zapier can read form responses and edit forms
3. The account is saved as a **Connection**, so you only do this once for each app.

> Zapier never sees your Google password. Google gives it a secure access key, which you can remove at any time.

### Step 4: Build the quiz flow
1. On the dashboard, click **+ Create → Zaps**
2. **Trigger:** choose **Google Forms → New Form Response** and select the staff request form
3. **Filter:** add **Filter by Zapier** and check that the topic is filled in and the question count is a number above 0
4. **AI:** add **AI by Zapier** and write the prompt (topic, number of questions, difficulty)
5. **Filter:** add a second filter that checks the AI returned questions
6. **Actions:** add the **Google Forms** steps that read the exam form and replace its questions
7. Click **Test** on each step, then **Publish** to turn the Zap on

### Step 5: Check that it works
1. Submit the staff request form once
2. Open **Zap history** in Zapier to see whether the run **succeeded, stopped or failed**
3. Open the exam form and check the new questions

> Some features, such as multi-step Zaps, filters or AI steps, may need a paid plan or a free trial. Check [zapier.com/pricing](https://zapier.com/pricing) for what your plan includes.

### Key Zapier Terms

| Zapier Terms | Meaning |
|---|---|
| **Zap** | One complete automation: a trigger plus one or more actions |
| **Multi-step Zap** | A Zap with several actions in a row, like our quiz flow |
| **Task** | One action a Zap completes. Plans are priced by tasks per month |
| **Connection** | Your saved login to an app, such as Gmail, so Zapier can act for you |
| **Zap editor** | The point-and-click screen where you build and test a Zap |
| **Zap history** | A log of every run, showing what worked and what failed |


### Real-life Zapier examples

| Area | When this happens… | …Zapier does this |
|---|---|---|
| Office | An email with an attachment arrives in **Gmail** | Saves the file to **Google Drive** |
| Customers | Someone fills a **Google Form** | Sends a thank-you email from **Gmail** |
| Meetings | A meeting is coming up in **Google Calendar** | Posts a reminder in **Slack** |
| Marketing | A new lead comes from a **Facebook** ad | Adds it to a **Google Sheet** |
| Projects | A **Trello** card moves to "Done" | Emails the team from **Gmail** |
| Reports | It is Monday at 9 AM (**Schedule by Zapier**) | Sends a weekly report email |

### Ideas 

| When this happen | Zapier does this |
|---|---|
| A student fills the registration form | Sends a welcome email and adds a row to the student sheet |
| Someone signs up for an event | Sends a calendar invite and a reminder email |
| An assignment is submitted | Saves the file to the right Drive folder |
| Staff fill the exam request form | Puts AI-written questions into Google Forms |



---

##  Zapier's four building blocks

| Block | What it does | In our flow |
|---|---|---|
| **Trigger** | The event that starts the workflow | A new Google Form response |
| **Action** | A task Zapier does for you | Read and update the exam form |
| **Filter** | A checkpoint: the workflow continues only if the rule is true | Check the input and check the AI's answer |
| **AI by Zapier** | Sends text to an AI model and gets an answer back | Writes the questions |

---
## Now Let's see the problem

Setting exam questions by hand takes too long.

| Problem | What it means |
|---|---|
| **Slow** | Staff spend hours writing questions by hand |
| **Always different** | Every class needs a new topic and a different number of questions |
| **Repetitive** | Each question is typed into Google Forms manually |

**Goal:** staff fill in one form, and the exam questions are created automatically.

---

> Staff fill in **one Google Form**. **AI writes the questions**. The **exam form is updated automatically**.
##  Our flow in five steps
<img src="https://res.cloudinary.com/e662l0b4/image/upload/f_auto,q_auto/flow_five_steps" alt="Flow Five Steps" width="600">
 

| Step | What happens |
|---|---|
| **1. Staff fill form** | They enter the topic and the number of questions |
| **2. Check input** | Is the topic filled in? Is the question count valid? |
| **3. AI writes questions** | AI by Zapier generates the questions |
| **4. Check AI answer** | Did the AI return complete questions? |
| **5. Update exam form** | The old questions are replaced with the new ones |

---

## The real workflow in Zapier

The workflow as built in the Zapier editor, from top to bottom:

1. **Google Forms:** starts when staff submit a request
2. **Filter:** are the topic and question count valid? If not, the **workflow stops early**
3. **AI by Zapier ("Generate Questions"):** generates the questions
4. **Filter:** did the AI return complete questions? If not, the **workflow fails**
5. **Google Forms ("Read Existing Form Questions"):** reads the questions already in the exam form
6. **Google Forms ("Replace Questions In Form"):** replaces them with the new questions
7. **Workflow ends successfully**


Let's see the workflow
---
```
Staff request form  ──►  AI writes questions  ──►  Exam form ready
```



---

## Example: from request to quiz

**Staff submit the request form:**

| Field | Answer |
|---|---|
| Subject | Python |
| Topic | Data types |
| Number of questions | 5 |
| Difficulty level | Easy |

**Zapier + AI**

**The exam form now contains questions like this one:**

> **Q1. Which of the following data types in Python is immutable?**
> - ◯ list
> - ◯ dict
> - ◯ set
> - ● **tuple** ✓ *correct answer*
>
> *+ 4 more questions*

---

## Built-in safety checks

| Check | Outcome | What happens |
|---|---|---|
| **Check 1: input** |  **Stops early** | If the topic is missing or the question count is not valid, the workflow stops and the AI step never runs |
| **Check 2: AI answer** |  **Workflow failed** | If the AI's answer is empty or incomplete, the exam form is not touched |
| **All checks passed** |  **Ends successfully** | The new questions replace the old ones in the exam form |

---

##  Why it helps staff

- **Saves time:** questions are ready without typing
- **Reusable:** works for any topic and any number of questions
- **No coding:** built and changed in Zapier's editor
- **Familiar tools:** staff keep using Google Forms

> *Staff spend their time reviewing questions, not typing them.*


---
