import type { WorkProject } from "../../types/project"

// Public numbers only, rounded down with a "+". Revenue and account
// economics stay private. Apify's "users" figure counts the same person once
// per scraper, so it is never shown as a headcount.
export const getascraper: WorkProject = {
  slug: "getascraper",
  tone: "ochre",
  title: "GetAScraper",
  featured: true,
  status: "shipped",
  thumbnail: "/work/getascraper.png",
  thumbnailType: "browser",
  oneLiner:
    "480+ production web scrapers on Apify that turn sites without APIs into clean, scheduled data feeds.",
  role: "Founder, sole engineer",
  company: "GetAScraper (own product)",
  period: "2026",
  showcase: {
    kind: "side-project",
    context: "Web data · Global",
    summary:
      "Production scrapers on Apify that turn sites without APIs into clean, scheduled data for data teams, lead gen and AI developers.",
    outcomes: [
      { value: "230k+", label: "runs to date" },
      { value: "4.8+", label: "rating, 140+ reviews" },
      { value: "12", label: "job boards in one feed" },
      { value: "~4h", label: "to answer an issue" },
    ],
  },
  liveUrl: "https://getascraper.com",
  highlights: [
    "480+ public scrapers on Apify, run 60k+ times a month with 99%+ of runs succeeding",
    "Rated 4.8+ across 140+ reviews, with issues answered in about 4 hours",
    "150+ scrapers have a monitor mode: schedule them and get only new or changed records",
    "One feed merges 12 Indian job boards into a single schema; another searches 9 Chinese job boards in one run",
    "Covers the sources most teams give up on: Chinese job boards, Russian and Central Asian marketplaces, Middle East classifieds, Japanese and Indian job sites",
  ],
  features: [
    {
      title: "Monitor mode",
      short: "Get only new or changed records on each run.",
      description:
        "Scrapers remember what they returned last time and deliver only new or changed records. A team can schedule a feed hourly or daily without paying to re-download the same listings.",
    },
    {
      title: "One schema per family",
      short: "Same fields across sites, so data lands in one table.",
      description:
        "Job, marketplace, listing and company scrapers share field names, IDs and salary or price normalization, so data from different sites lands in one table without cleanup.",
    },
    {
      title: "Merged feeds",
      short: "12 Indian or 9 Chinese job boards in a single run.",
      description:
        "Some feeds combine many sources in one run. India Jobs pulls 12 job boards into a single schema, and China Jobs searches 9 Chinese boards at once with salaries in one monthly format.",
    },
    {
      title: "Data that AI can use",
      short: "RAG-ready chunks, and callable by AI agents.",
      description:
        "Extractors return token-counted chunks ready for RAG, and every scraper can be called by AI agents through Apify's MCP server and API.",
    },
    {
      title: "Delivery where teams work",
      short: "Schedules, webhooks, Google Sheets and n8n.",
      description:
        "Runs on schedules and ships results to the Apify API, webhooks, Google Sheets and n8n. Four published n8n templates wire scrapers into ready-made workflows.",
    },
    {
      title: "Reliability tracking",
      short: "Success rate and running cost tracked for every scraper.",
      description:
        "An internal dashboard tracks success rate, usage and running cost for every scraper, so breakage shows up as a number before it shows up as a support ticket.",
    },
  ],
  operations: {
    heading: "How one person runs it",
    intro:
      "480+ scrapers are too many to check by hand, so the system checks itself and asks me only when a decision is needed. I can set up the same safety net on your project.",
    flows: [
      {
        title: "When a scraper breaks",
        status: "Live",
        steps: [
          { label: "A run fails", detail: "on 100+ busiest scrapers" },
          { label: "Alert in minutes", detail: "likely cause attached" },
          { label: "AI drafts a fix", detail: "tested on a copy" },
          { label: "I approve", detail: "one tap, this change only", human: true },
          { label: "Fix ships", detail: "build checked" },
        ],
      },
      {
        title: "When I add a scraper",
        status: "In use",
        steps: [
          { label: "Demand check", detail: "is anyone looking for it?" },
          { label: "Agents build and test", detail: "up to 5 at once" },
          { label: "I review the code", detail: "every scraper", human: true },
          { label: "Goes live", detail: "pricing and store page" },
        ],
      },
    ],
    limits: [
      "12 agent runs a day, max",
      "$2 a day test budget",
      "1 fix per scraper at a time",
      "Approval expires in 48h",
      "Ignores instructions inside web pages",
    ],
    items: [
      {
        title: "Alerts on customer runs",
        status: "Live",
        description:
          "Apify only tells you when your own runs fail, so a customer's broken run used to go unseen. Now every run on 100+ of the busiest scrapers reports back when it ends. A failure reaches my phone within minutes with the likely cause, like running out of memory or timing out. Repeats of the same bug arrive as one message.",
      },
      {
        title: "An AI agent drafts the fix",
        status: "Live",
        description:
          "When a scraper fails Apify's daily check twice, an AI agent looks for the cause and writes a fix. It tests the fix on a separate copy while the live scraper keeps running. Then I get one message with the change and approve or reject it with a tap. The agent starts before Apify would mark the scraper as broken.",
      },
      {
        title: "Hard limits on the agent",
        status: "Live",
        description:
          "The agent runs at most 12 times a day and spends at most $2 a day on test runs. It works on one fix per scraper at a time. My approval covers only the exact change I reviewed and expires after 48 hours. It reads website text and user inputs as plain data and takes no instructions from them, so a web page can't talk it into anything.",
      },
      {
        title: "New scrapers wait for my review",
        status: "In use",
        description:
          "Up to five builder agents work at once. Each one checks there is demand, builds the scraper and tests it, then stops until I read the code. Pricing and the store page go live only after that. 30+ scrapers have shipped this way, and 20+ ideas were dropped at the checks.",
      },
    ],
  },
  glance: {
    problem: "Teams need data from sites with no API, and one-off scripts break when the site changes.",
    built: "Ready-made scrapers that share one schema, run on a schedule and return only what changed.",
    result: "Teams get a clean data feed without maintaining a scraper, and issues get answered in ~4h.",
  },
  problem:
    "Teams building AI products, lead lists and market research keep needing data from websites that have no API. Their options are a one-off script that breaks the next time the site changes, or a data vendor with a sales call, an annual contract and weeks of setup. Either way the team ends up owning a pipeline they never wanted to maintain.",
  whatIBuilt:
    "A scraper factory. One TypeScript monorepo where every scraper shares the same input contract, output schema, proxy handling and test harness, so a new site goes from idea to a published, documented scraper quickly. Each scraper is a small data product on Apify with its own pricing, schedules, API access and integrations. Coverage spans jobs, e-commerce, leads, real estate and social data, including hard regional sources in China, Russia and Central Asia, the Middle East, Japan and India. Feeds such as India Jobs merge a dozen boards into one schema, and monitor mode returns only what changed since the last run. The Zhaopin and Coles scrapers alone have each run 35k+ times. getascraper.com is the self-serve catalog; custom feeds and AI work built on top of them are what I take on as freelance projects.",
  stats: [
    { label: "Public scrapers", value: "480+", url: "https://apify.com/getascraper" },
    { label: "Runs a month", value: "60k+" },
    { label: "Run success", value: "99%+" },
    { label: "Rating, 140+ reviews", value: "4.8+" },
    { label: "Total runs", value: "230k+" },
    { label: "Issue response", value: "~4h" },
    { label: "n8n templates", value: "4", url: "https://n8n.io/creators/devanshtiwari/" },
  ],
  tech: [
    "TypeScript",
    "Node.js",
    "Apify SDK",
    "Crawlee",
    "Playwright",
    "Cheerio",
    "got-scraping",
    "n8n",
    "Next.js",
  ],
}
