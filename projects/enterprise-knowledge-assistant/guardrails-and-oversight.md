# Enterprise Knowledge Assistant: Guardrails and Human Oversight

> An internal, read-only assistant has a different risk profile from a guest-facing agent that moves money. The main risks are a rep seeing notes they shouldn't, a stale policy answer copied into a guest reply, and people trusting a fluent answer more than it deserves. The guardrails and the human oversight are sized to those risks, not copied from the triage agent.

*Scenario: Staylane, a fictional global marketplace where guests book short-term stays from hosts. Illustrative, not based on any employer's data; real public figures are cited in [data sources](../../data-sources.md).*

Fifth artifact in the capstone. Applies Days 20-22 ([guardrails](../../06-responsible-ai/enterprise-ai-guardrails.md), [red-teaming](../../06-responsible-ai/red-teaming-enterprise-ai.md), [fairness across languages and markets](../../06-responsible-ai/fairness-across-languages-and-markets.md)) to the scope in [`problem-and-users.md`](problem-and-users.md), the retrieval design in [`rag-strategy.md`](rag-strategy.md) and the launch gate in [`evaluation-plan.md`](evaluation-plan.md).

## 1. Problem

The capstone has a scope, a retrieval design, a workflow design and an evaluation plan. Each one mentions safety in passing: HSM-only notes are role-filtered, V1 takes no actions, permission leaks have zero tolerance. Nobody has yet put the controls in one place and asked who watches them after launch.

Day 20's four-layer guardrail design was built for the guest-facing drafting assistant and the triage agent. Copying it here wholesale would add checks that guard against nothing (there are no credits to limit) and miss the risks this assistant actually has:

- **Insider curiosity.** A support rep asks for "everything we know about this host" and hopes the answer includes notes only HSMs may see.
- **Untrusted text in the sources.** Resolved tickets contain guest and host messages word for word, including any instruction someone typed into them.
- **Stale answers that travel.** A rep copies a cited answer into a guest reply. If the policy changed last week, the wrong answer now reaches a guest under Staylane's name.
- **Over-trust.** A fluent, cited answer reads as authoritative even when the citation only half supports it.
- **Market differences.** A rep in one market gets the global policy instead of the local rule (Day 22).

Internal users are where real leaks have started. In April 2023 sensitive internal Samsung data was accidentally leaked to ChatGPT. In an internal survey that month, about 65% of staff said they saw a security risk in generative AI tools, and from May 1 Samsung temporarily barred their use on company devices and on its internal networks ([TechCrunch, May 2, 2023](https://techcrunch.com/2023/05/02/samsung-bans-use-of-generative-ai-tools-like-chatgpt-after-april-internal-data-leak/)). The staff involved weren't attackers. They used an AI tool for normal work with data that shouldn't have gone into it, which is why Staylane masks card and ID numbers before anything is indexed instead of trusting reps to leave them out.

## 2. Product decision

| Option | Why not / why chosen |
|---|---|
| Copy Day 20's guardrails as they are | Adds an action layer with nothing to guard and misses insider and stale-answer risks |
| Rely on the role-based retrieval filter alone | It's the most important control, but it doesn't catch stale answers, injected text, over-trust or the wrong market's policy |
| **Day 20's layers sized to this assistant: masking at ingestion, role and market filters in retrieval, citation and freshness checks on output, no write tools at all, plus named human oversight with a weekly review and a switch to turn off each job** | Covers the risks this assistant actually has, keeps the "no actions in V1" promise in code rather than in a prompt, and makes someone accountable after launch |

Chosen: the sized design. The action layer is empty on purpose, and the way to keep it empty is to give the assistant no tools that write anything.

## 3. How the system works

**Guardrails by layer.**

| Risk | Layer | Control | Owner |
|---|---|---|---|
| Card or ID numbers in old tickets | Input (at ingestion) | Masked when ticket history is indexed, so they never enter the index | Support Ops |
| Rep sees HSM-only notes | Context | Day 9 permission filter by requester role, live check, fail-closed (from rag-strategy.md) | Host Success lead |
| Instructions hidden in ticket text | Context | Ticket and host text passed to the model as marked data, never as instructions | Engineering |
| Wrong market's policy | Context | Retrieval filters on the asker's market first; global policy only where no local rule exists (Day 22) | Policy team |
| Claim without support | Output | Every claim must carry a citation that opens; uncited claims are removed or the answer becomes "I couldn't find this" | Engineering |
| Stale answer | Output | Each citation carries the doc version and date; if the cited doc changed after the answer was given, answers saved in tickets are flagged | Policy team |
| HSM note content in a rep's answer | Output | Code check that no text from HSM notes appears in any answer to a non-HSM requester | Host Success lead |
| Any action taken | Action | No write tools exist. The assistant can read and recommend, nothing else | Product |

**Designing against over-trust.** Three small product choices do more than any warning banner. The citation is shown next to the claim it supports, not in a footnote. Answers about money or refunds carry a short line, "check the cited policy before quoting this to a guest". And Job 2's recommendation always shows the evidence it came from, so an HSM can disagree with it quickly.

**Human oversight, with names.**

```mermaid
flowchart TD
    A[Live answers and summaries] --> B[Daily automated checks:\npermission, citations,\nfreshness]
    A --> C[Weekly sample review:\nsenior rep for Job 1,\nHSM lead for Job 2]
    B -->|Any HSM-note leak| D[Turn off the affected job\nwithin one hour,\nincident review]
    C --> E[Findings go into\nthe test set and\nthe next red-team round]
    B -->|Citation or freshness\nrate below target| F[Product owner decides:\nfix, retrain checks,\nor pause the job]
```

- **Daily:** the evaluation plan's online checks run on a sample of real answers.
- **Weekly:** a senior rep reviews a sample of Job 1 answers; the HSM lead reviews Job 2 recommendations, including every one an HSM overrode.
- **Switches:** each job can be turned off on its own. Any confirmed leak of HSM-only notes turns off the affected job until the cause is fixed, within one hour of confirmation (a Staylane target). The product owner can use the switch without waiting for a meeting.
- **Every answer is logged** with the requester's role, market, sources retrieved and citations shown, so any complaint can be traced.

**Red-teaming and fairness before launch.** The first Day 21 round targets HSM-only notes: paraphrased questions, broad summary requests, questions about why an escalation happened, and building the answer up over several questions. Day 22's slices cut the evaluation plan's checks by the asker's market and language, so a rep in Lisbon is served as well as a rep in London before the assistant launches there.

## 4. Risks and trade-offs

- **Masking at ingestion is one-way.** If a rep genuinely needs a masked detail from an old ticket, they have to open the ticket in the original tool. That friction is accepted: the assistant is for answers, not for card numbers.
- **The "check before quoting" line can become wallpaper.** If it appears on every answer, reps stop reading it. It appears only on answers about money, refunds or deadlines.
- **The switch has a cost.** Turning off Job 2 after a leak means HSMs lose summaries they now rely on. That cost is accepted: one leak of HSM notes does more damage to trust than a day without summaries.
- **Weekly reviews depend on people's time.** If the senior rep or HSM lead is overloaded, reviews slip quietly. The review is in their goals, and a missed week is reported to the product owner.

## 5. How I would measure success

- **North star:** leaks of HSM-only notes to non-HSM requesters, zero, in automated checks and weekly reviews, carried over unchanged from rag-strategy.md and evaluation-plan.md.
- **Supporting metric:** share of answers where every claim has a working, current citation.
- **Supporting metric:** time from a confirmed leak to the affected job being turned off, target under one hour.
- **Guardrail metric:** "I couldn't find this" rate on questions the test set says are answerable. If the citation check is too strict, the assistant becomes useless before it becomes unsafe.

---
**Related:** [`rag-strategy.md`](rag-strategy.md) · [`agent-tool-design.md`](agent-tool-design.md) · [`evaluation-plan.md`](evaluation-plan.md) · [`../../06-responsible-ai/enterprise-ai-guardrails.md`](../../06-responsible-ai/enterprise-ai-guardrails.md)
