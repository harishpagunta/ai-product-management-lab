# The AI Metrics Tree: Connecting Eval Scores to Outcomes People Care About

> An AI feature produces more numbers than any other kind of feature: eval pass rates, acceptance rates, latency, cost per call, edit distance. A metrics tree puts them in one structure, from the business outcome at the top down to the model checks at the bottom, so the team can tell whether the feature is working and, when a number moves, where to look.

*Scenario: Staylane, a fictional global marketplace where guests book short-term stays from hosts. Illustrative, not based on any employer's data; real public figures are cited in [data sources](../data-sources.md).*

First artifact in the AI product metrics area. Uses the support-ticket-drafting assistant from Days 6-10, evaluated in Days 16-17 and guarded in Days 20-22.

## 1. Problem

Six months after launch (an illustrative Staylane scenario), Staylane's drafting assistant is reported in three different ways. Engineering reports the Day 16 release gate pass rate. Support Ops reports that reps accept a high share of drafts. Finance reports model cost per month. When leadership asks "is it working?", each team gives a different answer, and none of them says whether guests are better off.

Worse, the numbers can mislead each other. Acceptance rose last quarter, which looked like good news. It turned out reps on one queue had stopped editing drafts at all, and reopened tickets on that queue rose at the same time. The acceptance number was measuring trust, not quality.

## 2. Product decision

| Option | Why not / why chosen |
|---|---|
| Track model and system metrics only (pass rates, latency, cost) | Shows whether the system works as built, not whether it helps reps or guests |
| Pick one north star and nothing else | Clear, but when it moves nobody knows why, and it can be gamed |
| **A metrics tree: a business outcome at the top, one product north star, a few driver metrics under it, model and system metrics under those, and guardrail metrics alongside, each with an owner** | Connects every number to the outcome, explains movements by walking down the tree, and pairs each metric with one that would expose gaming |

Chosen: the metrics tree, kept small enough to review on one page each week.

## 3. How the system works

**The north star.** In-scope tickets resolved without reopening, per rep hour. It combines quality (the ticket stays resolved) and efficiency (rep time spent), so it can't improve by trading one for the other. Reopening is counted over seven days (a Staylane choice), so the number lags by a week; the driver metrics underneath give earlier signals.

This is the measure the best-known field study of AI in support used. Brynjolfsson, Li and Raymond followed 5,179 customer support agents as an AI assistant was rolled out to them. Issues resolved per hour rose 14% on average and 34% for novice and low-skilled agents, with minimal impact on the most experienced and skilled. Customer sentiment and employee retention also improved ([Brynjolfsson, Li and Raymond, "Generative AI at Work", NBER Working Paper 31161, 2023](https://www.nber.org/papers/w31161)). Two lessons carry over to Staylane's tree: resolutions per hour is a sensible north star, and the average hides a large difference by experience, so every driver metric is also reported by rep tenure.

```mermaid
flowchart TD
    A[Business outcome:\nsupport cost per booking\nand guest trust] --> B[North star:\nin-scope tickets resolved\nwithout reopening,\nper rep hour]
    B --> C[Adoption:\nshare of in-scope tickets\nwhere a draft was shown\nand used]
    B --> D[Quality in use:\nheavy-edit rate,\nreopen rate on\ndraft-assisted tickets]
    B --> E[Efficiency:\nhandle time on\ndraft-assisted tickets]
    C & D & E --> F[System metrics:\nDay 16 check pass rates,\nretrieval precision,\nlatency, cost per draft]
    B -.-> G[Guardrails:\nunsafe outcomes, per-slice gaps,\nguest satisfaction,\nescalation rate]
```

**Each level answers a different question.**

| Level | Metric | Question it answers | Owner | Reviewed |
|---|---|---|---|---|
| Business | Support cost per booking; guest satisfaction after support | Is Staylane better off? | Support VP | Monthly |
| North star | Resolved without reopening, per rep hour | Is the assistant making support better? | Product | Weekly |
| Driver: adoption | Share of in-scope tickets where a draft was used | Are reps using it? | Support Ops | Weekly |
| Driver: quality in use | Heavy-edit rate (over half the draft rewritten); reopen rate on assisted tickets | Are the drafts good enough in real work? | Product | Weekly |
| Driver: efficiency | Handle time on assisted tickets vs unassisted, by rep tenure | Does it save time, and for whom? | Support Ops | Weekly |
| System | Day 16 check pass rates, retrieval precision, p95 latency, cost per draft | Is the system working as built? | Engineering | Daily |
| Guardrail | Unsafe outcomes (Day 20), per-slice gaps (Day 22), escalation rate | Is anything getting worse while the rest improves? | Product + Trust & Safety | Weekly |

**Pair every metric with the one that would expose gaming.** Acceptance pairs with reopen rate: if both rise, reps may be accepting drafts unread. Handle time pairs with guest satisfaction: faster replies that guests rate worse aren't a win. Cost per draft pairs with heavy-edit rate: a cheaper model that reps rewrite more costs more in rep time than it saves.

**Walk the tree when something moves.** When the north star drops, the review goes down one level at a time. Adoption flat, quality-in-use worse, efficiency flat points to drafts. Then the system level shows which Day 16 check slipped, and Day 10's failure-mode taxonomy says why. Without the tree, the same investigation starts with whatever number someone happened to look at first.

**Edits are a quality signal, not just a usage signal.** The share of a draft a rep rewrites is the cheapest quality measure Staylane has, because it comes from every ticket at no labelling cost. A light edit (fixing a name) and a heavy edit (rewriting the answer) are counted separately, and a rise in heavy edits on one queue is investigated like a failed eval.

**The capstone gets its own tree** in Day 28, built the same way for the knowledge assistant's two jobs.

## 4. Risks and trade-offs

- **Any metric that becomes a target gets gamed.** If rep goals include draft acceptance, acceptance will rise whatever the quality. Rep goals use the north star and guest satisfaction, never adoption alone.
- **Attribution is messy.** Handle time also moves with ticket mix, staffing and seasons. Comparing assisted and unassisted tickets on the same day and queue helps; Day 26's experiment is the proper answer.
- **The north star lags.** Reopens take a week to count. Weekly reviews look at drivers first and confirm with the north star a week later.
- **Trees grow.** Every incident adds a metric. Anything that hasn't informed a decision in a quarter is removed from the weekly page.

## 5. How I would measure success

- **North star (for the tree itself):** share of weekly reviews where a movement in the product north star is explained by the end of the review, using the tree.
- **Supporting metric:** every metric on the page has a named owner and a written definition, checked each quarter.
- **Supporting metric:** time from a quality drop in production to the responsible system metric being identified.
- **Guardrail metric:** number of metrics on the weekly page, kept to one screen. If it grows past that, the tree has turned into a dashboard nobody reads.

---
**Related:** [`../05-ai-evaluation/ai-evaluation-framework.md`](../05-ai-evaluation/ai-evaluation-framework.md) · [`../03-rag-knowledge-retrieval/rag-failure-modes.md`](../03-rag-knowledge-retrieval/rag-failure-modes.md) · [`../06-responsible-ai/fairness-across-languages-and-markets.md`](../06-responsible-ai/fairness-across-languages-and-markets.md)
