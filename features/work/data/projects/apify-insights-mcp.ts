import type { WorkProject } from "../../types/project"

// Released on GitHub only (not on npm), so there is no "Live" link.
export const apifyInsightsMcp: WorkProject = {
  slug: "apify-insights-mcp",
  tone: "ember",
  title: "Apify Insights MCP",
  status: "shipped",
  oneLiner:
    "Open-source MCP server that lets Apify creators ask Claude, Codex or Cursor about their own account: what earns, what broke and what to fix.",
  role: "Creator, sole engineer",
  company: "Open source",
  period: "2026",
  githubUrl: "https://github.com/Devansh-365/apify-insights-mcp",
  highlights: [
    "Ask in plain words, like \"what broke last night?\", and get answers from live account data",
    "One command adds it to Claude Code, Codex, Gemini CLI, Cursor and more",
    "It can only read. A fixed list of allowed requests means it can't change or delete anything",
    "200+ automated tests and 7 releases in 3 days",
    "The same pattern works for a client: give your team's AI assistant safe, read-only access to data it can't reach today",
  ],
  features: [
    {
      title: "Morning brief",
      short: "One question for earnings, failures and what needs attention.",
      description:
        "Ask \"how am I doing?\" and get earnings, failed runs and the scrapers that need attention in one answer.",
    },
    {
      title: "Why runs failed",
      short: "Failed runs with log lines and the build behind them.",
      description:
        "Failed runs per day, the last lines of each log, and the build that was live when the failures started.",
    },
    {
      title: "Pricing help",
      short: "Profit per scraper and the break-even price.",
      description:
        "Profit per scraper and the break-even price, so you can see which ones lose money and what price fixes that.",
    },
    {
      title: "Growth and rank",
      short: "User drop-off, rising and fading scrapers, and store rank.",
      description:
        "Where users drop off, which scrapers are rising or fading, and where you rank in the store.",
    },
    {
      title: "No token copying",
      short: "A short-lived login token, passed only when needed.",
      description:
        "A small browser bridge hands over a short-lived login token only when the server asks for one, saved in a file only you can read.",
    },
    {
      title: "Built for AI assistants",
      short: "Read-only tools, and \"not available\" instead of zero.",
      description:
        "Every tool is marked read-only, a glossary explains each metric, and missing data shows as \"not available\" instead of zero, so the assistant doesn't guess.",
    },
  ],
  glance: {
    problem: "Account answers were scattered across Apify's console, and AI assistants couldn't see them.",
    built: "A read-only MCP server that plugs into Claude, Codex, Cursor and other AI apps.",
    result: "Ask \"what broke last night?\" and get the answer from live data.",
  },
  problem:
    "The answers I needed every morning were spread across Apify's console: what earned, which runs failed and why, where users dropped off, how I ranked in the store. Getting them meant a lot of clicking, and an AI assistant couldn't help because most of that data has no public API.",
  whatIBuilt:
    "An MCP server that connects an AI assistant to an Apify account, read-only. It has 12 tools covering earnings, break-even prices, failed runs with log lines, user drop-off, quality fixes and store rank. One setup command adds it to Claude Code, Codex, Gemini CLI, Cursor and other AI apps, and a small browser bridge passes a short-lived login token so nobody copies tokens by hand.",
  stats: [
    { label: "Tools", value: "12" },
    { label: "AI apps supported", value: "6+" },
    { label: "Tests", value: "200+" },
    { label: "Releases in 3 days", value: "7", url: "https://github.com/Devansh-365/apify-insights-mcp/releases" },
  ],
  tech: ["TypeScript", "MCP SDK", "Node.js", "esbuild", "Vitest"],
}
