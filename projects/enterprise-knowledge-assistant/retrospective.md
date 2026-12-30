# Enterprise Knowledge Assistant: Capstone Retrospective

> Thirty days produced eight capstone documents, but the real output is a short list of decisions, each with a reason and a condition that would reverse it. This retrospective writes that list down, says what changed along the way, what I'd do differently, and what comes next.

*Scenario: Staylane, a fictional global marketplace where guests book short-term stays from hosts. Illustrative, not based on any employer's data; real public figures are cited in [data sources](../../data-sources.md).*

Eighth and last artifact in the capstone, and Day 30 of the lab.

## 1. Problem

The capstone's earlier documents each make sense on their own. Read in order, they also tell a story of decisions made, revised and occasionally reversed. A reader who opens only one sees a snapshot, and can't tell which choices still hold, which were changed by later work, and which are still open questions with a date attached.

A retrospective that just lists the documents adds nothing. The useful version answers three questions: what was decided and why, what would change each decision, and what the work taught that should change how the next project starts.

## 2. Product decision

| Option | Why not / why chosen |
|---|---|
| A summary of each document | Repeats what's already written; hides how decisions connect |
| A list of lessons learned | Useful, but floats free of the evidence behind each lesson |
| **A decision log (decision, day, reason, what would reverse it), what changed during the capstone, the patterns that held across all thirty days, what I'd do differently, and the next steps with their first measurable experiment** | Makes every decision traceable and reversible, and turns lessons into concrete changes for the next project |

Chosen: the decision log with lessons attached.

The model for this is a public post-mortem. After OpenAI rolled back a GPT-4o update in April 2025 for being sycophantic, it published what it had missed. Its offline evals "weren't broad or deep enough to catch sycophantic behavior", A/B tests looked positive, and it chose to launch despite expert testers saying the model "felt" slightly off, which it later called "the wrong call". It then listed concrete process changes, including sycophancy evals, an opt-in alpha phase, and blocking launches on qualitative signals even when the metrics look good ([OpenAI, Expanding on what we missed with sycophancy, May 2025](https://openai.com/index/expanding-on-sycophancy/)). The useful parts are the ones this page copies: name the decision that was wrong, say why it seemed right at the time, and change the process, not just the product.

## 3. How the system works

**The decision log.**

| Decision | Day | Why | What would reverse it |
|---|---|---|---|
| V1 serves support reps and HSMs only; Partnerships waits | 5 | High-frequency, lower-risk questions with right answers; Partnerships needs contract permissioning first | Permissioning for contracts and commission terms exists and passes its own leak tests |
| V1 takes no actions; it reads and recommends | 5 | Keeps V1 fully reversible while trust is earned | A V1+ feature proposes an action, with the Day 14 approval design attached |
| HSM-only notes are filtered by role in retrieval, fail-closed | 15 | Job 2 needs the notes; reps must never see them | None in V1; any leak turns the affected job off |
| Both jobs are workflows, not agents | 15 | Each job's steps are knowable in advance; the recommendation set is fixed | The recommendation set stops fitting real hosts (HSM override rate above its limit) |
| Each job has its own checks, test set and gate; Job 1 may launch alone | 19 | Failures differ by job; Job 1 is lower risk and shouldn't wait | Job 2 reaches its targets, and the two launch together from then on |
| Guardrails sized to an internal read-only tool, with no write tools at all | 23 | The real risks are insiders, stale answers and over-trust, not money out | Any write capability is added |
| Each job has its own metrics tree and business case | 28 | Job 1 pays on time saved; Job 2's value is hosts kept, still unmeasured | Job 2's retention link is measured, either way |
| Phased rollout by job, team and market, old tools kept | 29 | Small, reversible steps; clean measurement; a safe off switch | Measured adoption and quality make the old tools unnecessary |

**What changed along the way.** Three decisions were sharpened by later work rather than fixed at the start. The permission line around HSM notes was left open in the scoping document and drawn in the RAG strategy. The assumption that an "assistant with tools" means an agent was tested in the agent design and dropped: both jobs turned out to be workflows. And Job 2's success measure moved from "time saved" to "at-risk hosts acted on", once the business case showed that time saved alone barely pays for it.

**Patterns that held across all thirty days.**

- **Start from the user's problem and the harm, not the technique.** It shaped scoping (Day 5), red-teaming (Day 21) and the metrics tree (Day 24).
- **Prove quality before claiming value.** Evaluation (Days 16-19) came before experiments (Day 26), and experiments before the business case (Days 27-28).
- **Enforce what matters in code, not in a prompt.** Permission filters, credit limits and "no write tools" all follow from this.
- **Measure per slice, not just overall.** Per job (Day 19), per ticket class (Day 25), per language and market (Day 22).
- **Count value only when it's measured.** Retention stays upside until a measurement says otherwise.

**What I'd do differently.**

- **Write the evaluation plan in week one, not week three.** The checks that define "good" should have shaped the RAG and workflow design, not been written after them.
- **Draft the metrics tree at scoping.** Problem-and-users.md left metrics "to be refined"; a rough tree on Day 5 would have made later trade-offs easier to judge.
- **Pick the running example first and keep it.** The lab switched to the Staylane scenario partway through, and every earlier artifact had to be updated.
- **Ground it in public data from the start.** The first drafts used Staylane numbers throughout. A later pass replaced them, wherever a public figure existed, with sourced ones, 37 published figures and 5 public datasets in all, and labelled the rest as estimates. Doing that from Day 1 would have tested each argument against reality sooner.
- **Make more of it runnable earlier.** The promptfoo release gate for Day 16 made one framework concrete; more experiments like it, sooner, would test the frameworks against data rather than reasoning alone.

**What comes next.**

| Next step | First measurable experiment |
|---|---|
| Hands-on evaluation with public data | Run the Day 16 gate on a sample of the Bitext travel questions (31,658 synthetic questions across 33 intents, listed in [data sources](../../data-sources.md)), and report pass rates by intent |
| Job 2 retention measurement | Compare at-risk hosts acted on within five days versus later, during the team rollout |
| V2 candidate: Partnerships | A permission model for contracts tested with a leak-only red-team round before any AI sees the data |
| V2 candidate: actions in Job 2 | One low-risk action (schedule a host call) behind the Day 14 approve pattern, evaluated with the Day 18 scenario suite |

```mermaid
flowchart LR
    A[Days 1-15:\nfoundations, prompts,\nRAG, agents,\ncapstone scope] --> B[Days 16-19:\nevaluation and\ncapstone eval plan]
    B --> C[Days 20-23:\nresponsible AI and\ncapstone guardrails]
    C --> D[Days 24-29:\nmetrics, economics,\nexperiments, launch]
    D --> E[Day 30:\ndecisions, lessons,\nnext experiments]
```

## 4. Risks and trade-offs

- **Hindsight makes past decisions look tidier than they were.** The decision log records the reason given at the time, not the reason that sounds best now.
- **Documents aren't a shipped product.** The outside figures across the lab are sourced in [data sources](../../data-sources.md), but every Staylane figure, from ticket volumes to minutes saved, is an estimate, and nothing here has met real users. The next step is the hands-on experiment, not another framework.
- **A neat log can stop being updated.** If decisions change and the log doesn't, it becomes misleading. Each reversal trigger has an owner who updates the row when it fires.

## 5. How I would measure success

- **North star:** any reader can take a capstone decision and find its reason and the condition that would reverse it, from this page, in under a minute.
- **Supporting metric:** every open question (Job 2 retention, Partnerships permissioning) has an owner and a decision date.
- **Supporting metric:** the first "what comes next" experiment runs and reports real numbers within the next plan's first two weeks.
- **Guardrail metric:** decisions reversed without the log being updated. Target zero.

---
**Related:** [`problem-and-users.md`](problem-and-users.md) · [`rag-strategy.md`](rag-strategy.md) · [`agent-tool-design.md`](agent-tool-design.md) · [`evaluation-plan.md`](evaluation-plan.md) · [`guardrails-and-oversight.md`](guardrails-and-oversight.md) · [`metrics-and-business-case.md`](metrics-and-business-case.md) · [`launch-plan.md`](launch-plan.md)
