# SEO Content Audit

## https://www.devanshtiwari.com

### Audit date: 2026-08-12

## Executive summary

The site already has a strong technical foundation: it is crawlable, has a clear personal brand, contains real production work, uses canonical URLs on most detail pages, exposes an RSS feed and llms.txt, and has a useful body of proof around AI product engineering.

The biggest opportunity is focus, not volume. The site currently describes Devansh as an AI Product Engineer in several places, but it does not yet make one search intent unmistakably primary or connect every project and article into a deliberate topic cluster. The best positioning to own is:

> AI Product Engineer for SaaS teams who need cost-efficient LLM infrastructure, AI agents, and production automations.

The most urgent technical issue is the broken resume JSON reference. The most important on-page issue is inconsistent page-level metadata, especially for the Work and Blog indexes. The most important content issue is that the high-value Services page is not linked in the main navigation and has limited supporting content.

### SEO health score: 78/100

This is a manual score based on repository inspection and direct HTTP/HTML checks. It is not a ranking prediction. Search Console data, backlink data, real Core Web Vitals, and conversion data were not available, so those dimensions remain unverified.

### Priority order

1. Fix /resume.json, add /architecture to the sitemap, and remove synthetic sitemap freshness.
2. Give Home, Work, Blog, About, Resume, Architecture, and Services unique Open Graph/Twitter metadata and canonical URLs.
3. Move page-specific JSON-LD from client-injected next/script usage to server-rendered structured data where possible, then validate it.
4. Make Services a first-class navigation destination and build a small supporting cluster around AI automation audits for SaaS.
5. Connect each project to its relevant article, service, or technical guide.
6. Use Search Console to improve pages already ranking in positions 4–20 before publishing at scale.

## What the Reddit post gets right

The reference post, [I automated SEO for 6 months — here's what happened](https://www.reddit.com/r/founder/comments/1vjqufh/i_automated_seo_for_6_months_heres_what_happened/), reports 5.4K clicks, 1.3M impressions, and an average position of 11.9 after publishing 216 articles. The useful lesson is not “publish hundreds of AI articles.” The useful lesson is a feedback loop:

1. Start with business context, audience, existing pages, prohibited topics, and the action a reader should take.
2. Find real gaps from Search Console, competitor coverage, related questions, and queries where the site already has impressions.
3. Cluster similar queries before writing so multiple pages do not compete for the same intent.
4. Create a brief with search intent, a differentiated angle, sources, evidence, and internal links.
5. Publish steadily, but let indexation and Search Console data change the next brief.
6. Keep a human in charge of positioning, factual claims, overlap, and whether a page should be improved, merged, or removed.
7. Write pages that answer the question directly and connect to related pages. That also improves the chance of being useful in AI-generated answers.

The post itself says the result is not a controlled experiment: domain age, technical changes, indexing, time, and consistency changed together. Its reported CTR is also low, so the result should be treated as a process case study, not a benchmark.

This matches Google's current guidance: content should be people-first rather than made primarily to manipulate rankings, and Search Console should be used to identify pages with impressions, weak CTR, and opportunities near the top of the results. See [Google's people-first content guidance](https://developers.google.com/search/docs/fundamentals/creating-helpful-content) and [Search Console performance analysis](https://support.google.com/webmasters/answer/17010961).

## Current site snapshot

### Strengths

- The site has a clear individual entity: Devansh Tiwari.
- The default title, description, canonical base, Open Graph defaults, Twitter defaults, Person, Organization, and WebSite data are centralized in [app/layout.tsx](app/layout.tsx).
- The live site returns successful responses for the sampled primary pages.
- Work detail pages show real products, technologies, architecture, and outcomes rather than generic portfolio claims.
- Blog posts are statically generated with canonical metadata, article metadata, and generated routes.
- The site has robots.txt, an XML sitemap, RSS, and llms.txt.
- Internal links are normal crawlable anchors rather than JavaScript-only navigation.
- Project thumbnail images use descriptive alternative text. Decorative technology icons correctly use empty alternative text.
- The Services page has a clear offer, pricing, FAQ content, a strong H1, and a conversion path.

### Main weaknesses

- The primary navigation does not include Services.
- Several index pages inherit the homepage social metadata.
- /blog has no explicit canonical in its page metadata.
- /resume.json is listed and advertised but returns 404; the working JSON endpoint is /api/resume.json.
- /architecture is indexable but omitted from the sitemap.
- Static and work sitemap entries use the current date instead of a meaningful last-modified date.
- Several page-specific schema blocks are created with next/script, which means they are not present in the initial HTML returned by the server in the direct checks.
- The WebSite SearchAction points to /?q={search_term_string}, but no working query-result page was found.
- Work-to-blog relationships are only explicitly mapped for FreeLLM and Metis.
- The blog index has an H1 and post-card H3s, but no intermediate H2 structure.
- Some article images are large, and Markdown images do not consistently get stable dimensions through the MDX component layer.
- Some technology icon CDN URLs for OpenAI and Groq return 404.

## On-page SEO audit

### Title tags and meta descriptions

Google recommends descriptive, concise, unique titles and page-specific descriptions. There is no fixed title length limit; Google truncates titles and snippets as needed. See [title links](https://developers.google.com/search/docs/appearance/title-link) and [snippets and meta descriptions](https://developers.google.com/search/docs/appearance/snippet).

The root title template is %s | Devansh Tiwari. That is useful, but page metadata should contain the page topic only; otherwise the brand is repeated.

| Page | Current finding | Recommended target |
| --- | --- | --- |
| Home | Devansh Tiwari — AI Product Engineer | AI Product Engineer for SaaS \| Devansh Tiwari |
| Home description | Broad but credible; it mixes infrastructure, routing, products, freelance, and consulting | AI Product Engineer building cost-efficient LLM infrastructure, AI agents, and production SaaS products. Available for consulting and freelance builds. |
| Services | Source title already includes the brand, causing the live title to repeat Devansh Tiwari | Source title: AI Automation Audits for SaaS; the root template adds the brand once |
| Services description | Strong offer, but says 3 while the recommended copy should spell out the value and proof | Find three high-ROI AI automations in your SaaS in one day. A $500 audit with a refund guarantee, from an AI Product Engineer who has shipped 50+ products. |
| Work | Work | Devansh Tiwari is navigational and misses the portfolio topic | AI Product Engineering Portfolio \| Devansh Tiwari |
| Blog | Blog | Devansh Tiwari is generic | AI Engineering Blog \| Devansh Tiwari |
| Blog description | Articles on development, design, and ideas... is too broad for the actual content | Practical notes from an AI Product Engineer on LLM routing, AI agents, product validation, debugging, and shipping production software. |
| About | Generic title; description is long | About an AI Product Engineer \| Devansh Tiwari |
| Architecture | Short title and root social metadata | AI Product Architecture and Engineering Principles \| Devansh Tiwari |
| Resume | Short title and root social metadata | AI Product Engineer Resume \| Devansh Tiwari |
| AGENTS.md article | Long but descriptive title and description | AI-Agent-Friendly Codebases: AGENTS.md Guide \| Devansh Tiwari |
| FreeLLM project | Brand-only title misses the category | FreeLLM: Multi-Provider LLM Gateway \| Devansh Tiwari |

Do not force a keyword into every title. Make each title answer: “What is this page, and why would this audience click it?”

### Headings and content structure

- Home has a strong identity H1: Devansh Tiwari — AI Product Engineer, freelance and consulting.
- Services has a strong benefit-led H1: I find 3 AI automations in your SaaS in 1 day.
- Work and Blog use useful index H1s, but their hierarchy should be strengthened with H2 sections such as Production AI products, LLM infrastructure, AI agents and automation, and Latest engineering notes.
- Blog post pages have a visible title, summary, date, and reading time. Add a visible author/byline and, where relevant, a reviewed or updated date.
- Work project H1s are usually brand names. Add a short descriptive subtitle or H2 containing the product category, such as OpenAI-compatible multi-provider LLM gateway or AI chatbot for customer support.
- Keep one clear H1 per page. Use H2s to expose the page's information architecture rather than styling every card title as a heading.

### Image SEO and accessibility

Strengths:

- Project thumbnails have descriptive alt text.
- Decorative technology icons use empty alt text and are hidden from assistive technology.

Actions:

- Route MDX article images through a controlled image component that provides width, height, responsive sizing, and lazy loading where appropriate.
- Keep image alt text factual and specific: describe what is visible or what the image conveys; do not turn it into a keyword list.
- Compress the large blog and project assets. The repository contains approximately 38 MB of blog images, with some individual images above 1 MB and some project images several MB.
- Repair the 404 CDN icon references for OpenAI and Groq, or replace them with local assets.
- Use a clear social preview image per article and project.

### Internal links

Current internal linking is crawlable and includes homepage-to-work and homepage-to-blog paths. The project detail component explicitly maps only FreeLLM and Metis to related posts.

Build these links:

- Home → Services, Work, Blog, and one proof-led LLM infrastructure article.
- Services → AI automation audit checklist, AI agent use cases, and two relevant project proofs.
- FreeLLM project → multi-provider routing article, LLM cost guide, and the Services audit.
- Metis project → product validation article and the Services audit.
- Nyasa project → AI agent safety or browser automation article.
- Every technical article → one project proof, one adjacent article, and a relevant commercial page where the relationship is genuine.
- Blog index → topic hubs or filtered collections for LLM infrastructure, AI agents, product validation, and shipping.

Use descriptive anchor text such as multi-provider LLM gateway or AI automation audit for SaaS, not repeated read more.

## E-E-A-T and trust signals

| Signal | Current state | Recommendation |
| --- | --- | --- |
| First-hand experience | Strong: production projects and architecture details | Add outcomes, constraints, screenshots, and decisions to more project pages |
| Author identity | Strong personal brand and Person data | Add a consistent visible byline and author page link on every article |
| Expertise | Strong in LLM infrastructure and shipping | Make the main topic focus explicit in title, navigation, and hubs |
| Trust | Services page has offer details, FAQ, and refund language | Add testimonials, client/company context where permitted, and a clear contact response expectation |
| Sources | Some articles are practical engineering notes | Link claims to primary documentation, benchmarks, repositories, or measurements |
| Freshness | Blog dates exist | Add dateModified only when the content was actually reviewed; do not fake freshness |
| Transparency | Portfolio emphasizes real systems | State what was built personally, what was client-owned, and what is a demo or open-source project |

## Keyword and intent strategy

### Primary positioning

Own one commercial identity on the homepage:

- Primary: AI Product Engineer for SaaS
- Secondary: freelance AI product engineer, AI product engineer India, AI engineering consultant

Own one commercial service intent on Services:

- Primary: AI automation audit for SaaS
- Secondary: AI automation consultant, SaaS workflow automation, AI agents for SaaS operations, AI automation opportunities

Own authority around the strongest technical proof:

- LLM cost optimization
- reduce LLM API costs
- multi-provider LLM routing
- OpenAI-compatible LLM gateway
- LLM gateway security
- AI agent architecture
- AI product validation
- AI coding agent friendly codebase

These are target themes, not claimed search volumes. Validate volume, competition, and actual impressions in Search Console or a keyword tool before committing to a large publishing queue.

### Recommended topic ownership

| URL | Intent | Primary topic |
| --- | --- | --- |
| / | Commercial identity | AI Product Engineer for SaaS |
| /services | Transactional | AI automation audit for SaaS |
| /work | Commercial proof | AI product engineering portfolio |
| /blog/llm-cost-optimization-guide | Informational authority | LLM cost optimization |
| /blog/ai-automation-audit-saas | Informational-to-commercial | AI automation audit checklist for SaaS |
| /blog/ai-agent-use-cases-saas | Informational | AI agent use cases for SaaS |
| /blog/chatbot-vs-ai-agent-saas | Comparison | chatbot vs AI agent for SaaS |
| Existing FreeLLM article/project | Technical/product proof | multi-provider LLM gateway and routing |
| Existing Metis article/project | Proof and decision support | AI product validation |
| Existing AGENTS.md article | Informational technical | AI-agent-friendly codebase |

### Cannibalization risks

- Home, About, Resume, and Services all repeat AI Product Engineer. Home should own identity; Services should own the audit offer; About and Resume should support branded or navigational intent.
- FreeLLM project, FreeLLM article, LiteLLM article, and OpenCode article could all compete for broad LLM gateway or AI coding terms. Give each a distinct job: product page, routing tutorial, security/comparison guide, and workflow guide.
- A future portfolio guide and the existing project pages could compete for the same product name. Make the project page the canonical proof page and link to it from explanatory articles.
- A future validation guide and the Metis post should be separated by intent: evergreen framework versus first-hand case study.

Before publishing a page, check whether an existing URL already serves the same search intent. If it does, improve or merge that URL first.

## Technical SEO audit

### Crawlability and indexing

| Area | Status | Action |
| --- | --- | --- |
| robots.txt | Good | Keep the sitemap declaration and review AI crawler policy as business needs change |
| XML sitemap | Needs repair | Remove /resume.json, add /architecture, and use real lastModified values |
| Canonicals | Mostly good | Add an explicit canonical to /blog; verify canonical URLs in every page template |
| Status codes | One clear defect | Fix /resume.json or change the advertised URL to /api/resume.json |
| Redirects | Good | Existing /projects to /work redirect is useful; keep old paths mapped when changing URLs |
| Orphan pages | Risk | Add Services and Architecture to primary navigation or a strong contextual link path |
| SearchAction | Risk | Remove the WebSite SearchAction until /?q= produces a real, crawlable search experience, or implement the search route |

Google's sitemap guidance is available at [Build and submit a sitemap](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap).

### Metadata and social previews

The root metadata is well centralized, but /work, /blog, /resume, and /architecture inherit homepage Open Graph/Twitter values in the direct HTML checks. This can produce the wrong title, description, URL, and image when a page is shared.

For every index and detail page, provide:

- title
- description
- canonical URL
- page-specific Open Graph title, description, URL, and image
- page-specific Twitter title, description, and image
- article publication and modification dates for articles

### Structured data

The repository defines useful schemas:

- Person, Organization, and WebSite globally
- CollectionPage and ItemList for Work and Blog
- SoftwareApplication and BreadcrumbList for project pages
- Article or BlogPosting for article pages
- Service and FAQPage for Services
- TechArticle and BreadcrumbList for Architecture

The issue is delivery consistency. In the direct HTML audit, schemas rendered through next/script did not appear in the initial server response for Services, About, Resume, and individual Blog pages, while direct raw script output did appear for some pages. Prefer server-rendered JSON-LD in the page output, with one stable script per schema block, then verify using Google's [Rich Results Test](https://search.google.com/test/rich-results) and the URL Inspection tool.

Also:

- Make dateModified reflect a real content review.
- Use BlogPosting only where the page is actually an article.
- Keep FAQ schema aligned exactly with visible FAQ content.
- Do not add schema just for decoration; every property should describe visible, accurate page content.

### URL and route issues

1. /resume.json currently appears in the sitemap and in the resume alternate link, but the live URL returns 404. The working route is /api/resume.json. Choose one public URL and make the sitemap, alternate link, and route agree.
2. /architecture is indexable and canonicalized but omitted from the sitemap.
3. The SearchAction uses /?q={search_term_string} without a confirmed search-results page.
4. /blog has no explicit canonical in [app/(root)/blog/page.tsx](app/(root)/blog/page.tsx).

## Content gaps and opportunities

| Opportunity | Why it matters | Suggested format | Priority |
| --- | --- | --- | --- |
| AI automation audit for SaaS | Supports the paid offer and captures high-intent questions | Checklist with scoring, examples, and CTA | High |
| LLM cost optimization guide | Turns FreeLLM and routing work into an authority hub | Evergreen guide with cost model, routing table, and implementation examples | High |
| AI agent use cases for SaaS | Connects the service to concrete business problems | Use-case matrix with effort, risk, and expected value | High |
| Chatbot vs AI agent for SaaS | Captures comparison intent and clarifies positioning | Decision guide with examples and tradeoffs | Medium |
| Multi-provider LLM routing | Supports FreeLLM and technical authority | Tutorial with architecture, failure modes, and measurements | High |
| AI product validation | Supports Metis and product judgment | Framework plus first-hand case study | Medium |
| AI-agent-friendly codebases | Existing article can become a hub | Checklist, repo examples, and links to related engineering posts | Medium |
| AI automation audit case study | Gives the Services page proof | Anonymized before/after or teardown, only with permission | Medium |

Start with two or three high-quality pages, not a large automated batch. Every new page should have a clear owner query, a distinct intent, first-hand evidence, and at least two useful internal links.

## Featured snippet and AI-answer opportunities

The site is well placed to answer specific technical and commercial follow-ups. Structure selected pages with:

- A two- or three-sentence direct answer immediately under the H1.
- A definition or decision table.
- Numbered steps for processes.
- Short comparison tables.
- Specific constraints, prices, dates, measurements, or implementation details.
- Links to primary sources and first-hand project evidence.
- A short FAQ only when it reflects real user questions.

Potential answer blocks:

- What is an AI automation audit for a SaaS company?
- How do you find AI automation opportunities in a SaaS workflow?
- How does multi-provider LLM routing reduce cost?
- What is an OpenAI-compatible LLM gateway?
- When should a SaaS use an AI agent instead of a chatbot?
- How do you make a codebase friendly for AI coding agents?

The goal is useful, self-contained answers, not text written only to trigger a feature.

## Internal-link architecture

Recommended hub-and-spoke structure:

Home

- Services: AI automation audit for SaaS
- Work: production proof
- Blog: engineering authority
- LLM cost optimization hub

Services hub

- AI automation audit checklist
- AI agent use cases
- Chatbot versus AI agent
- Relevant project proof
- Contact or booking CTA

LLM infrastructure hub

- LLM cost optimization guide
- FreeLLM project
- multi-provider routing article
- LiteLLM or gateway comparison
- caching and reliability article

AI product shipping hub

- Metis validation case study
- validation framework
- architecture principles
- production debugging or delivery article

Use contextual links within paragraphs where they help the reader. Do not add a footer full of repeated keyword links.

## Core Web Vitals and performance

Real Core Web Vitals were not measured in this audit. The following is a static risk review:

- Next image optimization is used for project thumbnails, which is positive.
- Raw or large Markdown article images may increase LCP and transfer size.
- Decorative effects and client-side interactions should not delay the main heading or first meaningful content.
- Keep the hero image, if present, compressed and dimensioned.
- Reserve image space to avoid layout shift.
- Lazy-load below-the-fold images, but do not lazy-load the primary content image.
- Measure mobile field data in Search Console or PageSpeed Insights after metadata and content changes.

Targets:

- LCP at or below 2.5 seconds
- INP at or below 200 milliseconds
- CLS at or below 0.1

These should be treated as performance targets, not as measured results.

## Publishing workflow inspired by the Reddit case study

### Before writing

1. Export the last 28 days and last 3 months from Search Console.
2. Record query, page, clicks, impressions, CTR, and average position.
3. Group queries by intent and assign one owner URL.
4. Decide whether the next action is improve, merge, create, or do nothing.
5. Write a brief containing the audience, desired action, evidence, unique angle, outline, internal links, and sources.

### Human review gates

- Confirm the topic helps a real audience and supports the business.
- Check that the page does not duplicate an existing URL.
- Verify every technical or commercial claim.
- Add first-hand examples, measurements, constraints, or screenshots.
- Check the title, opening answer, links, schema, and CTA.

### After publishing

- Request indexing only when the page is finished and internally linked.
- Review impressions and queries after two to four weeks.
- Improve pages with relevant impressions and positions 4–20 before creating another page on the same topic.
- Rewrite titles and descriptions when impressions are high but CTR is weak.
- Merge or retarget pages with overlapping queries.
- Prune or substantially improve indexed pages that receive no meaningful impressions after 60–90 days.

This follows Google's Search Console metrics guidance: [clicks, impressions, CTR, and average position](https://support.google.com/webmasters/answer/7042828).

## 90-day action plan

### Days 1–14: repair the foundation

- Fix the resume JSON route or its advertised path.
- Add /architecture to the sitemap.
- Add /blog canonical.
- Remove synthetic new Date() sitemap values and add real timestamps where available.
- Add Services to the main navigation.
- Give every major page unique OG and Twitter metadata.
- Replace or server-render page-specific JSON-LD and validate it.
- Repair the broken OpenAI and Groq icon references.

### Days 15–45: strengthen existing authority

- Improve the Home, Work, Blog, and Services titles and descriptions.
- Add descriptive category subtitles to project pages.
- Add a visible byline and updated-date policy to articles.
- Link FreeLLM, Metis, Nyasa, and relevant articles into clear clusters.
- Compress article images and add stable dimensions.
- Publish the LLM cost optimization hub and the AI automation audit checklist.

### Days 46–90: expand only where data supports it

- Publish AI agent use cases for SaaS.
- Publish the chatbot-versus-agent comparison if Search Console or customer conversations show demand.
- Add a first-hand services case study if permission and evidence are available.
- Review position 4–20 pages and rewrite their openings, examples, titles, and internal links.
- Compare branded, commercial, informational, and project-specific performance separately.

## Prioritized recommendations

### Critical

- Repair /resume.json consistency across route, sitemap, and alternate link.
- Remove the nonfunctional SearchAction or implement a working search route.

### High

- Add /architecture to the sitemap.
- Add /blog canonical.
- Give every major page page-specific OG/Twitter metadata.
- Server-render and validate page-specific JSON-LD.
- Add Services to navigation and link it from relevant proof pages.
- Establish clear topic ownership for Home, Services, FreeLLM, Metis, and future guides.
- Improve large article images and their dimensions.

### Medium

- Add H2 structure to Work and Blog indexes.
- Add descriptive category subtitles to brand-only project H1s.
- Add visible author and content-review signals to articles.
- Expand project-to-article linking beyond FreeLLM and Metis.
- Create two or three high-intent supporting pages based on Search Console evidence.
- Replace broken technology icon assets.

### Low

- Refine secondary keyword wording after impressions and query data are available.
- Add filtered topic collections only if they improve discovery and do not create thin archive pages.
- Add more schema only when it maps to visible content.

## Measurement plan

Track monthly and compare against a 28-day baseline:

- Organic clicks and impressions
- CTR by page and query
- Average position for the Home, Services, Work, and major hub pages
- Queries in positions 4–10 and 11–20
- Indexed pages with zero impressions
- Non-branded commercial clicks to Services
- Clicks from technical articles to Work and Services
- Contact, booking, or audit CTA conversion rate
- Branded versus non-branded query share

Keep a simple decision log:

| Signal | Decision |
| --- | --- |
| High impressions, low CTR | Improve title, description, opening angle, and snippet alignment |
| Position 4–10 with relevant intent | Improve the existing page before creating a competing page |
| Position 11–30 with clear relevance | Add depth, proof, internal links, or a supporting page |
| Same query on multiple pages | Choose an owner, merge, redirect, or differentiate intent |
| Indexed but no impressions after 60–90 days | Retarget, substantially improve, merge, or remove |
| Relevant unexpected query | Add a section or new page only if intent differs |

## Audit limitations

- No Google Search Console export was available.
- No backlink, competitor, or keyword-volume dataset was available.
- Core Web Vitals were not measured in a real-user or lab run.
- Direct HTML checks were used for metadata and schema delivery; dynamic browser rendering was intentionally not used.
- Automated image-alt checks can flag intentional decorative alt="" icons as missing; those icons were manually classified as decorative.
- A raw HTML analyzer can misread the document title when an inline SVG contains its own title element; the actual document title was checked from the head.

The implementation references for the highest-value fixes are:

- [app/layout.tsx](app/layout.tsx)
- [app/sitemap.ts](app/sitemap.ts)
- [app/robots.ts](app/robots.ts)
- [app/(root)/blog/page.tsx](app/(root)/blog/page.tsx)
- [app/(root)/services/page.tsx](app/(root)/services/page.tsx)
- [app/(root)/resume/page.tsx](app/(root)/resume/page.tsx)
- [app/(root)/architecture/page.tsx](app/(root)/architecture/page.tsx)
- [app/(root)/blog/[slug]/page.tsx](app/(root)/blog/[slug]/page.tsx)
- [app/(root)/work/[slug]/page.tsx](app/(root)/work/[slug]/page.tsx)
- [features/work/components/project-detail.tsx](features/work/components/project-detail.tsx)
- [components/content/mdx/MDXComponents.tsx](components/content/mdx/MDXComponents.tsx)

This audit is a strategy and implementation brief. It intentionally does not make code changes to the site.
