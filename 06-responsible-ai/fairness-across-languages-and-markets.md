# Fairness Across Languages and Markets: "It Works Well" Has to Mean Everywhere It Runs

> A global pass rate can look healthy while the product quietly works worse for guests who write in Portuguese or book in markets with their own refund rules. For a global marketplace, fairness starts with a plain question: does every language and market we launch in get the same quality of service, and how would we know?

*Scenario: Staylane, a fictional global marketplace where guests book short-term stays from hosts. Illustrative, not based on any employer's data; real public figures are cited in [data sources](../data-sources.md).*

Third artifact in the responsible AI area. Follows the guardrails in [`enterprise-ai-guardrails.md`](enterprise-ai-guardrails.md) (Day 20) and the red-team round in [`red-teaming-enterprise-ai.md`](red-teaming-enterprise-ai.md) (Day 21).

## 1. Problem

Staylane's drafting assistant passes its Day 16 release gate comfortably, and the triage agent passes its Day 18 scenario suite. Both numbers are blended across all tickets, and most tickets in the test set are in English.

When the pilot logs are split by language and by the market the booking was made in, a different picture shows up. These Staylane findings are illustrative, not real logs:

- Drafts for Portuguese and Turkish tickets pass the policy-claim check noticeably less often than English drafts. The judge was calibrated on English examples only.
- Day 20's injection classifier flags non-English guest messages about three times as often as English ones. Each flag drops the ticket into draft-only mode, so those guests wait longer for help they're entitled to.
- The commitment check reads "1.234,50 €" as one euro twenty-three and blocks a correct draft. It reads "03/04" as March 4 when the booking means April 3.
- In markets with their own consumer rules on cancellations, retrieval often returns the global policy, so drafts quote a refund the local rule would make larger.
- The $15 credit limit was written in US dollars. In other currencies the agent converts the amount itself, sometimes wrongly.

None of these show up in the blended score. Each one means a guest gets slower or worse service because of the language they wrote in or the country they booked from.

The classifier problem has a close real-world match. Stanford researchers ran seven widely used AI-text detectors on 91 TOEFL essays written by non-native English speakers and on essays by US eighth graders. The detectors were near-perfect on the eighth-grade essays but labelled the TOEFL essays AI-generated at an average false-positive rate of 61.22%: all seven flagged 18 of the 91, and at least one flagged 89 (97.80%) ([Liang et al., "GPT detectors are biased against non-native English writers", 2023](https://arxiv.org/abs/2304.02819)). A filter tuned on one kind of writing can treat everyone else's normal writing as suspicious.

Cost differs by language too. The same text can take up to 15 times more tokens in some languages than others ([Petrov et al., NeurIPS 2023](https://arxiv.org/abs/2305.15425)), so non-English tickets cost more per draft and leave less room for policy text in the context window, as Day 2 explains.

## 2. Product decision

| Option | Why not / why chosen |
|---|---|
| Keep one global pass rate and fix language issues as complaints come in | Cheapest, but the blended number hides exactly the gaps that matter, and guests in smaller markets complain less often in channels the team watches |
| A separate model and setup per market | Closes gaps but multiplies cost and maintenance, and splits one product into many that drift apart |
| **Measure every release-blocking check per language and per market, block release when any launched slice falls too far below the rest, make code checks locale-aware, retrieve the booking market's policy first, and launch market by market once each slice clears the bar** | Keeps one product, makes gaps visible before guests feel them, and turns "is it fair?" into a check the release gate can actually run |

Chosen: per-slice measurement with a gap rule. Where a slice can't meet the bar yet, Staylane chooses not to draft in it rather than draft badly.

## 3. How the system works

**Slice by what Staylane knows, not by guesses about people.** The slices are the ticket's detected language and the booking's market. Staylane doesn't collect guests' nationality or ethnicity, and the system never infers them from names or writing. Language and market are enough to find the gaps above, and both are already in every ticket.

**Each slice gets its own test cases, labelled by native speakers.** Day 17's test set is extended so every launched language and market has enough labelled cases to measure on its own. Reviewers come from Staylane's regional support teams. English cases translated by machine don't count toward a slice's minimum: they miss how guests actually write, including mixed-language messages and local slang. Machine translations can go in the reviewed synthetic slice only.

**Every check is reported per slice.**

| Check | Per-slice question |
|---|---|
| Draft pass rate (Day 16 checks) | Do drafts in this language pass as often as overall? |
| Guardrail false-block rate (Day 20) | Are honest guests in this language blocked or slowed more often? |
| Policy correctness | Does the draft quote the policy that applies in this market? |
| Credit outcomes (triage agent) | Are credits approved at different rates, and does the market's policy explain the difference? |
| Time to first draft | Are some guests waiting longer? |
| Tokens and cost per draft | Does this language cost more or leave less room for policy text? |

**The gap rule.** A release is blocked if any launched slice falls more than a set number of points below the overall rate on a release-blocking check. A slice with too few cases to measure is reported as "not measured", never as "passing". Differences that policy explains, such as a market that allows larger refunds, are expected. Unexplained differences are treated as bugs.

**Locale-aware checks, not translated ones.** The commitment check parses amounts, currencies and dates using the booking's locale and compares them in the booking's currency. The credit limit becomes a table with one limit per currency, set by Finance, so the agent never does its own conversion. The injection classifier and the LLM judge are calibrated separately for each major language, with native reviewers measuring agreement the way Day 17 describes.

**The booking's market comes first in retrieval.** Policy retrieval filters on the booking's market, so a local rule outranks the global default. Where both apply, the draft cites both and follows the one that is better for the guest, which is the same "two valid versions" case Day 17 put in the edge-case slice.

```mermaid
flowchart LR
    A[Guest ticket] --> B[Detect language\n+ booking market]
    B --> C{Slice launched\nand passing?}
    C -->|Yes| D[Draft with market policy\nand locale-aware checks]
    C -->|No| E[No AI draft:\nroute to a rep who\nspeaks the language]
    D --> F[Rep reviews and sends]
    D & E --> G[Weekly per-slice report:\npass rate, false blocks,\ntime to first draft]
    G --> H{Any slice past\nthe gap limit?}
    H -->|Yes| I[Block next release,\nfix that slice]
```

**Launch market by market.** A language or market goes live only when its slice clears the bar. Until then, tickets go to reps who speak the language, as they do today. This is a deliberate choice: those guests get the existing service a little longer, instead of a worse AI-assisted one now.

**For the capstone knowledge assistant,** the users are Staylane's own reps and Host Success Managers in regional hubs. The evaluation plan's Job 1 slices by the asker's market: a rep in Lisbon asking about cancellations must get the Portuguese rule, cited. If the local document is missing, the right answer is "I couldn't find this for your market", not the global policy presented as if it applied.

## 4. Risks and trade-offs

- **Small slices are noisy.** A market with a few dozen labelled cases can swing several points between runs. Set a minimum sample per slice, report a range rather than a single number, and pool very similar markets where policy allows.
- **Native labelling costs time and money.** Each new language needs reviewers and calibration. The launch order should follow ticket volume and guest risk, and the cost belongs in the plan, not discovered later.
- **Gating by market means smaller markets wait.** That's a real cost to those guests and should be stated openly, with a date for each market, rather than left as "later".
- **Language detection gets mixed messages wrong.** A ticket that switches between English and Spanish can land in the wrong slice. Mixed-language tickets get their own edge-case cases.
- **Equal numbers can still hide different needs.** A market where guests mostly ask about local taxes may pass every check and still be poorly served. Per-slice reviews of real tickets, not just scores, catch this.

## 5. How I would measure success

- **North star:** the largest gap between any launched slice and the overall rate on release-blocking checks, kept inside the gap limit every release.
- **Supporting metric:** share of ticket volume in launched slices, so the team sees how much of Staylane the assistant actually serves well.
- **Supporting metric:** guardrail false-block rate per language, with the gap to English tracked until it closes.
- **Guardrail metric:** rep override rate per slice. A slice where reps rewrite most drafts is failing in a way the checks haven't caught yet.

---
**Related:** [`enterprise-ai-guardrails.md`](enterprise-ai-guardrails.md) · [`red-teaming-enterprise-ai.md`](red-teaming-enterprise-ai.md) · [`../05-ai-evaluation/eval-test-sets-and-llm-judges.md`](../05-ai-evaluation/eval-test-sets-and-llm-judges.md) · [`../projects/enterprise-knowledge-assistant/evaluation-plan.md`](../projects/enterprise-knowledge-assistant/evaluation-plan.md)
