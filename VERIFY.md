# Items to verify before publishing

Everything marked `[VERIFY]` in the content (shown as a yellow tag on the site) was **not** confirmed in depth.
Also: all placeholders in `[square brackets]` (people, emails, phone, venue, map, logos, site URL) must be replaced.
Run `npm run check` to count the markers, and `npm run check -- --online` to test every external link.

## What was verified (15 Dec 2026)

- Every external URL in the seed content returned HTTP 200 from a script (some sites block bots; open them by hand once).
- Ollama, OpenCode (`anomalyco/opencode`), OpenClaw, Hermes Agent (`NousResearch/hermes-agent`) and OpenHands repositories exist and their README install/quickstart text was read.
- "Lost in the Middle" (Liu et al.): arXiv 2307.03172 title, authors and abstract read; TACL 2024 page loads.
- LM Studio hardware note (16 GB+ RAM recommended; 8 GB Macs only with small models; Windows needs AVX2): read from LM Studio's system requirements page.
- Course titles and short descriptions on `/courses`: read from each provider's page. Level and duration are shown only when the provider's page states them.

## Open items

| Where | What to check | Why |
|---|---|---|
| Session 5, Prerequisites | Ollama's own hardware requirements and disk space; the example model `llama3.2` and its size | Only the LM Studio requirements were read; the model exists in the Ollama library listing, size not read |
| Session 5, 7, 11 | Install steps for Ollama, Claude Code, OpenCode, OpenHands, OpenClaw: re-read the official page the day before | These tools change often; commands in the notes are limited to Ollama basics |
| Session 7 | Claude Code access/plan requirements; OpenCode provider list and local-model support | Access and plans change |
| Session 7 | Features of the AI editor your participants use | Editor features change per release |
| Session 8 | Elicit and NotebookLM availability, free limits, privacy terms | Not read in detail |
| Session 9 | Mermaid live editor still renders pasted code; terms of any image tool | Not tested end to end |
| Session 6 | Any leaderboard or licence you quote | No model names, prices or numbers are stated as fact in the seed text |
| Session 10 | NotebookLM privacy and file limits | Not read in detail |
| Session 11 | "Hermes": confirm it means Nous Research's Hermes Agent, not a model family | Name is ambiguous in the syllabus |
| Session 11 | OpenClaw, OpenHands, Zapier descriptions; Zapier free-plan limits and the exact menu names in the Zap editor | Descriptions come from README/landing text only; Zapier UI not opened |
| Session 3 | Context window sizes for the model you use | No numbers are given in the text |
| Prerequisites | Node.js is only needed for optional tooling | Confirm against the OpenCode install page |
| Courses | Prices, current level and duration of each course | Not stated on the site; confirm on provider pages |
| Whole site | Logos, people, venue, dates, contact details | Placeholders |

## Not included on purpose

- Google Skills (Cloud Skills Boost) path: the page returned 403 to a script, so it was left out.
- LMArena and a Zapier blog link: not reachable by script, so left out.
