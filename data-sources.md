# Data Sources

Staylane, the company in every artifact, is fictional. The numbers that matter are not. This page lists the public datasets and published figures the lab uses, so every number can be traced back to where it came from.

Three rules:

- A real figure is quoted with its source and date.
- Datasets are linked, not copied into this repo.
- Any number about Staylane itself is an estimate and is labelled as one.

## Public datasets

| Dataset | What it holds | Licence | How the lab uses it |
| --- | --- | --- | --- |
| [Inside Airbnb](https://insideairbnb.com/get-the-data/) | Listings, availability calendars and reviews for cities worldwide, collected from public Airbnb pages | CC BY 4.0 (credit Inside Airbnb) | Sizing host-side problems: hosts with many listings, shrinking availability, complaint themes in reviews |
| [Hotel booking demand datasets](https://repositorio.iscte-iul.pt/bitstream/10071/16929/1/Hotelbookingdemanddatasets.pdf) (Antonio, Almeida and Nunes, *Data in Brief*, 2019) | 119,390 bookings from two hotels in Portugal, a resort hotel (40,060) and a city hotel (79,330), for arrivals from July 2015 to August 2017, including whether each booking was cancelled | Article under CC BY 4.0; no separate licence stated for the data, so it is linked, not copied | Cancellation baselines: 11,122 of 40,060 resort hotel bookings (27.8%) and 33,102 of 79,330 city hotel bookings (41.7%) were cancelled (from the paper's tables); used in Day 3 |
| [Bitext hospitality support dataset](https://huggingface.co/datasets/bitext/Bitext-hospitality-llm-chatbot-training-dataset) | 25,000 synthetic customer questions and answers across 25 intents | CDLA-Sharing 1.0 (attribution; a changed version must keep the same licence) | Wording variety for eval test sets, kept in the reviewed synthetic slice |
| [Bitext travel support dataset](https://huggingface.co/datasets/bitext/Bitext-travel-llm-chatbot-training-dataset) | 31,658 synthetic questions and answers across 33 intents, such as cancelling a trip | CDLA-Sharing 1.0 | Same as above |
| [τ²-bench](https://github.com/sierra-research/tau2-bench) (Sierra) | Agent benchmark: written policies, tools over a mock database, and fixed tasks for domains including airline, retail and telecom | MIT | Template for the agent scenario suite in Day 18 |

## Published figures

| Figure | Source | Used in |
| --- | --- | --- |
| Airbnb's AI agent handles roughly a third of its North America customer support issues; Airbnb expects more than 30% of all its support tickets to be handled by AI within a year as it expands worldwide | [TechCrunch, Feb 13, 2026](https://techcrunch.com/2026/02/13/airbnb-says-a-third-of-its-customer-support-is-now-handled-by-ai-in-the-u-s-and-canada/) | Day 1, Day 5 (capstone) |
| Booking Holdings credited generative AI for a 10% year-over-year drop in customer service cost per booking, while bookings grew about 10% | [PYMNTS, Feb 18, 2026](https://www.pymnts.com/earnings/2026/ai-cuts-booking-holdings-customer-service-costs-10-as-volumes-rise/) | Day 5 (capstone), Day 27 |
| Klarna's AI assistant handled 2.3 million conversations in its first month, two-thirds of its customer service chats, the work of about 700 full-time agents, with resolution in under 2 minutes versus 11 and 25% fewer repeat inquiries; it works in more than 35 languages across 23 markets | [Klarna press release, Feb 27, 2024](https://www.klarna.com/international/press/klarna-ai-assistant-handles-two-thirds-of-customer-service-chats-in-its-first-month/) | Day 1 (languages), Day 27 |
| Klarna later said its push to cut costs with AI had gone too far and began bringing more human agents back into customer service | [Bloomberg, May 8, 2025](https://www.bloomberg.com/news/articles/2025-05-08/klarna-turns-from-ai-to-real-person-customer-service) | Day 27; capstone launch plan: keep a human path |
| A Canadian tribunal held Air Canada responsible for its website chatbot's wrong answer about bereavement fares and ordered it to pay the traveller just over CA$650 | [CTV News, Feb 14, 2024](https://www.ctvnews.ca/vancouver/article/air-canadas-chatbot-gave-a-bc-man-the-wrong-information-now-the-airline-has-to-pay-for-the-mistake/) · [Global News, Feb 15, 2024](https://globalnews.ca/news/10297307/air-canada-chatbot-error-bc-ruling) | Day 3 |
| For English text, one token is about four characters or three-quarters of a word; other languages usually need more tokens for the same text | [OpenAI Help Center, "What are tokens and how to count them"](https://help.openai.com/en/articles/4936856-what-are-tokens-and-how-to-count-them) | Day 2 |
| The same text translated into different languages can differ in token count by up to 15 times, across 17 tokenizers, raising cost and latency and shrinking usable context for some languages | [Petrov et al., "Language Model Tokenizers Introduce Unfairness Between Languages", NeurIPS 2023](https://arxiv.org/abs/2305.15425) | Day 2 |
| New York City's MyCity chatbot, built on Microsoft's Azure AI services, told businesses they could take workers' tips, refuse Section 8 vouchers and go cashless, all against city law, and gave inconsistent answers to the same question | [The Markup, Mar 29, 2024](https://themarkup.org/news/2024/03/29/nycs-ai-chatbot-tells-businesses-to-break-the-law) | Day 3 |
| Zillow shut down Zillow Offers after losing about $304 million in a quarter and cut about 25% of its staff; CEO Rich Barton said the unpredictability in forecasting home prices far exceeded what Zillow anticipated | [NPR, Nov 3, 2021](https://www.npr.org/2021/11/03/1051941654/zillow-will-stop-buying-and-renovating-homes-and-cut-25-of-its-workforce) | Day 4 |
| Morgan Stanley's internal GPT-4 assistant for financial advisors works over about 100,000 firm documents; every use case went through an evaluation framework before rollout; over 98% of advisor teams use it | [OpenAI customer story, Morgan Stanley](https://openai.com/index/morgan-stanley/) (undated page, read Dec 18, 2026) | Day 5 |
| With Structured Outputs, gpt-4o-2024-08-06 scored 100% on OpenAI's complex JSON schema following evaluation; gpt-4-0613 scored under 40% | [OpenAI, "Introducing Structured Outputs in the API", Aug 6, 2024](https://openai.com/index/introducing-structured-outputs-in-the-api/) | Day 6 |
| Google said AI Overviews errors (eating rocks, glue on pizza) came from satire and forum content on topics with little high-quality content, and that it made more than a dozen technical improvements, including limiting user-generated content and satire | [Google, "AI Overviews: About last week", May 30, 2024](https://blog.google/products/search/ai-overviews-update-may-2024/) | Day 7 |
| In Anthropic's tests, top-20 retrieval failure fell from 5.7% to 3.7% with contextual embeddings (35% fewer), 2.9% adding contextual BM25 (49% fewer), and 1.9% with reranking (67% fewer) | [Anthropic, "Introducing Contextual Retrieval", Sep 19, 2024](https://anthropic.com/news/contextual-retrieval) | Day 8 |
| DoorDash's RAG support chatbot for Dashers uses a two-tier response guardrail that reduced hallucinations by 90% and potentially severe compliance issues by 99%, with an LLM judge scoring five quality areas | [DoorDash Engineering, Sep 17, 2024](https://careersatdoordash.com/blog/large-language-modules-based-dasher-support-automation/) | Day 8 |
| Microsoft 365 Copilot grounds responses "in the data users already have permission to access"; the first pillar of Microsoft's deployment blueprint is remediating oversharing | [Microsoft Learn, Copilot oversharing blueprint](https://learn.microsoft.com/en-us/copilot/microsoft-365/microsoft-365-copilot-blueprint-oversharing) (last updated Nov 13, 2026) | Day 9 |
| PromptArmor showed a public-channel prompt injection could make Slack AI leak an API key from a user's private channel through a link; Slack first called it intended behavior, then Salesforce deployed a patch and reported no evidence of unauthorized access | [The Register, Aug 21, 2024](https://www.theregister.com/2024/08/21/slack_ai_prompt_injection/) | Day 9 |
| Retrieval-based legal research tools (Lexis+ AI, Westlaw AI-Assisted Research, Ask Practical Law AI) each hallucinated between 17% and 33% of the time | [Magesh et al., "Hallucination-Free? Assessing the Reliability of Leading AI Legal Research Tools", May 30, 2024](https://arxiv.org/abs/2405.20362) | Day 10 |
| Language models do best when relevant information is at the start or end of a long input and significantly worse when it is in the middle, even long-context models | [Liu et al., "Lost in the Middle: How Language Models Use Long Contexts", TACL 2023](https://arxiv.org/abs/2307.03172) | Day 10 |

## How these numbers are used

Public figures set the size of the problem and realistic targets. Staylane's own volumes, costs and pass rates are estimates, built from these figures where possible and labelled as estimates in each artifact. When a later artifact runs a hands-on experiment, its results will be reported as measured, with the dataset and version named here.
