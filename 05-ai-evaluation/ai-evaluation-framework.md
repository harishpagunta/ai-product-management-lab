# AI Evaluation Framework: From a Weekly Scorecard to Evals That Gate Releases

> Generic scores like "helpfulness 4/5" measure what's easy to measure, not what actually breaks — useful evals start from reading real failures, turn each recurring failure into a pass/fail check, and run those checks before a change ships, not a week after.

*Scenario: Staylane, a fictional global marketplace where guests book short-term stays from hosts. Illustrative, not based on any employer's data; real public figures are cited in [data sources](../data-sources.md).*

## 1. Problem

Day 10's weekly scorecard gave Staylane's support-ticket-drafting assistant its first trend line, and it was built on purpose as a bridge to this day. Three gaps remain:

- **It only measures retrieval.** Precision, recall, and groundedness say whether the right policy came back and whether the draft cites it — not whether the draft applied the right credit tier, answered the guest's actual question, or used a tone that won't escalate an angry guest.
- **It measures after the fact.** A prompt tweak, a model swap, or a reranker change ships first and gets scored a week later. The team has no way to know a change made things worse *before* reps see it.
- **A low number doesn't say what to fix.** "Groundedness dropped" routes to the Day 10 taxonomy, but most of the drafting failures reps actually complain about don't fit any of the three metrics at all.

## 2. Product decision

| Option | Why not / why chosen |
|---|---|
| Adopt generic off-the-shelf metrics (helpfulness, relevance, coherence on a 1-5 scale, model-scored) | Cheap and instant, but the scale is chosen before anyone has looked at what fails — scores move without telling the team which fix to make |
| Human review of every draft before each release | Accurate, but doesn't scale, and ties every prompt change to a reviewer's calendar — the team stops making small improvements |
| **Error-analysis-first framework: read real failures, turn each recurring failure mode into a binary pass/fail check, run the checks offline on a versioned test set before every change and online on sampled production traffic after** | Measures what actually goes wrong for Staylane, gives a release gate, and keeps humans where judgment is needed instead of everywhere |

This is the path a real team took. Hamel Husain describes how Rechat's assistant, Lucy, improved quickly with prompt engineering until "as Lucy's surface area expanded, the performance of the AI plateaued", and fixing one failure kept surfacing another, a "game of whack-a-mole". The way out was three levels of evaluation: unit tests, model and human evaluation of real traces, and A/B tests, each costlier than the last, plus the rule that "you must remove all friction from the process of looking at data" ([Hamel Husain, Your AI Product Needs Evals, Mar 29, 2024](https://hamel.dev/blog/posts/evals/)). Staylane's code checks, calibrated judge and online evals map onto those three levels.

Chosen: the third option. It absorbs the Day 10 scorecard rather than replacing it — the golden query set becomes the seed of the offline test set, the three retrieval metrics become three of the checks, and the weekly sample becomes the online layer.

## 3. How the system works

**Step 1 — Error analysis.** A reviewer reads about 100 real drafts (a Staylane starting sample, enough for recurring failures to show up more than once, then extended until new notes stop producing new categories) and writes a short free-text note on anything wrong with each one, without a rubric. The notes are then grouped into categories. The categories decide what gets measured — not a list chosen in advance. Illustratively, Staylane's grouping surfaces five recurring failures: an old cancellation policy version cited, right policy but wrong refund or credit tier applied, the guest's actual question left unanswered, tone that reads as dismissive to an upset guest, and malformed structured output (the Day 6 schema).

**Step 2 — One binary check per failure mode.** Each category becomes a pass/fail check with a written definition and a few examples of each outcome. Binary on purpose: Day 10 already showed two reviewers drifting apart on a scale, and "did it apply the right credit tier, yes or no" is far easier to agree on than "rate policy correctness 1-5."

| Check | Type | Failure mode it catches |
|---|---|---|
| Draft matches the Day 6 schema; confidence flag present | Code | Malformed output |
| Credit amount falls inside the policy table's tier for this ticket | Code | Wrong credit tier |
| Every cited link opens and is the current policy version | Code | Wrong / stale policy |
| Claims in the draft trace to the cited chunk | LLM judge, calibrated | Grounded-but-wrong generation |
| Draft answers the question the guest or host actually asked | LLM judge, calibrated | Question left unanswered |
| Tone is appropriate for the guest's stated frustration | Human | Dismissive tone |
| Draft reveals nothing from a source the requester can't see | Code + human audit | Permission leak (Day 9) |

Code checks come first wherever the rule is mechanical — they're cheap, fast, and never drift. An LLM judge is used only after it's calibrated: the same items are labelled by a human and by the judge, agreement is measured, and the judge is re-checked whenever its prompt or model changes. Husain adds that raw agreement can mislead when most items pass, so the judge's precision and recall on failures are tracked separately ([Hamel Husain, Mar 29, 2024](https://hamel.dev/blog/posts/evals/)). Tone stays human until a judge earns its way in.

**Step 3 — Offline test set as a release gate.** A versioned set built from four sources: the Day 10 golden queries, every failure found in error analysis, every production incident (each becomes a permanent regression case), and a deliberate slice of permission-sensitive queries where the correct behavior is to withhold. Every prompt, model, or retrieval change runs against it. **Critical checks** (permission leak, credit tier) allow zero regressions; the rest allow a small, written tolerance.

**Step 4 — Online evals on production traffic.** The same checks run on a daily sample of real drafts, alongside behavioral signals: how much reps edit a draft, accept-without-edit rate, citation clicks, and tickets that escalate after a draft was sent. When online results disagree with offline results, the test set has gone stale — the disagreeing cases feed back into it.

```mermaid
flowchart LR
    A[Error analysis:\nread real drafts] --> B[Failure categories]
    B --> C[Binary checks:\ncode, calibrated judge, human]
    C --> D[Offline test set:\nrelease gate per change]
    D --> E[Ship]
    E --> F[Online evals:\nsampled traffic + rep behavior]
    F -->|New failure or\noffline/online mismatch| A
```

For the ticket-triage agent (Days 12-14), the same framework adds one layer: evaluate the **path**, not just the final reply — did it call the right tools, stay inside the tool-call budget, and route each action to the right Day 14 approval pattern.

**Capstone tie-in:** Staylane's internal knowledge assistant gets this from its pilot onward rather than as a retrofit — error analysis on pilot drafts, checks scored separately per job (as the RAG strategy already requires), and permission-leak cases on HSM-only (Host Success Manager) notes as a zero-tolerance gate. That's the capstone's evaluation artifact.

## 4. Risks and trade-offs

- **An uncalibrated LLM judge gives false precision.** A judge that hasn't been checked against human labels produces confident numbers that may just reflect the judge's own blind spots — worse than no number, because it looks rigorous.
- **The test set gets overfit.** Teams tune prompts until the offline set passes, and the set stops representing real traffic. Refreshing it from online samples and incidents is what keeps it honest.
- **Error analysis is tedious and gets skipped.** Without it, checks end up measuring the failures the team imagined instead of the ones customers hit — the framework quietly turns back into generic metrics.
- **A gate that's too strict blocks every change; one that's too loose is theater.** The critical/non-critical split exists so the gate holds firm where harm is real and bends where it isn't.
- **Behavioral signals are ambiguous.** A falling edit rate can mean better drafts — or Day 14's approval fatigue, with reps sending drafts they didn't really read.

## 5. How I would measure success

- **North star:** escape rate — the share of regressions found in production that the offline test set should have caught. Falling means the gate is doing its job.
- **Supporting metric:** judge-human agreement on each LLM-judged check, re-measured on every judge change; below the agreed threshold, the check reverts to human scoring.
- **Supporting metric:** time from a production failure to a regression case in the test set — the loop only works if new failures land in the set quickly.
- **Guardrail metric:** eval cycle time per change — if running evals adds days to a prompt tweak, the team will start skipping them.
- **Guardrail metric:** permission-leak cases pass at 100%; any failure blocks release, no tolerance.

**Run it:** [`staylane-evals/`](staylane-evals/) turns Steps 2 and 3 into a promptfoo suite that runs offline. It compares the current release with a candidate prompt and blocks the candidate on a wrong refund tier, a stale policy citation and a credit that skipped approval.

---
**Related:** [`03-rag-knowledge-retrieval/retrieval-quality-scorecard.md`](../03-rag-knowledge-retrieval/retrieval-quality-scorecard.md) · [`03-rag-knowledge-retrieval/rag-failure-modes.md`](../03-rag-knowledge-retrieval/rag-failure-modes.md) · [`04-agentic-workflows/human-approval-patterns.md`](../04-agentic-workflows/human-approval-patterns.md)
