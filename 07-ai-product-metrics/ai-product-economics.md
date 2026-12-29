# AI Product Economics: Full Cost and Measured Value per Resolved Ticket

> "The AI does the work of hundreds of agents" makes a good headline and a poor business case. The honest version is unit economics: what it really costs to resolve one ticket with AI, including everything that isn't the model, against the value that an experiment has actually measured.

*Scenario: Staylane, a fictional global marketplace where guests book short-term stays from hosts. Illustrative, not based on any employer's data; real public figures are cited in [data sources](../data-sources.md).*

Fourth artifact in the AI product metrics area. Builds on the metrics tree (Day 24), the per-class setups (Day 25) and the experiment design (Day 26).

## 1. Problem

Staylane's CFO wants one answer before next year's budget: is the AI in support worth what it costs, and will it still be as volume grows?

The first draft of the business case borrowed a famous framing. In February 2024 Klarna said its AI assistant handled 2.3 million conversations, two-thirds of its customer service chats, in its first month, the work of about 700 full-time agents, and estimated it would drive a $40 million profit improvement in 2024 ([Klarna, Feb 27, 2024](https://www.klarna.com/international/press/klarna-ai-assistant-handles-two-thirds-of-customer-service-chats-in-its-first-month/)). The draft did the same arithmetic for Staylane. But the same public record has a second chapter: in May 2025 Klarna said its push to cut costs with AI had gone too far and began bringing more human agents back into customer service ([Bloomberg, May 8, 2025](https://www.bloomberg.com/news/articles/2025-05-08/klarna-turns-from-ai-to-real-person-customer-service)). Klarna's $40 million was its own estimate, not an audited result. A business case that only counts headcount replaced can look great right up until quality forces a reversal.

The draft also counted only the model bill. It left out evaluation and labelling, red-team rounds, the human review queue, credits the triage agent gives away, and the engineers who keep it all running.

## 2. Product decision

| Option | Why not / why chosen |
|---|---|
| Headline "work of N agents" | Easy to say, but counts capacity as cash, ignores quality, and invites the reversal Klarna described |
| Track the model bill only | Precise but misleading: at Staylane's scale, most of the cost isn't the model |
| **Unit economics per resolved ticket: the full cost stack against value measured by experiment, a break-even volume, a range for the key assumptions, and a human path budgeted as part of the product** | Shows what really drives cost and value, holds up when a CFO asks "what if you're wrong?", and doesn't save money by quietly cutting quality |

Chosen: unit economics per resolved ticket. Booking Holdings' published framing points the same way. Its CFO, Ewout Steenbergen, said customer service cost per booking dropped 10% year over year while it handled 10% more bookings, which PYMNTS credited to generative AI ([PYMNTS, Feb 18, 2026](https://www.pymnts.com/earnings/2026/ai-cuts-booking-holdings-customer-service-costs-10-as-volumes-rise/)). That is a per-unit measure, not a headcount claim.

## 3. How the system works

**The full cost stack.**

| Cost | Type | Examples |
|---|---|---|
| Model and retrieval calls | Per ticket | Drafts, Day 25 retries on the large model, embedding and search |
| Guardrail checks | Per ticket | Day 20 classifier and judge calls |
| Money the agent gives away | Per ticket | Credits applied by the triage agent, including ones a human wouldn't have given |
| Human review | Per ticket | Day 14 approvals, the review queue for flagged drafts |
| Evaluation and labelling | Fixed | Day 17 test sets, native-speaker labels from Day 22, judge calibration |
| Safety work | Fixed | Day 21 red-team rounds, weekly reviews, incident response |
| Team and tooling | Fixed | Engineers, monitoring, vendor minimums |

**The value stack, counted only when measured.**

| Value | Counted in the base case? |
|---|---|
| Rep minutes saved per ticket, from the Day 26 experiment | Yes |
| Escalations avoided, from the same experiment | Yes |
| More consistent answers (fewer goodwill credits to fix contradictions) | Only once the audit sample shows it |
| Guests who stay because support was faster | No: real, but not measured; shown as upside only |

**A worked example** (every figure is a Staylane estimate except the wage anchor). The rep cost of $0.40 a minute is anchored to a public number: the US median wage for customer service representatives was $21.53 an hour in May 2025 ([US Bureau of Labor Statistics](https://www.bls.gov/ooh/office-and-administrative-support/customer-service-representatives.htm)), about $0.36 a minute. The extra four cents is a Staylane allowance for benefits and overhead. Staylane's reps work in many countries, so a real case would use each hub's own wage.

| Line | Value |
|---|---|
| In-scope tickets per month | 400,000 |
| Per-ticket AI cost (calls, checks, credits beyond human baseline, review) | $0.06 |
| Fixed monthly cost (evaluation, safety, team, tooling) | $60,000, or $0.15 per ticket |
| Full cost per ticket | $0.21 |
| Measured rep time saved | 1.5 minutes (Staylane estimate until the Day 26 experiment reports) at $0.40 per minute = $0.60 |
| Net value per ticket | $0.39 |
| Break-even volume | $60,000 / ($0.60 - $0.06) = about 111,000 tickets per month |

Two things stand out. Fixed costs are most of the cost, so AI looks expensive at low volume and cheap at high volume. And the answer depends far more on minutes saved than on the model price.

**Show the range, not one number.**

| If this changes | Net value per ticket |
|---|---|
| Base case | $0.39 |
| Time saved is half what the experiment found | $0.09 |
| Model prices double | $0.33 |
| Volume halves (fixed cost per ticket doubles) | $0.24 |

The case survives a doubling of model prices easily and barely survives time savings halving. So the money goes into measuring time saved well, not into negotiating model prices.

```mermaid
flowchart LR
    A[Full cost stack:\nper ticket + fixed] --> C[Net value\nper resolved ticket]
    B[Measured value:\nDay 26 experiment] --> C
    C --> D{Positive across\nthe range?}
    D -->|Yes| E[Fund and scale,\nkeep the human path]
    D -->|Only in base case| F[Keep, improve\ntime saved first]
    D -->|No| G[Narrow scope\nor stop]
```

**Time saved is capacity, not cash.** Minutes saved only become money if Staylane hires fewer reps as volume grows, or moves reps to work that earns more, such as proactive outreach to hosts at risk of leaving. The business case states which, and the support plan for next year shows it.

**The human path is part of the product.** Guests can always reach a person, and that cost stays in the model. Saving money by making humans hard to reach is the reversal Klarna described, arrived at by a slower route.

## 4. Risks and trade-offs

- **Costs hide in other teams' budgets.** Labelling time sits in Support Ops, red-teaming in Security. The cost stack pulls them in, or the case looks better than it is.
- **Automated credits are easy to forget.** Every credit the triage agent applies is real money out. Credits given beyond what a human would have given are a cost of automation, tracked from the audit log.
- **Prices move both ways.** Per-call prices tend to fall, while agents tend to make more calls per ticket. Both are watched, and the Day 25 comparison is rerun when either moves.
- **Cutting cost can cut quality slowly.** A cheaper setup that passes the gate can still raise heavy edits and reopens over months. The quality floor and the Day 24 guardrails sit next to every cost number.

## 5. How I would measure success

- **North star:** net value per resolved in-scope ticket, using measured value only, positive across the agreed range of assumptions.
- **Supporting metric:** full cost per resolved ticket, split into per-ticket and fixed, tracked monthly.
- **Supporting metric:** credits applied by the triage agent beyond the human baseline, per thousand tickets.
- **Guardrail metric:** time for a guest to reach a human, and guest satisfaction after support. Neither may get worse to improve the unit cost.

---
**Related:** [`ai-metrics-tree.md`](ai-metrics-tree.md) · [`quality-cost-latency-tradeoffs.md`](quality-cost-latency-tradeoffs.md) · [`experimenting-with-ai-features.md`](experimenting-with-ai-features.md) · [`../data-sources.md`](../data-sources.md)
