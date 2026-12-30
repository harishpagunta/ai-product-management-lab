# Enterprise Knowledge Assistant: Launch and Rollout Plan

> A launch is a series of small, reversible steps, each with a rule for going forward and a rule for going back. The knowledge assistant goes out one job, one team and one market at a time, with reps trained on when not to trust it, their old tools still in place, and a named person who can switch each job off.

*Scenario: Staylane, a fictional global marketplace where guests book short-term stays from hosts. Illustrative, not based on any employer's data; real public figures are cited in [data sources](../../data-sources.md).*

Seventh artifact in the capstone. Pulls together the [evaluation plan](evaluation-plan.md)'s launch gate, the [guardrails and oversight](guardrails-and-oversight.md), the [Day 26 experiment](../../07-ai-product-metrics/experimenting-with-ai-features.md) and the [metrics and business case](metrics-and-business-case.md) into one rollout.

## 1. Problem

Every piece of the launch exists in a different document: the launch gate in the evaluation plan, the team waves in the Day 26 experiment, the market slices in Day 22, the switch per job in the oversight doc, the funding rule in the business case. Nobody has put them in order, said who does what, or said what happens when something goes wrong in week three.

There's also pressure to move fast. Support leads have seen the pilot and want it for everyone before the holiday peak. Host Success wants Job 2 now, not after a two-quarter measurement. Both requests are reasonable, and both would undo the safeguards the earlier documents set up.

The public record has a warning about rushing the human side. Klarna reported its AI assistant handling two-thirds of customer service chats in its first month ([Klarna, Feb 27, 2024](https://www.klarna.com/international/press/klarna-ai-assistant-handles-two-thirds-of-customer-service-chats-in-its-first-month/)), then in May 2025 said its push to cut costs with AI had gone too far and started bringing human agents back ([Bloomberg, May 8, 2025](https://www.bloomberg.com/news/articles/2025-05-08/klarna-turns-from-ai-to-real-person-customer-service)). Staylane's assistant is internal and supports reps rather than replacing them, but the lesson carries over: keep the human path working while trust is being earned.

## 2. Product decision

| Option | Why not / why chosen |
|---|---|
| Launch both jobs to all reps and HSMs at once | Fastest, but skips the experiment, Day 22's market slices and Job 2's retention measurement, and makes any problem everyone's problem |
| Launch Job 1 quietly as an optional tool | Low risk, but low adoption, no clean measurement, and no plan for Job 2 |
| **Phased rollout by job, team and market, each phase with entry and exit rules and a way back, reps trained before their wave, old tools kept during rollout, and a fixed operating rhythm after launch** | Each step is small and reversible, measurement stays clean, and everyone knows when the next step happens and what would stop it |

Chosen: the phased rollout.

A real phased test that ended in a stop shows why the "goes back when" column matters. McDonald's ran a two-year test of AI voice ordering at drive-thrus with IBM at more than 100 restaurants. In June 2024 it ended the partnership and said the systems would come out by the end of the next month, while saying it still saw an opportunity in voice ordering and would decide on a future solution by the end of the year ([Fortune, Jun 17, 2024](https://fortune.com/2024/06/17/mcdonalds-ai-order-taking-drive-thru-ends/)). Ending a test is a normal outcome of a well-run rollout, not a failure, as long as the rule for stopping was set before it started.

## 3. How the system works

**Phases with entry and exit rules.**

```mermaid
flowchart LR
    P0[Phase 0:\nshadow pilot\ndone] --> P1[Phase 1:\nJob 1, team waves,\nlaunch markets]
    P1 --> P2[Phase 2:\nJob 1, more markets\nas slices clear]
    P1 --> P3[Phase 3:\nJob 2 pilot with\nretention measurement]
    P2 & P3 --> P4[Phase 4:\nfunding decision\nat two quarters]
```

| Phase | Enters when | Exits when | Goes back when |
|---|---|---|---|
| 1. Job 1, team waves | Launch gate passed; first red-team round has no open S1 finding; reps in wave 1 trained | All twelve teams (a Staylane estimate) on; Day 26 results in; no stop rule triggered | Any HSM-note leak; a guardrail worse than its agreed limit |
| 2. Job 1, more markets | A market's language and policy slice clears Day 22's bar | Markets covering most ticket volume are live | That market's slice falls past the gap limit |
| 3. Job 2 pilot | Job 2 checks at target; HSM lead agrees the recommendation set | Two quarters of retention data | Any leak; HSM override rate above its limit |
| 4. Funding decision | Business case rerun with measured values | Decision recorded with the reason | Not applicable |

The waves in Phase 1 avoid the busiest holiday week. A wave that would land in it waits a week rather than training reps during peak load.

**Readiness checklist, with owners.**

| Item | Owner |
|---|---|
| Launch gate and permission slice pass on the release candidate | Engineering |
| First red-team round complete, no open S1 findings | Security + Support Ops |
| Market and language slices measured for launch markets | Product |
| Rep training done for the wave | Support enablement |
| Switch per job tested in staging | Engineering |
| Weekly reviewers named and in their goals | Support VP, Host Success lead |
| Feedback button routes to a triaged queue | Product |
| Old help center and wiki stay available | Support Ops |

**Training reps on when not to trust it.** A 30-minute session (a Staylane estimate) before each wave covers three things: how to read a citation and check it opens the right version, which questions the assistant isn't for (contracts, payouts, Trust & Safety cases, anything outside V1 scope), and what "I couldn't find this" means (use the old tools, don't rephrase until it guesses). Training reps to use the tool well matters as much as the tool.

**Keeping the old path.** The help center, wiki and resolved-ticket search stay available throughout the rollout. Reps can always answer without the assistant, and the switch per job is safe to use because turning a job off leaves reps exactly where they were before.

**Feedback that gets acted on.** Every answer has a "wrong or unhelpful" button. Reports go into a queue triaged daily using the Day 10 failure-mode taxonomy. Confirmed failures go into the test set, and reps who reported them hear back what changed.

**Telling people what's in and what isn't.** The launch message to HSMs says plainly that Job 2 starts as a pilot in Phase 3, why, and when the decision comes. Saying it early stops HSMs judging the whole assistant on Job 1 alone, a risk the evaluation plan flagged.

**After launch, a fixed rhythm.**

| Cadence | What happens |
|---|---|
| Daily | Online checks; feedback queue triage |
| Weekly | Sample reviews by senior rep and HSM lead; north star and guardrails on one page |
| Monthly | Metrics tree review; per-slice gaps; cost per answer |
| Quarterly | Red-team round; quality, cost and speed comparison rerun; business case rerun |

## 4. Risks and trade-offs

- **A phased rollout is slower and looks cautious.** Some teams wait ten weeks. The schedule is public and the reasons are given, which matters more to reps than speed.
- **Keeping old tools costs money.** Two ways to find answers means the wiki still needs maintaining. That cost ends only when usage shows reps no longer need it.
- **Training takes rep time.** Thirty minutes a rep across all teams adds up. It's scheduled outside peak days and counted in the business case.
- **Feedback can overwhelm the team.** An early wave may report hundreds of issues, many duplicates. Daily triage groups them by failure category before anyone starts fixing.

## 5. How I would measure success

- **North star:** each phase exits on its own rules, with no rollback caused by a leak of HSM-only notes.
- **Supporting metric:** share of in-scope policy questions asked in the assistant four weeks after each team's switch.
- **Supporting metric:** time from a confirmed "wrong answer" report to a fix in production and a reply to the rep.
- **Guardrail metric:** rollbacks and their causes. A rollback isn't a failure of the plan; a rollback that should have happened and didn't is.

---
**Related:** [`evaluation-plan.md`](evaluation-plan.md) · [`guardrails-and-oversight.md`](guardrails-and-oversight.md) · [`metrics-and-business-case.md`](metrics-and-business-case.md) · [`../../07-ai-product-metrics/experimenting-with-ai-features.md`](../../07-ai-product-metrics/experimenting-with-ai-features.md)
