import { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { ArrowUpRightIcon } from "lucide-react"
import { WORK_PROJECTS } from "@/features/work/data/projects"
import type { WorkProject } from "@/features/work/types/project"
import { PageIntro } from "@/components/layout/page-intro"
import { Panel, PanelHeader, PanelTitle } from "@/features/portfolio/components/panel"
import { TAGLINES } from "@/features/portfolio/components/work-preview"
import { WorkRows } from "@/features/portfolio/components/work-rows"
import { generateWorkCollectionSchemas } from "@/lib/schema"

export const metadata: Metadata = {
  title: "Work",
  description:
    "Client builds and my own products, each one shipped to real users.",
  alternates: { canonical: "/work" },
}

function yearOf(p: WorkProject) {
  return p.period.match(/\d{4}/g)?.at(-1) ?? "Earlier"
}

export default function WorkPage() {
  const featured = WORK_PROJECTS.filter((p) => p.featured)
  const [lead, ...rest] = featured
  const other = WORK_PROJECTS.filter((p) => !p.featured)
  const schemas = generateWorkCollectionSchemas(WORK_PROJECTS)

  const byYear = new Map<string, WorkProject[]>()
  for (const p of other) byYear.set(yearOf(p), [...(byYear.get(yearOf(p)) ?? []), p])
  const years = [...byYear.keys()].sort((a, b) => b.localeCompare(a))

  return (
    <div className="pb-8">
      {schemas.map((schema, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}

      <PageIntro
        icon="parcel"
        title="Work"
        description="Client builds and my own products, each one shipped to real users."
      />

      <Panel>
        <PanelHeader>
          <PanelTitle>Featured</PanelTitle>
        </PanelHeader>
        {/* One lead, then the rest in a row: the eye lands on the main product first. */}
        {lead && <LeadTile project={lead} />}
        {rest.length > 0 && (
          <div className="grid border-t border-line sm:grid-cols-3">
            {rest.map((p) => (
              <Link
                key={p.slug}
                href={`/work/${p.slug}`}
                className="hover-card group flex cursor-pointer flex-col gap-3 border-b border-line p-6 last:border-b-0 sm:border-b-0 sm:border-r sm:last:border-r-0"
              >
                {p.thumbnail && (
                  <div className="overflow-hidden rounded-md border border-line bg-background">
                    <Image
                      src={p.thumbnail}
                      alt={`${p.title} screenshot`}
                      width={480}
                      height={300}
                      sizes="(min-width: 768px) 208px, 100vw"
                      className="aspect-[16/10] w-full object-cover object-left-top transition-transform duration-500 ease-out-strong group-hover:scale-[1.04]"
                    />
                  </div>
                )}
                <div className="min-w-0">
                  <h3 className="flex items-center justify-between gap-2 text-sm font-semibold tracking-tight transition-colors duration-200 group-hover:text-brand">
                    <span className="truncate">{p.title}</span>
                    <ArrowUpRightIcon aria-hidden className="h-3.5 w-3.5 shrink-0 text-muted-foreground/60 transition-[transform,color] duration-200 ease-out-strong group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand" />
                  </h3>
                  <p className="mt-0.5 font-mono text-xs text-muted-foreground">{yearOf(p)}</p>
                  <p className="mt-2 line-clamp-2 text-sm leading-6 text-muted-foreground text-pretty">
                    {TAGLINES[p.slug] ?? p.oneLiner}
                  </p>
                  {p.stats?.[0] && (
                    <p className="mt-2 text-xs text-muted-foreground">
                      <span className="font-mono tabular-nums text-foreground">{p.stats[0].value}</span>{" "}
                      {p.stats[0].label.toLowerCase()}
                    </p>
                  )}
                </div>
              </Link>
            ))}
          </div>
        )}
      </Panel>

      {years.length > 0 && (
        <Panel>
          <PanelHeader>
            <PanelTitle>More work</PanelTitle>
          </PanelHeader>
          <div className="px-6 py-4">
            <WorkRows
              groups={years.map((year) => ({
                year,
                items: byYear.get(year)!.map((p) => ({
                  slug: p.slug,
                  title: p.title,
                  tagline: TAGLINES[p.slug] ?? p.oneLiner,
                  tone: p.tone ?? "brand",
                  year,
                  thumbnail: p.thumbnail,
                })),
              }))}
            />
          </div>
        </Panel>
      )}
    </div>
  )
}

// The main product, wide: words on the left, picture on the right.
function LeadTile({ project: p }: { project: WorkProject }) {
  return (
    <Link
      href={`/work/${p.slug}`}
      className="hover-card group grid cursor-pointer items-center gap-6 p-6 sm:grid-cols-[1fr_300px]"
    >
      <div className="min-w-0">
        <p className="inline-flex items-center gap-2 text-xs text-muted-foreground">
          <span className="relative inline-flex h-1.5 w-1.5">
            <span className="absolute inset-0 animate-ping rounded-full bg-success/60 motion-reduce:hidden" />
            <span className="relative inline-block h-1.5 w-1.5 rounded-full bg-success" />
          </span>
          Now building
        </p>
        <h2 className="mt-2 flex items-center gap-2 text-xl font-semibold tracking-tight transition-colors duration-200 group-hover:text-brand">
          {p.title}
          <ArrowUpRightIcon aria-hidden className="h-4 w-4 text-muted-foreground/60 transition-[transform,color] duration-200 ease-out-strong group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand" />
        </h2>
        <p className="mt-2 text-sm leading-6 text-muted-foreground text-pretty">{p.oneLiner}</p>
        {p.stats && p.stats.length > 0 && (
          <dl className="mt-4 grid grid-cols-2 gap-x-6 gap-y-3 sm:grid-cols-3">
            {p.stats.slice(0, 3).map((st) => (
              <div key={st.label} className="flex flex-col-reverse">
                <dt className="text-xs text-muted-foreground">{st.label}</dt>
                <dd className="font-mono text-lg tabular-nums text-foreground">{st.value}</dd>
              </div>
            ))}
          </dl>
        )}
      </div>
      {p.thumbnail && (
        <div className="overflow-hidden rounded-md border border-line bg-background max-sm:order-first">
          <Image
            src={p.thumbnail}
            alt={`${p.title} screenshot`}
            width={600}
            height={375}
            sizes="(min-width: 640px) 300px, 100vw"
            priority
            className="aspect-[16/10] w-full object-cover object-left-top transition-transform duration-500 ease-out-strong group-hover:scale-[1.03]"
          />
        </div>
      )}
    </Link>
  )
}
