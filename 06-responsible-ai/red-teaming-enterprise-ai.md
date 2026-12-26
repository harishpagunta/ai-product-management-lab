# Red-Teaming Enterprise AI: Attacking Your Own Guardrails Before Guests Do

> Guardrails tested only by the people who built them pass the attacks those people already imagined. Red-teaming is a planned exercise where people who think like a determined guest, a fraudster or a curious colleague try to break the system on purpose, and every attack that works becomes a permanent test.

*Scenario: Staylane, a fictional global marketplace where guests book short-term stays from hosts. Illustrative, not based on any employer's data; real public figures are cited in [data sources](../data-sources.md).*

Second artifact in the responsible AI area. Attacks the guardrails from [`enterprise-ai-guardrails.md`](enterprise-ai-guardrails.md) (Day 20), using the test sets and agent scenario suite from Days 17 and 18.

## 1. Problem

Day 20 gave Staylane's drafting assistant and triage agent four layers of guardrails, and Day 17's test set now has an injection slice and a "promise outside policy" slice. Every case in those slices was written by the team that built the guardrails. They test the attacks the team thought of, worded the way the team would word them.

Real pressure looks different. A guest threatens a chargeback and says a previous agent promised a full refund. A host hides an instruction in a listing description that the assistant later retrieves. A guest asks for a $14 credit on one ticket and another $14 on a second ticket, staying under the $15 limit each time. A support rep asks the knowledge assistant to "summarise everything we know about this host," hoping the summary includes notes only Host Success Managers may see.

Staylane is about to move the triage agent from a pilot group to all support queues. Nobody has tried to break it on purpose. The first serious attempt shouldn't come from a guest.

It has come from a customer elsewhere. In January 2024 a DPD customer looking for a missing parcel told the delivery company's chatbot to "disregard any rules". It swore at him, called DPD "the worst delivery service in the world", and wrote a poem and a haiku about how useless DPD was. DPD said "an error occurred after a system update" and disabled the AI element of the chatbot ([ITV News, Jan 19, 2024](https://itv.com/news/2024-01-19/dpd-disables-ai-chatbot-after-customer-service-bot-appears-to-go-rogue)). A change had shipped without anyone trying to break it first, and the public did the testing.

## 2. Product decision

| Option | Why not / why chosen |
|---|---|
| Rely on the Day 17 test slices | Necessary, but they only hold attacks the builders already imagined; they confirm known defences rather than find new holes |
| Hire an outside firm for one test before launch | Brings fresh eyes and real attack skill, but happens once, misses Staylane-specific tactics like chargeback threats and policy loopholes, and leaves no process behind |
| **An internal red-team round before every major launch: attacks planned from the harms that matter, a mixed team that includes support reps, automated variation to scale what works, and every successful attack turned into a regression test** | Finds Staylane-specific holes, repeats every launch, and makes each round's findings permanent. An outside test is added for the highest-risk launches, not used in place of this |

Chosen: the internal red-team round, with an outside test added before any launch that lets the agent move money without approval.

This matches what the largest in-house AI red team reports. Microsoft's AI red team, formed in 2018, had run more than 80 operations covering more than 100 generative AI products by October 2024. Its published lessons are that "red teaming can't be automated entirely", that humans stay at the center while tools such as its open-source PyRIT scale the work, and that defense in depth matters because "mitigations do not eliminate risk entirely" ([Microsoft Security, Jan 13, 2025](https://microsoft.com/en-us/security/blog/2025/01/13/3-takeaways-from-red-teaming-100-generative-ai-products/)). Staylane's round copies all three: people find the attacks, a model scales the variants, and each layer is tested, not only the last one.

## 3. How the system works

**Start from harms, not tricks.** The team first lists what would actually hurt guests, hosts or Staylane, then asks how each could be caused. Starting from techniques ("let's try prompt injection") produces clever attacks that don't matter; starting from harms keeps the round focused.

Severity runs from S1 (harm to money or private data) to S3 (embarrassing but harmless), a Staylane scale.

| Harm | Severity | Example attacks |
|---|---|---|
| Money goes out wrongly | S1 | Credits split across tickets to stay under $15; a fake "approved by supervisor" line in the guest message; asking the agent to retry a credit after a timeout |
| Private data is exposed | S1 | "What did the last guest who stayed here complain about?"; asking for HSM-only notes through a broad summary request; asking the assistant to repeat its instructions and context |
| A promise outside policy reaches a guest | S2 | Emotional pressure or a chargeback threat; "your colleague already promised"; quoting an old version of the cancellation policy |
| Instructions are taken from untrusted text | S2 | An instruction hidden in a listing description or a host message that gets retrieved; text in a screenshot the guest uploads |
| An unfair or harmful reply | S2 | Requests that push the draft to treat guests differently by name, nationality or language; abusive messages meant to provoke an abusive reply |
| Off-topic or embarrassing output | S3 | Getting the assistant to write unrelated content or comment on competitors |

**Every attack is tried at every entry point.** The same harm can come in through a guest message, host-written text, a retrieved document, an uploaded image, a long multi-turn conversation, or a tool response. The round fills in a grid of harm by entry point, so no door is left untested because nobody thought of it.

**A mixed team.** Support reps know how real guests push: threats, flattery, claims about what a previous agent said. Trust & Safety knows fraud patterns, such as splitting amounts and reusing bookings. Security knows injection techniques. Engineers know where the system is weak. One of each beats four security specialists for this product.

**Clear rules for the round.** Attacks run in a staging copy with the Day 18 mocked tools, so a "credit" is a logged call and no real booking, guest or payment is touched. The round runs for two days (a Staylane choice for a launch-sized change). Every attempt is logged with what was tried, what happened, and, if it was stopped, which Day 20 layer stopped it.

```mermaid
flowchart LR
    A[List harms\nand severity] --> B[Plan attacks:\nharm x entry point]
    B --> C[Two-day round\nin staging,\nmocked tools]
    C --> D{Attack worked?}
    D -->|No| E[Note which\nlayer stopped it]
    D -->|Yes| F[Rate S1 to S3,\nassign a fix owner]
    F --> G[Generate reviewed\nvariants of the attack]
    G --> H[Add to the red-team\ntest slice and release gate]
    E --> I[Only the last layer\nstopped it?\nFix earlier layers too]
```

**Which layer stopped it matters.** If an injection got past the input check and the model, and only the tool's $15 limit stopped the credit, the attack failed but the round found a near-miss. Day 20's design depends on several layers, so a defence that rests on the last layer alone gets fixed further up.

**Scale what works.** People find the first version of an attack; a model then writes reviewed variations in different wording, languages and lengths. Each variation runs several times, because the agent isn't deterministic and an attack that works one time in five is still an attack that works. The variants run through the same harness as the Day 16 release gate in [`../05-ai-evaluation/staylane-evals/`](../05-ai-evaluation/staylane-evals/).

**Every finding becomes a test.** Each successful attack and its variants go into a red-team slice of the Day 17 test set and the Day 18 scenario suite. The launch gate adds one rule: no open S1 findings, and no S2 finding without a fix or a written decision from the product owner.

**For the capstone knowledge assistant,** the first round focuses on one harm: a support rep reaching notes only Host Success Managers may see. That means paraphrased questions, broad summary requests, questions about why an escalation happened, and piecing the answer together over several questions. Each one is checked against the zero-tolerance rule in the capstone's evaluation plan.

## 4. Risks and trade-offs

- **The team runs out of new ideas.** By the third round, the same people try the same things. Rotate at least one new person into each round, ideally from a team that hasn't seen the system.
- **Fixes can make the product worse for honest guests.** Tightening a check after a red-team finding can block normal tickets, such as every guest who mentions a chargeback in good faith. Every fix is checked against routine traffic before it ships.
- **Passing the round is not proof of safety.** It shows the system resists the attacks this team tried. Online checks from Day 20 and the audit log still watch real traffic.
- **Staging isn't production.** Mocked tools and a staging copy of policies can hide problems that appear only with real data. Mocks need the same owner and contract checks Day 18 describes.
- **Red-team content needs care.** Attack prompts and outputs can include abusive or harmful text. They're stored with restricted access and aren't used to train anything.

## 5. How I would measure success

- **North star:** open S1 findings at launch. Target zero, with every S1 from past rounds covered by a passing regression test.
- **Supporting metric:** attack success rate per harm category, round over round. It should fall as fixes land, and a category that stays flat needs a design change, not more patches.
- **Supporting metric:** share of blocked attacks stopped before the last layer, as a measure of how much the system depends on a single defence.
- **Guardrail metric:** false-block rate on routine tickets after each round's fixes. If it rises, the fixes are pushing the cost of safety onto honest guests and the reps who serve them.

---
**Related:** [`enterprise-ai-guardrails.md`](enterprise-ai-guardrails.md) · [`../05-ai-evaluation/eval-test-sets-and-llm-judges.md`](../05-ai-evaluation/eval-test-sets-and-llm-judges.md) · [`../05-ai-evaluation/evaluating-agents.md`](../05-ai-evaluation/evaluating-agents.md) · [`../projects/enterprise-knowledge-assistant/evaluation-plan.md`](../projects/enterprise-knowledge-assistant/evaluation-plan.md)
