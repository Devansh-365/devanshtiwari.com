import Image from "next/image"
import Link from "next/link"
import { ArrowRightIcon, ArrowUpRightIcon } from "lucide-react"
import { WORK_PROJECTS } from "@/features/work/data/projects"
import type { ProjectShowcase, WorkProject } from "@/features/work/types/project"
import { Panel, PanelFooterLink, PanelHeader, PanelTitle } from "./panel"
import { WorkRows } from "./work-rows"

type Showcased = WorkProject & { showcase: ProjectShowcase }

// Short labels for the year list: what it is, in a few plain words.
// Experiment copy; move into the project data files if this layout stays.
export const TAGLINES: Record<string, string> = {
  getascraper: "Ready-made scrapers for sites with no API",
  "deliverist-chatbot": "Booking chatbot for luggage delivery",
  "nateeq-ai": "White-label AI voice assistants",
  "apify-insights-mcp": "Ask your AI about your Apify account",
  "insights-plus-for-apify": "The analytics Apify's console is missing",
  metis: "AI stock analysis for swing traders",
  nyasa: "Tells humans, AI agents and bots apart",
  sheetforge: "Google Sheets as a real backend",
  hisaab: "Trading journal with no backend",
  daysleft: "The year's days left, in your menu bar",
  freellm: "One endpoint for 10 free LLMs",
  replyguy: "Scores tweets and drafts replies",
  buzzwav: "Reddit threads into content ideas",
  competitorfinder: "Find competitors across Indian directories",
  "llmstext-generator": "Turn any site into llms.txt",
  "masari-portal": "Bilingual intranet for a Saudi agency",
  "deliverist-mobile": "Logistics app with tax invoices",
}

export function WorkPreview() {
  const lead = WORK_PROJECTS.find(
    (p): p is Showcased => Boolean(p.featured && p.showcase)
  )
  if (!lead) return null

  const byYear = new Map<string, WorkProject[]>()
  for (const p of WORK_PROJECTS) {
    if (p.slug === lead.slug) continue
    const year = p.period.match(/\d{4}/g)?.at(-1) ?? "Earlier"
    byYear.set(year, [...(byYear.get(year) ?? []), p])
  }
  const years = [...byYear.keys()].sort((a, b) => b.localeCompare(a))

  return (
    <Panel id="work">
      <PanelHeader>
        <PanelTitle icon="parcel">Work</PanelTitle>
      </PanelHeader>

      <LeadCard project={lead} />

      <div className="px-6 pb-4">
        <WorkRows
          groups={years.map((year) => ({
            year,
            items: byYear.get(year)!.map((p) => ({
              slug: p.slug,
              title: p.title,
              tagline: TAGLINES[p.slug] ?? p.oneLiner,
              tone: p.tone ?? "teal",
              year,
              thumbnail: p.thumbnail,
            })),
          }))}
        />
      </div>

      <PanelFooterLink href="/work">
        See all case studies
        <ArrowUpRightIcon className="h-3.5 w-3.5 transition-transform duration-200 ease-out-strong group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
      </PanelFooterLink>
    </Panel>
  )
}

// The one project that gets a picture: what I'm building right now.
function LeadCard({ project }: { project: Showcased }) {
  const { showcase } = project
  return (
    <Link
      href={`/work/${project.slug}`}
      className="hover-card group grid cursor-pointer gap-5 border-b border-line px-6 py-5 sm:grid-cols-[1fr_232px]"
    >
      <div className="flex min-w-0 flex-col">
        <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
          <span className="h-1.5 w-1.5 rounded-full bg-brand" />
          Now building, own product
        </p>
        <h3 className="mt-1.5 flex items-center gap-2 text-base font-semibold tracking-tight transition-colors duration-200 group-hover:text-brand">
          {/* The GetAScraper mark, tinted to the text color so it never adds a second accent. */}
          <span
            aria-hidden
            className="h-[18px] w-[18px] shrink-0 bg-current"
            style={{
              maskImage: "url(/work/getascraper-mark.png)",
              WebkitMaskImage: "url(/work/getascraper-mark.png)",
              maskSize: "contain",
              WebkitMaskSize: "contain",
              maskRepeat: "no-repeat",
              WebkitMaskRepeat: "no-repeat",
            }}
          />
          {project.title}
        </h3>
        <p className="mt-1 text-sm leading-6 text-muted-foreground text-pretty">{showcase.summary}</p>
        <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-1 font-mono text-xs text-muted-foreground">
          {showcase.outcomes.slice(0, 2).map((o) => (
            <li key={o.label}>
              <span className="text-foreground">{o.value}</span> {o.label}
            </li>
          ))}
        </ul>
        <span className="mt-auto inline-flex items-center gap-1 pt-3 text-sm font-medium transition-colors duration-200 group-hover:text-brand">
          Read the case study
          <ArrowRightIcon className="h-3.5 w-3.5 transition-transform duration-200 ease-out-strong group-hover:translate-x-0.5" />
        </span>
      </div>

      {project.thumbnail && (
        <div className="overflow-hidden rounded-md border border-line bg-background max-sm:order-first">
          <Image
            src={project.thumbnail}
            alt={`${project.title} homepage`}
            width={464}
            height={290}
            sizes="(min-width: 640px) 232px, 100vw"
            className="aspect-[16/10] h-full w-full object-cover object-left-top transition-transform duration-500 ease-out-strong group-hover:scale-[1.03]"
          />
        </div>
      )}
    </Link>
  )
}
