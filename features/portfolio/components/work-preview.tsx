import Link from "next/link"
import { ArrowRightIcon } from "lucide-react"
import { WORK_PROJECTS } from "@/features/work/data/projects"
import { ProjectThumbnail } from "@/features/work/components/project-thumbnail"
import type { ProjectShowcase, WorkProject } from "@/features/work/types/project"
import { cn } from "@/lib/utils"
import { toneClass, type Tone } from "@/lib/tones"
import { Panel, PanelHeader, PanelTitle } from "./panel"

// Color carries one meaning in this section: who the work was for.
const KIND: Record<ProjectShowcase["kind"], { label: string; tone: Tone }> = {
  client: { label: "Client", tone: "teal" },
  "side-project": { label: "Own product", tone: "ochre" },
}

type Showcased = WorkProject & { showcase: ProjectShowcase }

export function WorkPreview() {
  // Lead plus two: the grid below the lead is two columns wide.
  const showcased = WORK_PROJECTS.filter(
    (p): p is Showcased => Boolean(p.featured && p.showcase)
  ).slice(0, 3)
  const [lead, ...rest] = showcased
  const more = WORK_PROJECTS.filter((p) => !showcased.includes(p as Showcased))

  if (!lead) return null

  return (
    <Panel id="work">
      <PanelHeader>
        <PanelTitle>Selected work</PanelTitle>
      </PanelHeader>

      <ShowcaseItem project={lead} lead />

      {rest.length > 0 && (
        <div className="screen-line-top grid divide-y divide-line sm:grid-cols-2 sm:divide-x sm:divide-y-0">
          {rest.map((project) => (
            <ShowcaseItem key={project.slug} project={project} />
          ))}
        </div>
      )}

      {more.length > 0 && (
        <Link
          href="/work"
          className="group screen-line-top flex cursor-pointer items-center justify-between gap-4 px-4 py-3 transition-colors duration-200 ease-out hover:bg-accent/40"
        >
          <p className="text-sm text-muted-foreground">
            <span className="font-medium text-foreground">{more.length} more projects</span>
            <span className="max-sm:hidden">
              , including {more.slice(0, 3).map((p) => p.title).join(", ")}
            </span>
          </p>
          <span className="inline-flex shrink-0 items-center gap-1.5 text-sm font-medium text-foreground transition-colors group-hover:text-brand">
            All work
            <ArrowRightIcon className="h-4 w-4 transition-transform duration-200 ease-out-strong group-hover:translate-x-0.5" />
          </span>
        </Link>
      )}
    </Panel>
  )
}

function ShowcaseItem({ project, lead = false }: { project: Showcased; lead?: boolean }) {
  const { showcase } = project
  const kind = KIND[showcase.kind]
  const year = project.period.match(/\d{4}/g)?.at(-1)

  return (
    <Link
      href={`/work/${project.slug}`}
      className={cn(
        "group flex cursor-pointer flex-col gap-4 transition-colors duration-200 ease-out hover:bg-accent/40",
        lead ? "p-4 sm:p-5" : "p-4"
      )}
    >
      {project.thumbnail && (
        <div className="transition-transform duration-500 ease-out-strong group-hover:scale-[1.01]">
          <ProjectThumbnail
            src={project.thumbnail}
            alt={project.title}
            url={project.liveUrl?.replace(/https?:\/\//, "")}
            type={project.thumbnailType || "browser"}
            variant={lead ? "detail" : "card"}
          />
        </div>
      )}

      <div>
        <p className="flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
          <span className={cn(toneClass(kind.tone), "inline-flex items-center gap-1.5 text-tone")}>
            <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-tone" />
            {kind.label}
          </span>
          <span aria-hidden className="text-line">/</span>
          <span>{showcase.context}</span>
          {year && (
            <>
              <span aria-hidden className="text-line">/</span>
              <span>{year}</span>
            </>
          )}
        </p>

        <h3
          className={cn(
            "mt-2 font-semibold leading-tight tracking-tight transition-colors duration-200 group-hover:text-brand",
            lead ? "text-2xl" : "text-xl"
          )}
        >
          {project.title}
        </h3>

        <p
          className={cn(
            "mt-1.5 leading-relaxed text-muted-foreground text-pretty",
            lead ? "max-w-[58ch] text-base" : "text-[15px]"
          )}
        >
          {showcase.summary}
        </p>
      </div>

      <ul
        className={cn(
          "mt-auto grid grid-cols-2 gap-4 border-t border-dashed border-line pt-3",
          lead && showcase.outcomes.length > 2 && "sm:grid-cols-4"
        )}
      >
        {showcase.outcomes.map((outcome) => (
          <li key={outcome.label}>
            <p className="font-serif text-3xl leading-none tabular-nums">{outcome.value}</p>
            <p className="mt-1 font-mono text-[11px] text-muted-foreground">{outcome.label}</p>
          </li>
        ))}
      </ul>

      <span className="inline-flex items-center gap-1.5 text-sm font-medium text-foreground transition-colors duration-200 group-hover:text-brand">
        Read the case study
        <ArrowRightIcon className="h-4 w-4 transition-transform duration-200 ease-out-strong group-hover:translate-x-0.5" />
      </span>
    </Link>
  )
}
