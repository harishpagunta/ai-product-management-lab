# The AI Product Decision Checklist

> A good AI product decision isn't "can we build it" — it's five dimensions evaluated in the right order, where a single weak one can override a strong score everywhere else.

*Scenario: Staylane, a fictional global marketplace where guests book short-term stays from hosts. Company details are illustrative and not based on any employer's data; real public figures are cited in [data sources](../data-sources.md).*

## 1. Problem

Staylane's Host Success leadership wants a GenAI tool that drafts outreach emails to professional hosts (property managers who run many listings) who look likely to leave the platform, using host account history and support tickets. The pitch is strong on one dimension — Host Success Managers spend hours a week manually drafting these — and that's where the conversation usually stops. No one has checked whether the underlying data actually supports it, or what happens the first time it gets something wrong.

## 2. Product decision

A five-part checklist, applied in sequence, each with a concrete gate — not a vague rating:

| Dimension | What it checks | Applied to the host churn-risk drafter |
|---|---|---|
| Value | Is the pain real, frequent, and strategically worth solving — regardless of how it's solved | Host Success Managers spend about 5 hours a week on this (a Staylane estimate); real, recurring pain |
| Feasibility | Can the model do this reliably, with the team and timeline available | An LLM can draft a coherent, on-brand email from structured inputs — low technical risk |
| Data readiness | Is the data clean, current, and permissioned *today* | Host account history is solid; support-ticket tagging is inconsistent — a real gap |
| Risk | How bad is a wrong output, and who's exposed | A bad draft reaching a large host can push them to move listings to a rival platform |
| Reversibility | How easily can a bad output be caught before harm | Fully reversible, if the draft is never auto-sent — a human must review and send it |

**The rule that matters:** a failing data-readiness check, or a high-risk/low-reversibility combination, overrides a strong value score. It doesn't just average it down. For Staylane, that means the ticket-data gap caps the launch scope even though value and feasibility both look good — and the human-review gate is what makes the risk acceptable at all.

## 3. How the system works

Walking the churn-risk email drafter through all five, in order:

1. **Value** — confirmed first, cheaply (a few interviews with Host Success Managers), before any build work starts.
2. **Feasibility** — a quick technical spike: can the model produce a usable draft from the host account + ticket data available. Yes.
3. **Data readiness** — this is where it gets real. Host account history (listing count, occupancy, review scores, cancellation rate) is structured and reliable. Support-ticket data is not: half-filled fields, inconsistent tagging, no clean signal for "this ticket indicates churn risk." That gap caps what the feature can responsibly cover at launch. Public data helps test the idea before touching Staylane's own records: Inside Airbnb publishes listings, availability calendars and reviews per city, which is enough to prototype host-level warning signs such as shrinking availability or new complaint themes in reviews (see [data sources](../data-sources.md)).
4. **Risk** — a wrong or tone-deaf email to a host who runs dozens of listings carries real relationship cost, not just an awkward sentence.
5. **Reversibility** — the design choice that makes this shippable: the model drafts, a human reviews and sends. Nothing reaches the host unreviewed. This is what turns an otherwise medium-risk feature into a low-risk one, without touching the model at all.

The checklist's output isn't a single score — it's a scoped decision: launch on the subset of hosts where ticket data is clean enough to trust, with mandatory human review, and treat broader ticket-data cleanup as a separate, justified investment.

## 4. Risks and trade-offs

- **Scoring one dimension while ignoring another** — a strong value case can carry a weak data-readiness problem past review if the checklist isn't applied as a gate, not an average.
- **The review gate that makes this safe also caps the ROI** — every draft still costs Host Success time to review, so this ships as "assisted drafting," not full automation. That's a real, deliberate trade-off between a lower-risk, lower-ceiling design and a higher-risk, higher-upside one — not a limitation to quietly work around.
- **Risk and reversibility are where the expensive failures sit.** In November 2021 Zillow shut down Zillow Offers, its business of buying homes, which depended on forecasting home prices. It had lost about $304 million in one quarter and cut about 25% of its staff. Its CEO, Rich Barton, said "the unpredictability in forecasting home prices far exceeds what we anticipated" ([NPR, Nov 3, 2021](https://www.npr.org/2021/11/03/1051941654/zillow-will-stop-buying-and-renovating-homes-and-cut-25-of-its-workforce)). Each purchase was a large commitment that couldn't be undone cheaply, the high-risk, low-reversibility mix that this checklist treats as a veto rather than a score to average away. The Staylane drafter is the opposite case: a bad draft costs a reviewer a minute, because nothing goes out unreviewed.
- **A checklist can become theater** — if "data readiness: weak" never actually blocks a launch in practice, the framework is decorative. The gate has to be real, including the times it says no.

## 5. How I would measure success

- **Time saved per Host Success Manager per week** — the core value hypothesis, measured directly.
- **% of drafts sent with no or minor edits** — a proxy for whether managers actually trust the output, not just tolerate it.
- **No increase in churn among at-risk hosts post-launch** — guardrail metric; the tool should never make outcomes worse even while saving time.
- **Qualitative Host Success feedback on trust** — whether managers would flag a wrong-feeling draft before sending, which tells you if the human-review gate is actually doing its job or just a rubber stamp.

---
**Related:** [When not to use GenAI](when-not-to-use-genai.md) · [Choosing the right intelligence layer](choosing-the-right-intelligence-layer.md) · [Data sources](../data-sources.md)
