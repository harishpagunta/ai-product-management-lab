# Quality vs Cost vs Latency: Choosing the Cheapest Setup That Is Good Enough and Fast Enough

> Every AI feature trades quality, cost and speed against each other, and the trade looks different for each kind of request. The product decision isn't "which model?" but "what quality floor and time limit does each kind of request need, and what is the cheapest setup that meets both?"

*Scenario: Staylane, a fictional global marketplace where guests book short-term stays from hosts. Illustrative, not based on any employer's data; real public figures are cited in [data sources](../data-sources.md).*

Second artifact in the AI product metrics area. Uses the drafting assistant, the Day 17 test set and the metrics tree from [`ai-metrics-tree.md`](ai-metrics-tree.md) (Day 24).

## 1. Problem

Staylane's drafting assistant uses one large model for every ticket. Two problems have grown with volume:

- **Cost.** Model spend rises in line with ticket volume, and Finance asks why a "where is my booking confirmation?" reply costs as much to draft as a multi-issue refund dispute.
- **Latency.** At busy times, the draft takes long enough that reps start typing their own reply before it appears. Once they've started, they ignore the draft. On the Day 24 tree, adoption drops on exactly the queues where speed matters most.

Engineering's proposal is to switch every ticket to a smaller, faster, cheaper model. On the Day 17 test set, the smaller model does nearly as well on routine tickets and clearly worse on refund and policy tickets, which are the ones where a wrong draft costs the most.

## 2. Product decision

| Option | Why not / why chosen |
|---|---|
| Keep the large model for everything | Best quality, but pays top price for easy tickets and stays slow where reps need speed |
| Switch everything to the small model | Cheapest and fastest, but drops quality below the floor on the tickets that matter most |
| **Split tickets into classes, give each class a quality floor and a time limit, and pick the cheapest setup that meets both: a small model for routine tickets, the large model for policy and complex tickets, drafts prepared before the rep opens the ticket, and an automatic retry on the large model when a small-model draft fails the code checks** | Pays for quality only where it changes outcomes, hides most of the waiting, and keeps a safety net under the cheaper path |

Chosen: per-class setups with a quality floor and a time limit. The decision is reviewed whenever model prices or capabilities change.

There is published evidence that routing between cheaper and stronger models pays off. FrugalGPT, from Chen, Zaharia and Zou, learns which combination of models to call for each query, trying cheaper ones first. The authors report it can "match the performance of the best individual LLM (e.g. GPT-4) with up to 98% cost reduction", or improve accuracy over GPT-4 by 4% at the same cost ([FrugalGPT, May 2023](https://arxiv.org/abs/2305.05176)). Those are research benchmark results, not support tickets, so Staylane's own saving is measured on its Day 17 test set, not assumed.

## 3. How the system works

**Define the three in product terms.**

- **Quality** is the Day 16 check pass rate for that ticket class on the Day 17 test set, not a general benchmark score.
- **Latency** is the time until the rep sees a usable draft, measured at p95, not the model's response time alone. The limit is set from rep behaviour: the draft has to arrive before most reps would start typing.
- **Cost** is cost per resolved ticket: model cost plus the rep time spent editing. A cheap draft that a rep rewrites costs more than an expensive one they send.

**Set a floor and a limit per class** (all figures are Staylane estimates).

| Ticket class | Share of volume | Quality floor | Time limit | Setup chosen |
|---|---|---|---|---|
| Routine status questions (confirmation, check-in time, receipt) | Large | High, but low harm if wrong | Short | Small model, short context |
| Policy and refund questions | Medium | Highest; commitment check must pass | Medium | Large model, full policy retrieval |
| Multi-issue or upset guests | Small | High, tone matters | Medium | Large model |
| Permission-sensitive (Trust & Safety, legal) | Small | Highest, zero permission leaks | Longer is fine | Large model, plus rep review always |

**The levers.** Model size is only one of them.

| Lever | Effect on quality | Effect on latency | Effect on cost |
|---|---|---|---|
| Smaller model | Lower on hard tickets | Faster | Much cheaper |
| Fewer retrieved passages | Lower if the answer is missed | Faster | Cheaper |
| Shorter, cached instructions | Usually none | Faster | Cheaper |
| Prepare the draft when the ticket arrives | None | Waiting mostly hidden | Some drafts are never used |
| Show the draft as it's written | None | Feels faster | None |

**Routing and the safety net.**

```mermaid
flowchart LR
    A[New ticket] --> B[Cheap classifier:\nticket class]
    B -->|Routine| C[Small model draft]
    B -->|Policy, complex,\nsensitive| D[Large model draft]
    C --> E{Day 20 code checks\npass?}
    E -->|Yes| F[Draft ready\nbefore rep opens ticket]
    E -->|No| D
    D --> F
```

Drafts start as soon as a ticket arrives, so most of the waiting happens before a rep opens it. If a small-model draft fails the commitment or privacy checks, it's regenerated on the large model automatically. The retry rate is watched: if it climbs, the class boundaries are wrong.

**Compare setups on one chart.** Each candidate setup is run on the Day 17 test set for each class, and plotted as pass rate against cost per resolved ticket. Only setups that meet the floor and the time limit are eligible, and the cheapest eligible one wins. When a new model comes out or prices change, the same run decides whether to switch, instead of a debate.

## 4. Risks and trade-offs

- **The classifier will misroute some tickets.** A refund question worded like a status question goes to the small model. The code checks catch the worst cases; misroutes found in review go into the test set.
- **Two models double the evaluation work.** Every release runs the gate on both paths. That cost is real and belongs in the comparison.
- **Preparing drafts early wastes some calls.** Tickets closed before a rep opens them still cost a draft. Where that share is high, drafts start only once a ticket reaches the front of the queue.
- **Guardrails add latency too.** Day 20's checks sit between the model and the rep. Their time counts against the same limit, and they run in parallel where they can.
- **Today's right answer expires.** Model prices and quality change often. The comparison is rerun every quarter and whenever a provider changes models.

## 5. How I would measure success

- **North star:** cost per resolved in-scope ticket, model plus rep editing time, with every class at or above its quality floor.
- **Supporting metric:** p95 time until a rep sees a draft, per queue, against the limit.
- **Supporting metric:** share of drafts regenerated on the large model after failing checks, which shows whether routing is working.
- **Guardrail metric:** pass rate per ticket class. No class may fall below its floor to save money, and heavy-edit rate per class (Day 24) confirms it in real use.

---
**Related:** [`ai-metrics-tree.md`](ai-metrics-tree.md) · [`../05-ai-evaluation/eval-test-sets-and-llm-judges.md`](../05-ai-evaluation/eval-test-sets-and-llm-judges.md) · [`../06-responsible-ai/enterprise-ai-guardrails.md`](../06-responsible-ai/enterprise-ai-guardrails.md)
