import type { WorkProject } from "../../types/project"

// Provider list and numbers match the v2.2.0 README and freellms.vercel.app.
// Mistral, Cerebras and GitHub Models were dropped in Dec 2026 when their
// free API tiers ended.
export const freellm: WorkProject = {
  slug: "freellm",
  tone: "teal",
  title: "FreeLLM",
  status: "shipped",
  oneLiner:
    "OpenAI-compatible gateway that pools 10 free LLM providers into one endpoint. When one rate-limits, the next one answers.",
  role: "Solo Builder",
  company: "Side Project",
  period: "2026",
  liveUrl: "https://freellms.vercel.app",
  githubUrl: "https://github.com/Devansh-365/freellm",
  thumbnail: "/work/freellm.png",
  glance: {
    problem: "Free LLM tiers hit rate limits fast, and each one has its own SDK and keys.",
    built: "One OpenAI-compatible endpoint over the free tiers of Groq, Gemini, NVIDIA NIM, Cloudflare and more.",
    result: "Apps keep answering when one free tier hits its limit, for $0.",
  },
  problem:
    "Plenty of LLM providers still have a free tier, but using them is painful. Each one ships its own SDK, has its own rate limits and goes down at the worst time. To ship anything you end up writing provider-switching logic, handling 429s and juggling API keys across a stack of dashboards. Hit a limit and your app stops.",
  whatIBuilt:
    "A self-hosted gateway that speaks the OpenAI Chat Completions API and routes requests across Groq, Gemini, NVIDIA NIM, Cloudflare Workers AI, Amazon Nova, OpenRouter, Z.ai, Requesty, Kilo Gateway and Ollama. That covers 30+ hosted models plus any local Ollama model. Three meta-models (free-fast, free-smart, free) pick the provider for you. Per-provider circuit breakers skip failing providers and retry them later. Keys rotate per provider, and a 429 cools down only that key. Identical prompts come back from cache in about 23 ms without using provider quota. A privacy header limits a request to providers that don't train on API data. Token use is tracked per provider on a rolling 24 hours and shown in a live dashboard. It also issues scoped sub-keys with per-user limits, so the gateway can sit behind a real app. MIT licensed, with 500+ tests, and deploys in about 2 minutes.",
  features: [
    {
      title: "Drop-in OpenAI SDK",
      short: "Change one base URL, keep your code.",
      description:
        "Speaks the Chat Completions API, including streaming, tool calls, JSON mode and image inputs. Existing OpenAI SDK code works across all 10 providers after a one-line base URL change.",
    },
    {
      title: "Automatic failover",
      short: "When one provider rate-limits, the next one answers.",
      description:
        "If Groq returns a 429, the request moves to Cloudflare, then Gemini, then NVIDIA NIM. Every response says which provider answered and why, and a strict mode can refuse silent substitution.",
    },
    {
      title: "Three meta-models",
      short: "Ask for fast, smart or always-up, and it picks the provider.",
      description:
        "Pick a strategy instead of a provider: free-fast for speed, free-smart for reasoning, free for the most uptime. The gateway chooses the backend and falls back down the chain.",
    },
    {
      title: "Circuit breakers and key rotation",
      short: "Skips failing providers, rotates keys on its own.",
      description:
        "Each provider has its own health state (closed, open, half-open). A failing provider is skipped, then tested again. Several keys per provider rotate automatically, and a 429 cools down only the key that hit it.",
    },
    {
      title: "Response cache",
      short: "Repeat prompts back in about 23 ms, no quota used.",
      description:
        "Identical prompts return from cache in about 23 ms instead of about 210 ms from a provider, and use none of your free quota.",
    },
    {
      title: "Privacy routing",
      short: "One header keeps prompts away from providers that train.",
      description:
        "Send X-FreeLLM-Privacy: no-training and only providers that don't train on API data (Groq, Cloudflare and local Ollama) can answer the request.",
    },
  ],
  stats: [
    { label: "Cost", value: "$0" },
    { label: "Free providers pooled", value: "Ten" },
    { label: "Hosted models", value: "30+" },
    { label: "Repeat prompts", value: "~23ms" },
    { label: "Tests passing", value: "500+" },
    { label: "To deploy", value: "2 min" },
  ],
  tech: [
    "TypeScript",
    "Express 5",
    "Node.js 22",
    "React",
    "Vite",
    "Tailwind CSS",
    "Astro Starlight",
    "Zod",
    "Docker",
  ],
  architectureImage: "freellm-architecture.png",
}
