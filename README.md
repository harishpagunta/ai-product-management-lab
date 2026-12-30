# AI Product Management Lab

A collection of product thinking, system design, evaluation frameworks, and hands-on experiments focused on building useful, measurable, and responsible AI products.

## The running example

Every artifact follows one fictional company, **Staylane**: a global marketplace where guests book short-term stays from independent hosts and professional property managers. Travel stays are easy to picture (book, cancel, check in, ask for a refund), and the support problems behind them are real at Airbnb and Booking.com scale.

Staylane is invented, but wherever a number matters the lab uses real public data or figures that companies have published, with sources and licences in [`data-sources.md`](data-sources.md). Staylane's own internal numbers are labelled as estimates. New artifacts continue the same Staylane story.

## Focus Areas

- AI Product Strategy
- LLM-Based Product Experiences
- RAG and Knowledge Retrieval
- Agentic Workflows
- AI Evaluation
- Human-in-the-Loop Systems
- Responsible AI and Guardrails
- AI System Design
- Product Metrics and Experimentation
- AI Product Economics

## Product Principles

The work in this repository is guided by a few principles:

- Start with the user problem, not the model
- Use AI only where it creates meaningful product value
- Design for uncertainty, failure, and human oversight
- Evaluate outputs systematically
- Balance quality, latency, cost, and trust
- Make product decisions explainable and measurable

## Licence

- **Writing** (the artifacts, notes and other text): [CC BY 4.0](LICENSE). You can reuse and adapt it, including commercially, as long as you credit Harish Pagunta and link back here.
- **Code** (such as [`05-ai-evaluation/staylane-evals/`](05-ai-evaluation/staylane-evals/)): [MIT](LICENSE-CODE).
- Third-party datasets and figures listed in [`data-sources.md`](data-sources.md) keep their own licences.

## Work

Every artifact answers five questions: **Problem → Product decision → How the system works → Risks and trade-offs → How I would measure success.** Scenarios use one fictional company, Staylane, and are illustrative, not based on any employer's data; real figures are cited in [`data-sources.md`](data-sources.md).

| Area | Focus |
| --- | --- |
| `01-ai-product-foundations/` | Choosing the right intelligence layer, and when not to use GenAI |
| `02-prompt-context-design/` | Prompt vs context, contextual AI experiences |
| `03-rag-knowledge-retrieval/` | RAG design, failure modes, retrieval quality |
| `04-agentic-workflows/` | Workflow vs agent, tool use, recovery, human approval — learning area, not claimed as production work |
| `05-ai-evaluation/` | Output evaluation frameworks and scorecards |
| `06-responsible-ai/` | Enterprise guardrails and human oversight |
| `07-ai-product-metrics/` | Metrics trees, quality vs cost vs latency |
| `projects/enterprise-knowledge-assistant/` | End-to-end case: Staylane's internal assistant for support reps and Host Success Managers |
| `data-sources.md` | Public datasets and published figures used across the lab, with licences |

### Published

Artifacts are listed here as they are published. Days 1 to 15 were written in October and November 2026. Days 16 to 30 were written in December 2026 and published in batches, so several share a commit date. Between December 18 and 30, 2026, every day was reworked in place, in order, with real public figures and at least one real case; figures about Staylane itself are labelled as estimates.

- [`01-ai-product-foundations/choosing-the-right-intelligence-layer.md`](01-ai-product-foundations/choosing-the-right-intelligence-layer.md) — a decision framework for picking rules engines, classic ML, or GenAI for a given job, illustrated through a guest support-ticket routing scenario, grounded in the token/context-window/temperature mechanics that explain why GenAI behaves the way it does.
- [`01-ai-product-foundations/when-not-to-use-genai.md`](01-ai-product-foundations/when-not-to-use-genai.md) — a checklist for when GenAI is technically possible but still the wrong choice, illustrated through a cancellation-policy lookup scenario contrasting search/retrieval with a GenAI chat layer.
- [`01-ai-product-foundations/ai-product-decision-checklist.md`](01-ai-product-foundations/ai-product-decision-checklist.md) — a five-part checklist (value, feasibility, data readiness, risk, reversibility) for deciding whether to build an AI feature at all, illustrated through a drafter for outreach to hosts at risk of leaving.
- [`projects/enterprise-knowledge-assistant/problem-and-users.md`](projects/enterprise-knowledge-assistant/problem-and-users.md) — problem, users, and jobs-to-be-done for a multi-week enterprise knowledge assistant capstone: scoping V1 to a support and Host Success wedge and explicitly excluding host contracts and payout data until permissioning catches up.
- [`projects/enterprise-knowledge-assistant/rag-strategy.md`](projects/enterprise-knowledge-assistant/rag-strategy.md) — applying the RAG design, permission, and quality-monitoring lessons from earlier artifacts to the capstone's two V1 jobs, drawing a role-based permission line around notes only Host Success Managers may see that the scoping doc had left open.
- [`projects/enterprise-knowledge-assistant/agent-tool-design.md`](projects/enterprise-knowledge-assistant/agent-tool-design.md) — applying the workflow-vs-agent test to the capstone's two V1 jobs, finding both are workflows (not agents) once "no autonomous actions in V1" is taken seriously, with the simpler failure-recovery and approval design that follows from read-only tools.
- [`02-prompt-context-design/prompt-vs-context.md`](02-prompt-context-design/prompt-vs-context.md) — a diagnostic for separating prompt problems, context problems, and genuine model-capability limits, illustrated through a support-ticket-drafting assistant that needed structured output instead of free text.
- [`02-prompt-context-design/contextual-ai-experience-design.md`](02-prompt-context-design/contextual-ai-experience-design.md) — why surface placement, citations, and calibrated trust cues decide whether an AI feature is actually trusted and used, illustrated by adding inline placement, sourcing, and a confidence-gated UI to the support-ticket-drafting assistant.
- [`03-rag-knowledge-retrieval/rag-for-product-managers.md`](03-rag-knowledge-retrieval/rag-for-product-managers.md) — why most "bad AI answer" bugs are retrieval bugs, illustrated by replacing manual excerpt paste-in with hybrid search and reranking in the support-ticket-drafting assistant's policy lookups.
- [`03-rag-knowledge-retrieval/rag-system-design.md`](03-rag-knowledge-retrieval/rag-system-design.md) — why ingestion, freshness, and permissions are separate failure modes from retrieval quality, illustrated by adding permission-aware retrieval and incremental re-indexing as the support-ticket-drafting assistant's policy library expands into Trust & Safety and Legal documents.
- [`03-rag-knowledge-retrieval/rag-failure-modes.md`](03-rag-knowledge-retrieval/rag-failure-modes.md) — a six-category failure-mode taxonomy for diagnosing "bad AI answer" reports (retrieval miss, ranking failure, freshness failure, permission failure, grounded-but-wrong generation, context overload), with a triage order for the support-ticket-drafting assistant.
- [`03-rag-knowledge-retrieval/retrieval-quality-scorecard.md`](03-rag-knowledge-retrieval/retrieval-quality-scorecard.md) — a lightweight weekly scorecard (precision, proxied recall, groundedness) for catching RAG regressions before rep complaints surface them, routed into the failure-mode taxonomy when a metric dips.
- [`04-agentic-workflows/workflow-vs-agent.md`](04-agentic-workflows/workflow-vs-agent.md) — a decision framework for choosing between normal software, a fixed workflow, and a true agent, illustrated by a failed-check-in credit feature that looks agent-like but is better served by a fixed workflow with LLM-powered steps.
- [`04-agentic-workflows/agent-tool-use-system-design.md`](04-agentic-workflows/agent-tool-use-system-design.md) — a system design for agent tool calling, memory, state, and bounded planning, illustrated by a ticket-triage agent with a narrow tool surface, session-scoped memory, an explicit audit log, and a capped tool-call budget that defaults to escalation.
- [`04-agentic-workflows/agent-failure-and-recovery.md`](04-agentic-workflows/agent-failure-and-recovery.md) — a per-tool retry policy, per-call credential scoping, and a compensation-or-flag rule for partial failures, illustrated by the ticket-triage agent handling a timed-out tool call and a partially-completed multi-step action.
- [`04-agentic-workflows/human-approval-patterns.md`](04-agentic-workflows/human-approval-patterns.md) — why "human in the loop" is really four different patterns (approve, edit, escalate, audit) with different costs and risks, mapped to the ticket-triage agent's action types by cost, reversibility, and frequency.
- [`05-ai-evaluation/ai-evaluation-framework.md`](05-ai-evaluation/ai-evaluation-framework.md) — an error-analysis-first evaluation framework that turns recurring failure modes into binary pass/fail checks (code, calibrated LLM judge, human), runs them offline as a release gate and online on sampled traffic, and absorbs the Day 10 retrieval scorecard for the support-ticket-drafting assistant. Includes a runnable promptfoo release gate in [`05-ai-evaluation/staylane-evals/`](05-ai-evaluation/staylane-evals/).
- [`05-ai-evaluation/eval-test-sets-and-llm-judges.md`](05-ai-evaluation/eval-test-sets-and-llm-judges.md) — how to build a stratified eval test set (routine traffic, known failures, edge cases, permission-sensitive queries, reviewed synthetic top-up) with double-labelled ground truth, and how to calibrate an LLM judge per check by reporting failure-catch and good-draft-pass rates separately instead of one inflated agreement number.
- [`05-ai-evaluation/evaluating-agents.md`](05-ai-evaluation/evaluating-agents.md) — a scenario-suite approach to evaluating the ticket-triage agent: mocked tools, outcome checks plus must/must-not path assertions, injected tool faults to test recovery, and repeat runs, because the final answer alone can't show whether the path was safe.
- [`projects/enterprise-knowledge-assistant/evaluation-plan.md`](projects/enterprise-knowledge-assistant/evaluation-plan.md) — the capstone's evaluation plan: a shadow pilot for error analysis, separate checks and test sets for the cited-answer and account-summary jobs, explicit credit for "I couldn't find this" and "none fit", and a launch gate with zero tolerance on leaks of Host Success Manager notes that lets Job 1 launch before Job 2.
- [`06-responsible-ai/enterprise-ai-guardrails.md`](06-responsible-ai/enterprise-ai-guardrails.md) — layered guardrails at four points (input, context, output, action) for Staylane's drafting assistant and triage agent: masking card and ID numbers, treating guest and host text as data, checking every refund or credit promise against policy in code, and enforcing credit limits in the tool itself so a fooled model still can't act.
- [`06-responsible-ai/red-teaming-enterprise-ai.md`](06-responsible-ai/red-teaming-enterprise-ai.md) — a red-team round before every major launch for Staylane's drafting assistant and triage agent: attacks planned from harms and tried at every entry point, a mixed team of support reps, Trust & Safety, security and engineering, a note of which guardrail layer stopped each attack, and every attack that works turned into a permanent regression test.
- [`06-responsible-ai/fairness-across-languages-and-markets.md`](06-responsible-ai/fairness-across-languages-and-markets.md) — why a blended pass rate hides worse service for some languages and markets, and how Staylane measures every release-blocking check per language and booking market, blocks releases on unexplained gaps, makes money and date checks locale-aware, retrieves the local policy first, and launches market by market.
- [`projects/enterprise-knowledge-assistant/guardrails-and-oversight.md`](projects/enterprise-knowledge-assistant/guardrails-and-oversight.md) — the capstone's guardrails and human oversight, sized to an internal read-only assistant: masking at ingestion, role and market filters in retrieval, citation and freshness checks on output, no write tools at all, named weekly reviewers, and a switch per job that turns it off within an hour of any leak of Host Success Manager notes.
- [`07-ai-product-metrics/ai-metrics-tree.md`](07-ai-product-metrics/ai-metrics-tree.md) — a metrics tree for the drafting assistant, from support cost per booking down to Day 16 check pass rates: one north star (tickets resolved without reopening, per rep hour), driver metrics for adoption, quality in use and efficiency, guardrails alongside, and every metric paired with the one that would expose gaming.
- [`07-ai-product-metrics/quality-cost-latency-tradeoffs.md`](07-ai-product-metrics/quality-cost-latency-tradeoffs.md) — choosing the cheapest setup that is good enough and fast enough, per ticket class: a quality floor and time limit for each class, a small model for routine tickets and a large one for policy and complex tickets, drafts prepared before the rep opens the ticket, and an automatic retry on the large model when a cheap draft fails the checks.
- [`07-ai-product-metrics/experimenting-with-ai-features.md`](07-ai-product-metrics/experimenting-with-ai-features.md) — how to prove the capstone knowledge assistant actually helps, not just that it's right: randomizing by team because reps carry what they learn into control tickets, switching teams on in random waves so the travel season drops out, freezing the model during the test, separating the learning period, and keeping a small holdout for a quarter.
- [`07-ai-product-metrics/ai-product-economics.md`](07-ai-product-metrics/ai-product-economics.md) — unit economics per resolved ticket instead of a headcount headline: the full cost stack (calls, checks, credits the agent gives away, human review, evaluation, safety work, team), value counted only once an experiment measures it, a worked example with break-even volume and a range for key assumptions, and the human path kept in the budget.
- [`projects/enterprise-knowledge-assistant/metrics-and-business-case.md`](projects/enterprise-knowledge-assistant/metrics-and-business-case.md) — the capstone's metrics and business case, one per job: a metrics tree for cited answers and one for account summaries, worked economics showing Job 1 pays for itself while Job 2 barely does on time saved, and a plan to measure Job 2's real value (hosts kept) before a funding decision in two quarters.
- [`projects/enterprise-knowledge-assistant/launch-plan.md`](projects/enterprise-knowledge-assistant/launch-plan.md) — the capstone's launch and rollout plan: phases by job, team and market, each with rules for going forward and going back, a readiness checklist with owners, rep training on when not to trust the assistant, old tools kept during rollout, and a fixed daily-to-quarterly operating rhythm after launch.
- [`projects/enterprise-knowledge-assistant/retrospective.md`](projects/enterprise-knowledge-assistant/retrospective.md) — Day 30: the capstone's decision log (each decision with its day, reason and what would reverse it), what changed along the way, the patterns that held across all thirty days, what I'd do differently, and the next steps with their first measurable experiment.
