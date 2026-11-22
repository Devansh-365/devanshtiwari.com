# VRIO Analysis: Devansh Tiwari, freelance positioning (devanshtiwari.com)

Date: 2026-11-22 (revision 2). Advisory only; no site changes made.
Inputs: Apify public profile and Store API, actorstack repo (CONTEXT.md, docs/scale-outside-apify/PLAN.md, competitive landscape 2026-10-04), portfolio data files, n8n creator page.
Revenue and other private business numbers are deliberately left out of this file (public repo).

## 0. What changed from revision 1

1. **Lead category flips from "scrapers first" to "AI products that run on web data".** Client AI and product work is where the large budgets are; one-off scraper work is price-compressed and getting cheaper as AI coding agents make simple scrapers trivial. Scraping depth becomes the moat, not the headline.
2. **The Apify audience is not proven demand for custom work.** Usage is high, but usage is not paying demand. Treat "inbound reach" as a hypothesis to test, not an asset to count.
3. **485 actors is rare against freelancers, not against top Apify creators** (some publish 550+ actors with 1,000+ reviews). The portfolio's visitors compare him with freelancers, so the claim holds there, but depth and reliability should lead, not the count.
4. **The website is not the bottleneck.** actorstack's own plan names the binding constraint as distribution (prospects researched but never contacted). Repositioning only pays off if paired with one channel action.

## 1. What the portfolio is for

A conversion asset for freelance and consulting work. It converts demand that arrives from somewhere else (referrals, LinkedIn/X, blog, getascraper.com, n8n creator page, Apify listings). So the positioning has to serve the visitors those channels send, and the offer has to be worth more than his time spent on GetAScraper.

## 2. Buyers, ranked by fit

| # | Buyer | Trigger | Likely budget shape | Best message |
|---|---|---|---|---|
| P1 | Founder or PM at an AI startup building a vertical product (recruiting, sales, commerce, research) | Demo works on sample data; needs live proprietary data plus the AI feature | Project | "AI products that run on live web data, built end to end" |
| P2 | Ops or growth lead at a lead gen, recruiting, SEO or e-commerce agency | Manual collection, or a scraper that keeps breaking | Monthly retainer | "A managed data feed into your Sheets or CRM, fixes included" |
| P3 | CTO with a growing LLM bill | Invoice shock | Small fixed engagement | "Same quality, lower cost per request" |

P1 leads the homepage (largest budgets, uses every strength). P2 and P3 are secondary offers.

## 3. VRIO matrix (revised)

| # | Resource / capability | V | R | I | O | Implication |
|---|---|---|---|---|---|---|
| 1 | GetAScraper public record: 485 actors, 62.9k runs a month, >99% success, 4h issue response, 143 reviews (~4.9) | Yes | Yes vs freelancers (No vs top Apify creators) | Yes | No | **Unused advantage** (use as proof, framed by depth and reliability) |
| 2 | Operating know-how: hard sites (China, MENA, Russia, Japan), change detection (160 actors), normalization, monitoring | Yes | Yes | Yes (operations knowledge, not the code) | No | **Unused advantage** |
| 3 | Web data x AI product delivery combined (RAG extractors, agent-callable actors, shipped AI products) | Yes (largest budgets) | Yes | Yes when combined with #1 and #2 | No | **Unused advantage: make this the category** |
| 4 | Reach into data buyers (Apify listings, getascraper.com, n8n, 135 GitHub repos) | Unproven | Yes | Yes | No | **Hypothesis**: validate before relying on it |
| 5 | LLM cost optimization (Metis 76%, FreeLLM, routing posts) | Yes | Yes | No | Partly | Temporary advantage: entry offer and proof |
| 6 | End-to-end AI product delivery for clients (OSIT 8 products, Nateeq 6 weeks, Deliverist ~500ms) | Yes | No | n/a | Yes | Parity as a headline; essential as proof |
| 7 | PM / user research credentials | No (for these buyers) | n/a | n/a | n/a | Disadvantage as a lead message |

Evidence for each "Yes" is in revision 1's reasoning plus: competitors on Apify publish more actors with more reviews (so rarity is frame-dependent); AI coding agents cut the cost of writing a scraper, so imitability rests on operations knowledge (anti-bot on regional sites, schema stability, change-only delivery, maintenance), not on authoring.

## 4. Positioning

**Statement:** For teams building AI products or operations on web data, Devansh builds the AI features and the data pipelines underneath them, and keeps both running. Unlike generalist AI freelancers, he brings the data; unlike scraping freelancers and data vendors, he delivers the product on top. Proof: 485 production scrapers on Apify used 62.9k times a month at >99% success, plus AI products shipped for clients in Saudi Arabia.

**Offer ladder (productized to cut sales effort, a stated constraint)**
- Entry: a custom scraper or data feed, fixed scope.
- Core: an AI product or automation built on that data (project).
- Recurring: managed feed and maintenance (retainer). Reuses existing actors, so margin is high and it aligns with GetAScraper's own direct-sales plan.
- Flywheel: discount when he may publish a generic version to the Apify Store. Each client build grows the catalog; a freelancer without a store cannot offer this.

**Proof hierarchy:** GetAScraper (depth stories: India Jobs Feed merging five boards, Coles at 36k+ runs, scheduled China job pipelines) > client AI products > LLM cost wins > blog.

## 5. Homepage implications (when building)

1. Hero: keep "AI Product Engineer"; value line carries the data angle; one restrained proof line led by monthly runs and success rate, not user counts.
2. Work: GetAScraper first (labelled own product), told as a case study (problem, system, results), then Deliverist, Nateeq, Metis.
3. Experience: GetAScraper, May 2026 to present (fills the gap after Dec 2025).
4. Ways to work together: fold the three offers into the closing CTA rather than a mid-page "How I can help" block (that pattern was rejected before).
5. Testimonials: add real Apify reviews with permission.
6. Cross-link getascraper.com (self-serve data) and the portfolio (custom work).

## 6. Guardrails

- Never publish revenue, payouts, MRR or targets.
- Don't present 9,025 as unique users; prefer runs and success rate.
- Say "public data, no logins"; do not claim "no personal data" (some actors return business contact fields).
- Don't imply a large company; GetAScraper is a solo product.
- Freelance and consulting only.

## 7. Validation plan (2 to 4 weeks, inbound first)

1. Add one line to the top 10 actor READMEs and getascraper.com: "Need this as a managed feed or a custom build?" linking to a booking page. Count clicks and calls.
2. Ask 3 past clients whether they would hire "AI product engineer who brings the data" for a real need they have.
3. Contact the already-researched job-data prospects using the new portfolio as credibility (tests P2 at retainer pricing).

**Decision rule:** if P1-style conversations appear, keep the AI-first category. If only P2 retainers convert, shift the homepage toward managed feeds. If nothing converts, the problem is distribution, not positioning.

## 8. Complementary frameworks

SWOT, Porter's Five Forces (price pressure in scraping), Value Chain (where the factory saves cost), Core Competence (data acquisition as a competence that opens several markets).
