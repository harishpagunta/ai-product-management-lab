# Enterprise Knowledge Assistant: Metrics and Business Case

> The two V1 jobs earn their keep in different ways. Cited answers save support reps a little time on a very large number of questions; account summaries save Host Success Managers a lot of time on a small number of hosts, and their real value, keeping hosts from leaving, hasn't been measured yet. So each job gets its own metrics tree and its own business case, and they're added up only at the end.

*Scenario: Staylane, a fictional global marketplace where guests book short-term stays from hosts. Illustrative, not based on any employer's data; real public figures are cited in [data sources](../../data-sources.md).*

Sixth artifact in the capstone. Applies Days 24-27 ([metrics tree](../../07-ai-product-metrics/ai-metrics-tree.md), [quality vs cost vs latency](../../07-ai-product-metrics/quality-cost-latency-tradeoffs.md), [experiments](../../07-ai-product-metrics/experimenting-with-ai-features.md), [economics](../../07-ai-product-metrics/ai-product-economics.md)) to the capstone. Replaces the placeholder metrics in [`problem-and-users.md`](problem-and-users.md), which said they'd be refined once evaluation design landed.

## 1. Problem

Problem-and-users.md listed four rough success measures for V1: resolution time, answers used without escalation, no rise in wrong-answer escalations, and HSM trust. The evaluation plan added quality checks and a launch gate. Neither says what number leadership should watch after launch, or whether the assistant is worth funding beyond the pilot.

A single blended score would hide the most important fact about this product: Job 1 and Job 2 have very different economics. Job 1 is high volume and low value per use. Job 2 is low volume, high value per use, and its biggest benefit, keeping professional hosts from moving listings to a rival, is the hardest to prove.

## 2. Product decision

| Option | Why not / why chosen |
|---|---|
| One tree and one business case for the whole assistant | Simple, but Job 1's volume would hide whether Job 2 pays its way |
| Measure adoption and satisfaction only | Easy to collect, says nothing about outcomes or cost |
| **A tree and a business case per job, value counted only when measured, Job 2's retention value tracked as a named open question with its own measurement plan, and a combined view only for the funding decision** | Each job is judged on its own economics, Job 1 isn't held back by Job 2's open question, and Job 2 isn't killed for lacking a number nobody has measured yet |

Chosen: per-job trees and business cases.

The closest public benchmark for Job 1 is Booking Holdings, whose CFO said customer service cost per booking fell 10% year over year while bookings grew 10%, credited to generative AI ([PYMNTS, Feb 18, 2026](https://www.pymnts.com/earnings/2026/ai-cuts-booking-holdings-customer-service-costs-10-as-volumes-rise/)). It's a reminder that the honest result is a cost per unit that falls as volume grows, not a headline about jobs replaced.

## 3. How the system works

**Job 1: cited answers for support reps.**

```mermaid
flowchart TD
    A[Business: consistent, fast\nsupport answers] --> B[North star: in-scope policy\nquestions resolved without\nescalation or reopen,\nper rep hour]
    B --> C[Adoption: share of\npolicy questions asked\nin the assistant]
    B --> D[Quality in use: citation\nopened, answer copied,\nconsistency on audit sample]
    B --> E[Efficiency: handle time,\nfrom the Day 26 experiment]
    C & D & E --> F[System: evaluation plan\nchecks, retrieval precision,\nlatency, cost per answer]
    B -.-> G[Guardrails: HSM-note leaks zero,\nwrong-answer escalations,\n'couldn't find' on answerable\nquestions]
```

**Job 2: account summaries for HSMs.**

| Level | Metric |
|---|---|
| Business | Professional hosts kept; listings kept on Staylane |
| North star | At-risk hosts with a next step taken within five working days of a risk flag |
| Adoption | Share of account reviews that start from a summary |
| Quality in use | HSM override rate on recommendations; missing-escalation reports |
| Efficiency | HSM preparation time per account review |
| System | Evaluation plan checks for Job 2 (completeness against source records, recommendation consistency) |
| Guardrails | HSM-note leaks to non-HSMs zero; "none fit" used when evidence is missing |

The Job 2 north star is about action, not time: a summary that saves twenty minutes but doesn't lead to a call with a host at risk hasn't done its job.

**Business case, Job 1** (every figure is a Staylane estimate; minutes saved come from the Day 26 experiment once it reports). The $0.40 rep minute is the same as Day 27's, anchored to the US median wage for customer service representatives of $21.53 an hour in May 2025, about $0.36 a minute ([US Bureau of Labor Statistics](https://www.bls.gov/ooh/office-and-administrative-support/customer-service-representatives.htm)), plus a Staylane allowance for overhead.

| Line | Value |
|---|---|
| Policy questions answered per month | 150,000 |
| Cost per answer (retrieval, model, checks) | $0.03 |
| Fixed monthly cost (evaluation, reviews, red-teaming, team share) | $40,000 |
| Rep time saved per answer | 2 minutes at $0.40 = $0.80 |
| Net value per month | 150,000 × ($0.80 - $0.03) - $40,000 = about $75,500 |
| Break-even volume | about 52,000 questions per month |

**Business case, Job 2.**

| Line | Value |
|---|---|
| Account summaries per month | 2,000 |
| Cost per summary (three sources, larger model) | $0.20 |
| Fixed monthly cost | $15,000 |
| HSM time saved per summary | 20 minutes at $0.60 (a Staylane estimate for a more senior role than a support rep; no public wage figure is used) = $12 |
| Net value per month, time saved only | 2,000 × ($12 - $0.20) - $15,000 = about $8,600 |
| Break-even volume | about 1,270 summaries per month |

Job 1 pays for itself comfortably. Job 2 barely does on time saved alone, and would fall below break-even if HSMs used it for just over a third fewer reviews. That's fine, because time saved isn't why Job 2 exists.

**Job 2's real case is an open question with a plan.** If summaries help HSMs act sooner on at-risk hosts, and acting sooner keeps hosts, Job 2's value is in listings kept, not minutes. That chain has two links, and both need measuring. The first (summaries lead to faster action) is measured directly by the north star. The second (faster action keeps hosts) is measured by comparing at-risk hosts whose HSM acted within five days with those whose HSM didn't, during the Day 26-style team rollout, so the timing isn't just a sign of which HSMs are better. Until it's measured, the retention value appears in the business case as upside only, with a decision date.

**The funding decision.** Job 1 is funded on its own numbers. Job 2 is funded for two more quarters to measure retention, with a clear rule: if faster action shows no link to hosts kept, Job 2 is narrowed to the highest-value hosts or stopped.

## 4. Risks and trade-offs

- **Every figure above is an estimate until the experiment reports.** The business case is rerun with measured minutes saved, and the decision follows the rerun, not this draft.
- **Retention is slow to show.** Hosts leave over months. Two quarters may give a direction rather than proof, and that limit is stated up front.
- **Job 2's north star can be gamed.** "Next step taken" could become a box ticked without a real conversation. The HSM lead's weekly review samples next steps for substance.
- **Splitting the case invites cherry-picking.** Someone will want to show only Job 1's numbers. The funding page always shows both jobs and the combined total.

## 5. How I would measure success

- **North star:** each job's north star moving in the right direction after launch, with the HSM-note leak guardrail at zero throughout.
- **Supporting metric:** Job 1 net value per month, rerun with measured time saved from the Day 26 experiment.
- **Supporting metric:** for Job 2, the measured difference in hosts kept between fast and slow action on risk flags, reported at the two-quarter decision date.
- **Guardrail metric:** wrong-answer escalations on Job 1 and missing-escalation reports on Job 2. A business case that improves while these rise is wrong.

---
**Related:** [`problem-and-users.md`](problem-and-users.md) · [`evaluation-plan.md`](evaluation-plan.md) · [`guardrails-and-oversight.md`](guardrails-and-oversight.md) · [`../../07-ai-product-metrics/ai-product-economics.md`](../../07-ai-product-metrics/ai-product-economics.md)
