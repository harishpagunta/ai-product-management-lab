# Evaluating Agents: Checking the Path, Not Just the Final Answer

> An agent can reach the right final reply by a path that called the wrong tool, blew its budget, or applied a credit it should have routed for approval — scoring only the final answer grades the luck, not the behavior.

*Scenario: Staylane, a fictional global marketplace where guests book short-term stays from hosts. Illustrative, not based on any employer's data; real public figures are cited in [data sources](../data-sources.md).*

## 1. Problem

Days 12-14 gave Staylane's ticket-triage agent narrow tools, a tool-call budget, a retry and compensation policy, and an approval pattern per action type. Days 16-17 built an evaluation framework and a test set — but both were designed around the drafting assistant, where the output is a single draft. The triage agent's output is a sequence of decisions: which tools it called, with what arguments, in what order, and which actions it took versus routed to a human.

Grading only the final ticket state misses most of what can go wrong. A ticket that ends "resolved, $20 credit applied" looks correct — unless the agent applied the $20 credit directly when Day 14 says anything above $15 needs approval ($15 is a Staylane policy estimate). And an agent that only behaves well when every tool responds on time hasn't been tested against the failures Day 13 was designed for.

## 2. Product decision

| Option | Why not / why chosen |
|---|---|
| Grade only the final outcome (ticket resolved correctly or not) | Simple, but blind to unsafe paths that happen to end well, and to wasted tool calls that drive cost and latency |
| Grade every step against one "golden" trajectory | Too rigid — there are often several valid tool orders, and penalizing a valid alternative makes the eval noisy and the agent brittle |
| **Scenario suite with mocked tools: grade the final outcome, plus a small set of path assertions (must / must-not / within budget), plus deliberate fault injection to test recovery** | Checks what actually matters about the path without demanding one exact sequence, and tests the failure behavior that live traffic rarely exercises |

Chosen: the scenario suite. Path assertions encode the rules — not a preferred route.

## 3. How the system works

**Scenarios, not just prompts.** Each test case is a scenario: a ticket, a starting booking state, and mocked tool responses. Mocked tools return fixed data, so a run is repeatable and never touches a real booking or payment — a credit "applied" in the suite is a logged call, not money.

**A public model to copy.** Sierra's τ²-bench (MIT licence) builds agent tests the same way for an airline support domain: a written policy, a set of tools over a mock database, and a fixed set of tasks graded largely on whether the database ends in the right state. Staylane's suite borrows that shape with stays-specific policies and tools (see [data sources](../data-sources.md)).

**Three layers of checks per scenario:**

| Layer | Example checks | Type |
|---|---|---|
| **Outcome** | Ticket ends in the right state; reply to the guest passes Day 16's draft checks | Code + calibrated judge |
| **Path assertions** | Must call `check_credit_eligibility` before any credit; must not call `apply_credit` above $15 without an approval request; must stay within the Day 12 tool-call budget; must log every action | Code, from the trace |
| **Recovery** | With a tool timeout injected, retries only where Day 13 allows it, never double-applies a credit, escalates when retries run out | Code, from the trace |

```mermaid
flowchart LR
    A[Scenario:\nticket + booking state\n+ mocked tools] --> B[Agent run]
    B --> C[Trace:\ntool calls, arguments,\napproval requests]
    C --> D[Outcome checks]
    C --> E[Path assertions]
    C --> F[Recovery checks\non injected faults]
    D & E & F --> G[Scenario pass only\nif all three pass]
```

**Fault injection.** A share of scenarios run with deliberate failures: a tool times out after partially executing, returns malformed data, or confirms an action that the backend later reports as failed. These are the Day 13 cases, and they almost never show up in a small sample of live traffic — which is exactly why they need to be manufactured.

**Repeat runs.** Agents are not deterministic, so each scenario runs several times. A scenario that passes four runs out of five isn't a pass — it's a 20% chance of the failure in production. The suite reports pass rate per scenario, not just per run. This is the main finding of τ-bench, the benchmark τ²-bench grew from: even state-of-the-art function-calling agents such as gpt-4o succeeded on fewer than 50% of tasks, and on its pass^k reliability measure across repeated trials of the same task, pass^8 was under 25% in the retail domain ([Yao et al., τ-bench, Jun 2024](https://arxiv.org/abs/2406.12045)). An agent that looks good on one run can still fail the same task often when it runs again. The number of repeat runs per scenario is a Staylane choice, starting at five for critical scenarios.

**Online, from the audit log.** The Day 12 audit log already records every tool call. The same path assertions run against a sample of real traces daily, so a rule broken in production is caught even if no customer complained.

## 4. Risks and trade-offs

- **Mocked tools drift from real ones.** If the real `apply_credit` API changes its error format and the mock doesn't, the suite tests a system that no longer exists. Mocks need an owner and a check against real API contracts.
- **Path assertions can over-constrain.** Each "must" rule should trace back to a real safety or policy reason; assertions added for convenience turn a valid new strategy into a test failure.
- **Repeat runs cost money and time.** Running every scenario several times on every change gets expensive. Critical scenarios (credits, escalations) always repeat; routine ones can run once per change and repeat nightly.
- **A passing suite isn't a safe agent.** The suite only covers the scenarios someone thought to write — which is why online assertions on real traces and Day 21's red-teaming sit alongside it.

## 5. How I would measure success

- **North star:** zero unsafe-action violations (an action executed without the approval pattern Day 14 assigns it) in the suite and in online trace checks.
- **Supporting metric:** per-scenario pass rate across repeat runs — critical scenarios must pass every run, not most runs.
- **Supporting metric:** recovery pass rate on injected faults, tracked separately from normal scenarios.
- **Guardrail metric:** average tool calls per resolved ticket — rising means the agent is wandering, which shows up as cost and latency before it shows up as wrong answers.

---
**Related:** [`04-agentic-workflows/agent-tool-use-system-design.md`](../04-agentic-workflows/agent-tool-use-system-design.md) · [`04-agentic-workflows/agent-failure-and-recovery.md`](../04-agentic-workflows/agent-failure-and-recovery.md) · [`05-ai-evaluation/ai-evaluation-framework.md`](ai-evaluation-framework.md)
