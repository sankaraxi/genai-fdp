---
title: "Semantic Scholar"
session_label: "Research tools"
---

Site: https://www.semanticscholar.org

> Semantic Scholar is a free, AI-powered academic search and discovery tool used to find, skim, and track scientific papers across more than 200 million indexed record.

### 1. Setup / Login

1. Open **https://www.semanticscholar.org**.
2. You can **search without an account**.
3. To save papers, set up alerts or get a personalized feed, click **Sign in** and use Google, ORCID or email.
4. Optional: claim your **author page** if you have published papers.

**Tips**
- Create a library and organize papers into folders as you search.
- Developers can request a free API key at https://www.semanticscholar.org/product/api (see section 5).

#### Screenshots

**Home page**

![Semantic Scholar home page](../images/semantic-scholar-home.jpg)

*Semantic Scholar home page with the paper search box and Sign In / Create Free Account buttons.*

**Login page**

![Semantic Scholar login page](../images/semantic-scholar-login.jpg)

*Semantic Scholar sign-in dialog: institution, Google, Facebook or Twitter sign-in, or email and password.*

*Screenshots taken Dec 2026. The layout may change.*

### 2. What the tool is

Semantic Scholar is a **free, AI-powered academic search engine** from the Allen Institute for AI. It indexes more than 200 million papers and focuses on helping you judge quickly whether a paper is worth reading.

Main features:

- **Search with filters:** field of study, year, venue, open-access PDF.
- **TLDR summaries:** one-sentence AI summaries on selected papers.
- **Citation context and intent:** shows how a paper is cited (background, methods, results).
- **Semantic Reader:** an augmented PDF reader with skimming highlights and reference cards in the margin (availability is limited to some papers).
- **Research feeds and alerts:** recommended papers and email alerts based on your library.
- **Author pages:** publication lists and metrics.
- **API and datasets** for developers.

**Best for:** free discovery, checking citations, and deciding what to read before using a deeper tool such as SciSpace or NotebookLM.

### 3. Demo: find and triage papers

**Goal:** build a reading list in 10 minutes.

1. Search a topic, for example: "transformer models for protein structure prediction".
2. Use filters: **Year**, **Field of study**, and **Has PDF**.
3. Read the **TLDR** under each result to triage quickly.
4. Click a promising paper to open its page.
5. Check the **citations** and **references** tabs. Look at citation intent (methods, background, results) to see how others use it.
6. Click **Save** to add it to your library and choose a folder.
7. Open the **Semantic Reader** (if available) to skim with highlights.
8. Use **Create alert** on your topic to get new papers by email.
9. Export citations (for example BibTeX) for your reference manager.

### 4. Try it: hands-on exercise

- [ ] Search one topic from your field
- [ ] Apply two filters
- [ ] Read 5 TLDRs and pick 3 papers
- [ ] Open the citations of one paper and look at citation intent
- [ ] Save the 3 papers into a folder called "Reading list"
- [ ] Create an alert for the topic
- [ ] Export one citation

**Search tips**

```
Use specific phrases in quotes: "graph neural network" drug discovery
Filter by year to find the latest work.
Start from one strong paper and follow its citations and references.
Check the author's page for related work by the same group.
```

**Check yourself:** TLDRs are machine-generated and cover only selected fields. Read the abstract and the paper before relying on a summary.

### 5. Free vs paid plans and limitations

Checked Dec 2026.

**Free trial:** not needed. Semantic Scholar is **free**, and the main tools (search, TLDRs, Semantic Reader, feeds, alerts) have no paid tier.

| Feature | Cost | Limitations |
|---|---|---|
| Web search, library, alerts, feeds | Free | Account needed to save and for alerts |
| TLDR summaries | Free | Only on selected papers and fields |
| Semantic Reader | Free | Beta; works for some papers only (often arXiv or English-language computer science) |
| API without a key | Free | Shared rate limit, so you can see "Too many requests" errors |
| API with a free key | Free (request via the API page) | Dedicated allowance, for example about 1 request per second |
| Datasets | Free | For developers; license terms apply |

**Other things to know**
- **Full text:** Semantic Scholar is a discovery tool. Some papers have no free full text, so you may need your institution's access.
- **Coverage varies:** AI features are uneven across fields.
- **API rules:** the API license says you must not try to exceed or get around rate limits.

**Budget tip:** use Semantic Scholar first for free discovery and triage, then take your shortlist to SciSpace or NotebookLM.
