import type { Tone } from "@/lib/tones"

export type ProjectStatus = "shipped" | "beta" | "in-progress" | "archived" | "ended"

export type ProjectFeature = {
  title: string
  description: string
  /** One line (about 10 words) for the glance tile; the description goes in the full write-up */
  short?: string
}

/** The case study in three beats, each under ~16 words. Read in seconds. */
export type ProjectGlance = {
  problem: string
  built: string
  result: string
}

/** A step diagram, e.g. "When a scraper breaks". `human` marks the step where I decide. */
export type ProjectFlow = {
  title: string
  status?: string
  steps: { label: string; detail?: string; human?: boolean }[]
}

/** Homepage showcase copy: written for a client skimming, not for the case study. */
export type ProjectShowcase = {
  /** Client engagement or my own product. Drives the label color on the homepage. */
  kind: "client" | "side-project"
  /** Sector and market, e.g. "Logistics · Saudi Arabia" */
  context: string
  /** One sentence: who it serves and what shipped */
  summary: string
  /** Two results a client cares about, shown large */
  outcomes: { value: string; label: string }[]
}

/** How a product is run day to day: monitoring, automation, review gates. */
export type ProjectOperations = {
  /** Section label, e.g. "How one person runs it" */
  heading: string
  /** Why this matters to a client, in a sentence or two */
  intro: string
  /** Step diagrams shown at a glance */
  flows?: ProjectFlow[]
  /** Short guardrail chips, e.g. "$2 a day test budget" */
  limits?: string[]
  /** Each piece of the setup in full; shown in the write-up */
  items: { title: string; status: string; description: string }[]
}

export type WorkProject = {
  slug: string
  title: string
  oneLiner: string
  role: string
  company: string
  period: string
  featured?: boolean
  showcase?: ProjectShowcase
  status?: ProjectStatus
  highlights?: string[]
  features?: ProjectFeature[]
  /** Accent for this project's page and card, chosen to suit the product. Brand stays for actions. */
  tone?: Tone
  glance?: ProjectGlance
  operations?: ProjectOperations
  liveUrl?: string
  githubUrl?: string
  demoUrl?: string
  thumbnail?: string
  thumbnailType?: "browser" | "banner"
  problem: string
  whatIBuilt: string
  /** The first four lead the page as big numbers, so put outcomes first */
  stats?: { label: string; value: string; url?: string }[]
  tech: string[]
  architectureImage?: string
  canvasUrl?: string
  canvasScreenshotUrl?: string
}
