# Experimenting With AI Features: Proving It Helps, Not Just That It's Right

> Evaluation answers "is the output good?" An experiment answers "does using it make the work better?" AI features break some habits of ordinary A/B testing: people learn from the tool and carry that into the control group, behaviour changes over weeks, and the model itself can change mid-test. The design has to account for all three.

*Scenario: Staylane, a fictional global marketplace where guests book short-term stays from hosts. Illustrative, not based on any employer's data; real public figures are cited in [data sources](../data-sources.md).*

Third artifact in the AI product metrics area. Answers the question the capstone's [`evaluation-plan.md`](../projects/enterprise-knowledge-assistant/evaluation-plan.md) left for this day: the shadow pilot shows whether the knowledge assistant is right; this experiment shows whether it helps.

## 1. Problem

The knowledge assistant's Job 1 (cited answers to policy and product questions) has passed its launch gate. The shadow pilot showed its answers are accurate and well cited. It didn't show whether reps who use it resolve tickets faster, give more consistent answers, or escalate less, because pilot reps weren't relying on it.

The obvious approach is to turn it on for everyone and compare this month with last month. That comparison is useless at Staylane: ticket volume and mix swing with the travel season, and the launch lands in the run-up to the holidays. Any change would be mixed up with the season.

A normal A/B test, randomizing by ticket, has its own problem. A rep who sees the assistant's answer on one ticket remembers it on the next, including on tickets in the control group. Reps also share answers in team chat. The control group gets some of the treatment, and the measured effect shrinks toward zero.

Asking reps whether it helped isn't a substitute. In a randomized controlled trial by METR, 16 experienced open-source developers worked on 246 real issues, each randomly assigned to allow or disallow AI tools. With AI allowed, they took 19% longer. Before starting they had expected AI to speed them up by 24%, and afterwards they still believed it had sped them up by 20% ([METR, Jul 10, 2025](https://metr.org/blog/2025-07-10-early-2025-ai-experienced-os-dev-study/)). METR has since marked those results as out of date and published newer data in February 2026, but the gap between felt speed and measured speed is the reason Staylane measures handle time rather than surveying reps.

## 2. Product decision

| Option | Why not / why chosen |
|---|---|
| Compare before and after launch | Mixed up with seasonality and ticket mix; can't separate the assistant's effect from the calendar |
| Randomize by ticket | Reps carry what they learn into control tickets, and the measured effect is too small |
| Randomize by rep | Better, but reps on the same team share answers in chat, so control reps still benefit |
| **Randomize by team, switched on in waves in a random order, with the model and instructions frozen, the main metric chosen in advance, stop rules for safety, and a small group held back for a quarter to see the longer-term effect** | Keeps control groups clean, handles the season because every team is measured both before and after its switch, and every team gets the assistant within weeks |

Chosen: team-level rollout in random waves (a "stepped" rollout). It's slower to start than turning everything on, and gives an answer Staylane can trust. The best-known field study of AI in customer support, covering 5,179 agents, also measured the effect by introducing the tool to agents at different times ([Brynjolfsson, Li and Raymond, NBER Working Paper 31161, 2023](https://www.nber.org/papers/w31161)).

## 3. How the system works

**Write it down before starting.** The hypothesis, the main metric, the guardrails and the stop rules are agreed and written before the first team is switched on, so nobody picks the most flattering metric afterwards.

| Item | Choice |
|---|---|
| Hypothesis | Reps with Job 1 resolve in-scope policy questions faster, with no drop in correctness |
| Main metric | Handle time on in-scope policy tickets |
| Secondary metrics | Answer consistency (two reps, same situation, same answer, from an audit sample); escalations on in-scope tickets |
| Guardrails | Reopen rate; wrong-answer escalations; guest satisfaction after support; HSM-note leaks |
| Stop rules | Any HSM-note leak stops the experiment; a guardrail worse than the agreed limit pauses the next wave |

**Waves in a random order.** Twelve support teams (a Staylane estimate) are put in random order and switched on three at a time, one wave every two weeks (a Staylane choice, giving a ten-week plan). Each week, some teams have the assistant and some don't yet, and by the end every team has been measured both ways.

```mermaid
flowchart LR
    A[Weeks 1-2:\nall teams off,\nbaseline] --> B[Weeks 3-4:\nwave 1 on]
    B --> C[Weeks 5-6:\nwaves 1-2 on]
    C --> D[Weeks 7-8:\nwaves 1-3 on]
    D --> E[Weeks 9-10:\nall waves on]
    E --> F[Next quarter:\nsmall holdout\nstill off, then on]
```

The analysis compares each team before and after its switch, against teams still waiting in the same weeks. Because the season affects teams on and off alike, it drops out of the comparison.

**Freeze what's being tested.** The model, instructions and retrieval settings are frozen for the experiment. Only safety fixes are allowed, and any such change is logged with its date, so the analysis can split the results around it. Otherwise the experiment measures a moving target.

**Allow for learning.** Reps get faster with the assistant over the first week or two, and some try it more at first because it's new. Results are reported for the first two weeks after a switch and for the weeks after that separately. The decision is based on the later weeks.

**Count teams, not tickets.** With randomization by team, the number of teams limits how precise the answer can be, however many tickets there are. A rough power check before starting says how big an effect twelve teams can reliably detect. If that's bigger than the effect anyone expects, the design is changed before starting, not after.

**Keep a small holdout.** After the last wave, a small number of reps stay without the assistant for one more quarter, then get it. This shows whether the time saved lasts, or fades as reps lean on it for questions they used to know.

**Talk to the reps too.** Short interviews with reps from each wave explain the numbers: why some questions still go to colleagues, which answers reps don't trust, where the assistant gets in the way.

## 4. Risks and trade-offs

- **Twelve teams is a small number.** The answer will come with a wide range. The team agrees in advance what range would justify full rollout and what would mean "keep it, but don't claim savings yet".
- **Teams can't always be kept apart.** Reps move between teams and talk across them. Leaks between teams are noted, and they make the measured effect smaller, not bigger, so a positive result is still trustworthy.
- **Waiting feels unfair to the last wave.** The schedule is shared openly, every team gets the assistant within ten weeks, and the reason for the order (random, not favouritism) is explained.
- **Metrics lag.** Reopens take a week to count, so each wave's final numbers arrive a week after it ends.
- **Experiments cost time.** Ten weeks is slower than switching everyone on in a day. That's the price of knowing whether it works, and Day 28's business case depends on it.

## 5. How I would measure success

- **North star:** a rollout decision made on the main metric chosen in advance, with its range stated, and no change to the plan after the results came in.
- **Supporting metric:** handle time change on in-scope policy tickets, from the weeks after the learning period.
- **Supporting metric:** answer consistency on the audit sample, before and after each team's switch.
- **Guardrail metric:** no stop rule triggered, and reopen rate and guest satisfaction within their agreed limits in every wave.

---
**Related:** [`ai-metrics-tree.md`](ai-metrics-tree.md) · [`../projects/enterprise-knowledge-assistant/evaluation-plan.md`](../projects/enterprise-knowledge-assistant/evaluation-plan.md) · [`../projects/enterprise-knowledge-assistant/guardrails-and-oversight.md`](../projects/enterprise-knowledge-assistant/guardrails-and-oversight.md)
