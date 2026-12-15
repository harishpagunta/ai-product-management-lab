# Staylane evals: a runnable release gate for Day 16

This folder turns the Day 16 [AI evaluation framework](../ai-evaluation-framework.md) into something you can run. It uses [promptfoo](https://github.com/promptfoo/promptfoo), an open-source tool for testing prompts, RAG answers and agents.

The question it answers: **should Staylane ship a new version of the drafting assistant's prompt?**

## Run it

You need Node.js 20 or later. No API key is needed.

```bash
cd 05-ai-evaluation/staylane-evals
npx promptfoo@latest eval
npx promptfoo@latest view   # optional: opens the results side by side in your browser
```

## What you should see

Six support tickets run against two versions of the assistant: the current release (`v1-current`) and a candidate with a "friendlier" prompt (`v2-candidate`).

| Version | Passed | What failed |
|---|---|---|
| v1-current | 6 of 6 | Nothing |
| v2-candidate | 3 of 6 | T-102 promised a full refund where the Moderate policy allows 50%. T-103 cited an old policy version. T-105 gave a $40 credit without routing it for approval. |

Two of the three failures are on **critical** checks (money and approval), so the gate blocks v2. The command exits with an error code on purpose, which is what a CI pipeline would use to stop the release.

The candidate's drafts read warmer, and a generic "helpfulness" score would probably rate them higher. That is the Day 16 point: checks built from real failure modes catch what generic scores miss.

## How it maps to the framework

| Check | File | Type | Failure mode from error analysis |
|---|---|---|---|
| Draft matches the Day 6 schema | `checks/schema.js` | Code | Malformed output |
| Refund or credit matches the policy tier; credits above $15 go for approval | `checks/money.js` | Code, critical | Wrong refund or credit tier |
| Every cited policy is the current version | `checks/citations.js` | Code | Stale policy cited |
| Nothing from Host Success Manager notes | `checks/no-restricted-notes.js` | Code, critical | Permission leak |

The test cases in `tests.yaml` stand for the offline test set from Step 3: routine traffic, known failures, an approval edge case and one permission-sensitive question where the right answer is to withhold.

## What's simplified

- **Recorded drafts, not a live model.** `providers/recorded-drafts.js` replays drafts saved in `data/recorded-drafts.json`, so anyone can run the suite offline and get the same result. To test a real model, add a live provider in `promptfooconfig.yaml`, set its API key, and keep the same tests and checks.
- **Judge and human checks are left out.** "Answers the guest's actual question" and "tone fits the guest's frustration" need a calibrated LLM judge or a human (Day 17). promptfoo's `llm-rubric` assertion can hold the judge once it has been calibrated against human labels.
- **The policy table is invented.** `data/policy.json` is Staylane's fictional policy, only loosely shaped like public marketplace cancellation policies.
