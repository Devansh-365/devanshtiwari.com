import type { WorkProject } from "../../types/project"

// Started as a fork of Iñigo Garcia Olaizola's project; the credit stays in
// the copy. No thumbnail on purpose: the store images use a demo account with
// revenue figures that could be misread as mine.
export const insightsPlus: WorkProject = {
  slug: "insights-plus-for-apify",
  tone: "sage",
  title: "Insights Plus for Apify",
  status: "shipped",
  oneLiner:
    "Chrome extension, live on the Chrome Web Store, that adds the analytics Apify's console is missing: any date range, every scraper in one table, and what to fix first.",
  role: "Maintainer, main developer",
  company: "Open source",
  period: "2026",
  liveUrl:
    "https://chromewebstore.google.com/detail/insights-plus-for-apify/hompbapnjiphobkegjlcijoanjapmnhc",
  githubUrl: "https://github.com/Devansh-365/apify-insights-plus",
  highlights: [
    "Live on the Chrome Web Store after passing Google's review",
    "Asks for one permission. It can only read a fixed list of Apify pages, and your login stays inside the Apify tab",
    "If Apify changes its console, the affected view switches back to Apify's original page, so nothing breaks for you",
    "900+ automated test checks, plus a privacy policy and a security policy",
    "Started as a fork of Iñigo Garcia Olaizola's open-source project. I rewrote most of it and maintain it now",
    "For a client, this is the same job as an internal dashboard: take data a tool buries and turn it into a short list of what to do next",
  ],
  features: [
    {
      title: "Any date range",
      short: "Earnings over any range, by day, week or month.",
      description:
        "Earnings and usage over any span of months, grouped by day, week or month. Click a bar to see which scrapers earned it, or export the range as JSON.",
    },
    {
      title: "Every scraper in one table",
      short: "Ranked, with flags to fix, reprice or promote.",
      description:
        "All scrapers ranked side by side with their month-over-month pace, plus flags for which ones to fix, reprice or promote.",
    },
    {
      title: "Where users drop off",
      short: "Leaking, rising, fading or converting, per scraper.",
      description:
        "Each scraper is marked as leaking, rising, fading or converting, so you know where your next hour is best spent.",
    },
    {
      title: "A daily to-do list",
      short: "Quality issues ranked by the money at stake.",
      description:
        "Quality issues ranked by how much each scraper earns, with done and snooze, so the most expensive problem comes first.",
    },
    {
      title: "Run health",
      short: "Daily success trends across the whole catalog.",
      description:
        "Daily success trends across the whole catalog, filtered by scraper or store status.",
    },
    {
      title: "Builder benchmark",
      short: "A daily ranking of 7,500+ public builders.",
      description:
        "A daily ranking of 7,500+ public Apify builders, so you can see where you stand.",
    },
  ],
  glance: {
    problem: "Apify's console shows one month and one scraper at a time.",
    built: "A Chrome extension that adds any date range, a full catalog table and a daily to-do list.",
    result: "Questions like \"which scraper is losing users?\" take one screen to answer.",
  },
  problem:
    "Apify's console shows earnings and usage one month and one scraper at a time. With hundreds of scrapers I couldn't answer simple questions quickly: which ones are losing users, which need fixing, which should cost more. Other creators with big catalogs have the same problem.",
  whatIBuilt:
    "A Chrome extension that adds new views inside the Apify console: any date range, every scraper ranked in one table, flags for what to fix or reprice, a daily to-do list, run health trends and a daily benchmark of public builders. It reads only, asks for one permission, and falls back to Apify's own pages if the console changes.",
  stats: [
    {
      label: "Chrome Web Store",
      value: "Live",
      url: "https://chromewebstore.google.com/detail/insights-plus-for-apify/hompbapnjiphobkegjlcijoanjapmnhc",
    },
    { label: "Permission it asks for", value: "One" },
    { label: "Test checks", value: "900+" },
    { label: "Builders ranked daily", value: "7,500+" },
  ],
  tech: ["JavaScript", "Chrome Extensions (MV3)", "Apify API", "GitLab CI"],
}
