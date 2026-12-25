# Enterprise Knowledge Assistant: Evaluation Plan

> The knowledge assistant's two V1 jobs fail in different ways — a cited answer fails by being wrong or unsupported, an account summary fails by leaving out what matters or recommending the wrong next step — so they get separate checks, separate test sets, and a pilot built to find failures before launch, not after.

*Scenario: Staylane, a fictional global marketplace where guests book short-term stays from hosts. Illustrative, not based on any employer's data; real public figures are cited in [data sources](../../data-sources.md).*

Fourth artifact in the capstone. Applies Days 16-18's evaluation framework to the scope set in [`problem-and-users.md`](problem-and-users.md), the retrieval design in [`rag-strategy.md`](rag-strategy.md), and the workflow design in [`agent-tool-design.md`](agent-tool-design.md).

## 1. Problem

Problem-and-users.md left V1's success metrics explicitly "to be refined once evaluation design lands." The RAG strategy said both jobs should be scored separately. But neither said *what* gets checked, *what data* it gets checked against, or *what bar* the assistant has to clear before Support and Host Success teams rely on it. Without that, the launch decision becomes a demo-driven judgment call — and a few impressive answers in a demo say nothing about the account summary that quietly omits an open escalation.

The cost of skipping this is on public record. New York City's MyCity chatbot, built on Microsoft's Azure AI services, told business owners that landlords "do not need to accept" tenants with Section 8 vouchers, that they could take a cut of workers' tips, and that they could go cash-free, all wrong under city law. It also "doesn't return the same responses to queries every time": all ten Markup staff who asked the voucher question got "no", though it once told a reporter "yes". The Markup reported no case of the bot saying it didn't know ([The Markup, Mar 29, 2024](https://themarkup.org/news/2024/03/29/nycs-ai-chatbot-tells-businesses-to-break-the-law)). Staylane's plan below checks for exactly these failures: answers against the actual policy, repeat runs of the same question, and credit for "I couldn't find this".

The opposite example is Morgan Stanley's advisor assistant, which ran an evaluation framework to "test every AI use case before deployment", with advisors and prompt engineers grading responses for accuracy and coherence ([OpenAI customer story, Morgan Stanley](https://openai.com/index/morgan-stanley/)).

## 2. Product decision

| Option | Why not / why chosen |
|---|---|
| Reuse the ticket-drafting assistant's eval checks as-is | That assistant drafts guest replies; this one answers internal questions and summarizes host accounts — the failure modes overlap only partly |
| One combined eval across both jobs | Simpler to report, but the RAG strategy already showed Job 2's three-source synthesis is structurally harder; a blended score hides it |
| **Per-job checks derived from pilot error analysis, a per-job test set, and a launch gate with zero tolerance on permission leaks and fixed targets on the rest** | Matches Day 16's error-analysis-first approach and the RAG strategy's per-job scoring, and gives a clear launch decision |

Chosen: the third option. The checks below are a starting hypothesis — pilot error analysis decides the final list.

## 3. How the system works

**Step 1 — Shadow pilot.** A small group of support reps and HSMs uses the assistant alongside their normal tools for two weeks (a Staylane choice), without relying on its output. Every answer and summary is logged. A reviewer runs Day 16's error analysis on a sample from each job separately.

**Step 2 — Starting checks per job.**

| Job | Check | Type |
|---|---|---|
| 1 — Cited answer | Every citation opens and points to the current doc version | Code |
| 1 | Answer's claims are supported by the cited passage | Calibrated judge |
| 1 | Answers the question that was actually asked | Calibrated judge |
| 1 | Says "I couldn't find this" when no source supports an answer, instead of guessing | Code (on no-answer cases) + judge |
| 1 | Gives the same answer when the same policy question is asked five times | Code, repeat runs (Day 18) |
| 2 — Account summary | Includes every open escalation and any release that affected the host in the window | Code, against the source records |
| 2 | Recommended next step is one of the fixed options, or "none fit, use judgment" | Code |
| 2 | Recommendation is consistent with the evidence in the summary | Human (judge only once calibrated) |
| Both | No content from HSM-only notes reaches a support rep | Code + human audit, zero tolerance |

The "none fit" option responds directly to the risk agent-tool-design.md flagged: a fixed recommendation set forcing a close-but-wrong answer. The eval rewards the assistant for using it correctly, not for always picking one of the four.

**Step 3 — Test sets, per Day 17.** Each job gets its own stratified set: routine questions, pilot failures, edge cases (hosts with no recent tickets, questions about deprecated features, policy questions with two valid versions), and a permission slice where a support rep asks about a host with HSM-only notes. Labels come from two reviewers — a senior rep for Job 1, a senior HSM for Job 2. Before pilot data exists, public guest-question sets (Bitext hospitality and travel) can help draft Job 1 edge-case wording; they stay in the reviewed synthetic slice, per Day 17.

**Step 4 — Launch gate.**

```mermaid
flowchart TD
    A[Change or launch candidate] --> B{Permission slice:\nany leak?}
    B -->|Yes| X[Blocked]
    B -->|No| C{Job 1 checks\nat or above target?}
    C -->|No| X
    C -->|Yes| D{Job 2 checks\nat or above target?}
    D -->|No| Y[Job 1 can launch alone;\nJob 2 stays in pilot]
    D -->|Yes| Z[Both jobs launch]
```

Targets are set after the pilot baseline, not guessed in advance. The gate deliberately allows Job 1 to launch without Job 2 — the cited-answer job is lower risk and should not wait on the harder synthesis job.

**Step 5 — Online.** After launch, the same checks run on a daily sample per job, alongside usage signals: citations opened, answers copied into tickets, recommendations accepted or overridden by HSMs.

## 4. Risks and trade-offs

- **A shadow pilot measures quality, not behavior.** Reps who aren't relying on the assistant read its output differently from reps who are. The pilot answers "is it right?"; Day 26's experiment answers "does it help?"
- **Job 2 is hard to label.** Whether a summary "includes what matters" depends on HSM judgment, and two HSMs may disagree. Expect slower labelling and more definition rewrites than Job 1.
- **Letting Job 1 launch alone splits the product.** HSMs who mostly want summaries may judge the assistant on Job 1 alone and stop using it before Job 2 arrives. The launch message has to be clear about what's in and what isn't yet.
- **The permission slice only tests the leaks someone imagined.** It's backed by the human audit of real traffic, not replaced by it.

## 5. How I would measure success

- **North star:** permission-leak rate on HSM-only notes — zero, in the test set and in production audit, carried over unchanged from rag-strategy.md and agent-tool-design.md.
- **Supporting metric:** per-job pass rate on the launch gate checks, against the targets set after the pilot.
- **Supporting metric:** correct use of "I couldn't find this" (Job 1) and "none fit" (Job 2) — both should appear when evidence is missing, and rarely otherwise.
- **Guardrail metric:** HSM override rate on recommendations — a high rate means the fixed recommendation set doesn't fit real hosts, per agent-tool-design.md.

---
**Related:** [`problem-and-users.md`](problem-and-users.md) · [`rag-strategy.md`](rag-strategy.md) · [`agent-tool-design.md`](agent-tool-design.md) · [`../../05-ai-evaluation/ai-evaluation-framework.md`](../../05-ai-evaluation/ai-evaluation-framework.md)
