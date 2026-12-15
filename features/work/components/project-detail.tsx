import Link from "next/link"
import Image from "next/image"
import {
  ArrowDownIcon,
  ArrowLeftIcon,
  ArrowRightIcon,
  ArrowUpRightIcon,
  ChevronDownIcon,
  CircleAlertIcon,
  ExternalLinkIcon,
  GithubIcon,
  HammerIcon,
  PlayIcon,
  TrendingUpIcon,
} from "lucide-react"
import { Tag } from "@/components/ui/tag"
import { CTA } from "@/features/portfolio/components/cta"
import { cn } from "@/lib/utils"
import { toneAt, toneClass } from "@/lib/tones"
import { Doodle, type DoodleName } from "@/components/icons/doodle"
import { ProjectThumbnail } from "./project-thumbnail"
import { HighlightedText } from "./highlighted-text"
import { StatusBadge } from "./status-badge"
import { ProjectCanvasProbe } from "./project-canvas-probe"
import { PageActions } from "@/components/content/blog/page-actions"
import { getProjectMarkdown, workUrl } from "@/lib/work-markdown"
import type { ProjectFlow, ProjectGlance, WorkProject } from "../types/project"
import { WORK_PROJECTS } from "../data/projects"
import { PROJECT_BLOG_LINKS } from "../data/project-blog-links"
import { getTechIconUrl } from "../data/tech-icons"

// The story reads left to right; type weight rises toward the result.
const STORY: Array<{
  key: keyof ProjectGlance
  label: string
  icon: typeof CircleAlertIcon
  text: string
}> = [
  { key: "problem", label: "Problem", icon: CircleAlertIcon, text: "text-muted-foreground" },
  { key: "built", label: "What I built", icon: HammerIcon, text: "text-foreground/85" },
  { key: "result", label: "Result", icon: TrendingUpIcon, text: "font-medium text-foreground" },
]

function getRelatedProjects(current: WorkProject, count = 3): WorkProject[] {
  const currentTech = new Set(current.tech)
  const scored = WORK_PROJECTS.filter((p) => p.slug !== current.slug).map((p) => {
    const overlap = p.tech.filter((t) => currentTech.has(t)).length
    return { project: p, overlap }
  })
  scored.sort((a, b) => {
    if (b.overlap !== a.overlap) return b.overlap - a.overlap
    const featuredDiff = (b.project.featured ? 1 : 0) - (a.project.featured ? 1 : 0)
    return featuredDiff
  })
  return scored.slice(0, count).map((s) => s.project)
}

/** Each project's own accent; falls back to the shared rotation by list position. */
function projectTone(p: WorkProject) {
  return p.tone ?? toneAt(Math.max(0, WORK_PROJECTS.findIndex((x) => x.slug === p.slug)))
}

function firstSentence(text: string) {
  return (text.match(/^.*?[.!?](\s|$)/)?.[0] ?? text).trim()
}

function countWords(...parts: Array<string | undefined>) {
  return parts.join(" ").split(/\s+/).filter(Boolean).length
}

// Same title bar as the homepage panels: tinted strip, drawn icon, 24px edge.
// `plain` is for headings nested inside a section (the write-up).
function SectionHeading({ label, icon, plain }: { label: string; icon?: DoodleName; plain?: boolean }) {
  if (plain) return <h3 className="mb-4 text-base font-semibold tracking-tight">{label}</h3>
  return (
    <h2 data-doodle-trigger className="-mx-6 -mt-6 mb-6 flex items-center gap-2.5 border-b border-line bg-foreground/[0.03] px-6 py-2 text-base font-semibold tracking-tight">
      {icon && <Doodle name={icon} className="h-[26px] w-[26px] text-foreground/80" />}
      {label}
    </h2>
  )
}

export function ProjectDetail({ project }: { project: WorkProject }) {
  // Layer 1: the first four stats lead as big numbers; the rest wait in the write-up.
  const leadStats = project.stats?.slice(0, 4) ?? []
  const moreStats = project.stats?.slice(4) ?? []
  // One size per row, so a long value doesn't leave its neighbours mismatched.
  const leadSize = Math.max(0, ...leadStats.map((s) => s.value.length)) > 8 ? "text-2xl" : "text-3xl"
  const features = project.features ?? []
  const ops = project.operations

  const writeupWords = countWords(
    project.problem,
    ...(project.highlights ?? []),
    ...features.map((f) => f.description),
    ...(ops?.items ?? []).map((i) => i.description),
    features.length ? undefined : project.whatIBuilt
  )
  const readMinutes = Math.max(1, Math.round(writeupWords / 200))

  // Everything inside picks up the project's tone through --tone
  // (text-tone, bg-tone/10, bg-tone-wash). Brand stays for actions.
  return (
    <div className={toneClass(projectTone(project))}>
      {/* Back link */}
      <div className="flex items-center justify-between border-b border-line px-6 py-2.5">
        <Link
          href="/work"
          className="group inline-flex cursor-pointer items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeftIcon className="h-4 w-4 transition-transform duration-200 ease-out-strong group-hover:-translate-x-0.5" />
          All work
        </Link>

        <div className="flex items-center gap-2">
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-7 items-center gap-1.5 rounded-md border border-line px-2.5 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              <GithubIcon className="h-3.5 w-3.5" />
              Source
            </a>
          )}
          {project.demoUrl && (
            <a
              href={project.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-7 items-center gap-1.5 rounded-md border border-line px-2.5 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              <PlayIcon className="h-3.5 w-3.5" />
              Demo
            </a>
          )}
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-7 items-center gap-1.5 rounded-md bg-brand px-2.5 text-xs font-medium text-brand-foreground transition-opacity hover:opacity-90"
            >
              <ExternalLinkIcon className="h-3.5 w-3.5" />
              Live
            </a>
          )}
        </div>
      </div>

      {/* Header: what it is, in one line. Same shape as a blog post header,
          including the Copy page / Open in AI menu. */}
      <header className="px-6 pb-6 pt-8">
        <div className="flex flex-wrap items-center gap-3">
          <h1 className="text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
            {project.title}
          </h1>
          {project.status && <StatusBadge status={project.status} />}
        </div>
        <p className="mt-3 max-w-[62ch] text-base leading-relaxed text-foreground/80 text-pretty sm:text-[17px]">
          <HighlightedText text={project.oneLiner} />
        </p>
        <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
          <p className="font-mono text-xs text-muted-foreground">
            {project.role} · {project.company} · {project.period}
          </p>
          <PageActions
            kind="project"
            slug={project.slug}
            markdown={getProjectMarkdown(project)}
            markdownUrl={`${workUrl(project.slug)}.md`}
          />
        </div>
      </header>

      {/* Layer 1: did it work? Big numbers before anything else. */}
      {leadStats.length > 0 && (
        <dl
          className={cn(
            "screen-line-top grid grid-cols-2 gap-px bg-line",
            leadStats.length >= 4 && "sm:grid-cols-4",
            leadStats.length === 3 && "sm:grid-cols-3"
          )}
        >
          {leadStats.map((stat, i) => {
            const value = (
              <span
                className={cn("block truncate font-semibold leading-none tracking-tight tabular-nums", leadSize)}
                title={stat.value}
              >
                {stat.value}
              </span>
            )
            return (
              // dt comes first for parsers; flex-col-reverse puts the number on top.
              <div
                key={stat.label}
                className={cn(
                  "flex min-w-0 flex-col-reverse bg-tone-wash px-6 py-5",
                  // An odd last cell spans the row on phones instead of leaving a gap.
                  leadStats.length % 2 === 1 && i === leadStats.length - 1 && "col-span-2 sm:col-span-1"
                )}
              >
                <dt className="mt-2 font-mono text-[11px] leading-snug text-muted-foreground text-pretty">{stat.label}</dt>
                <dd className="text-tone">
                  {stat.url ? (
                    <a
                      href={stat.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block underline decoration-tone/30 decoration-1 underline-offset-[6px] transition-colors duration-200 hover:decoration-tone"
                    >
                      {value}
                    </a>
                  ) : (
                    value
                  )}
                </dd>
              </div>
            )
          })}
        </dl>
      )}

      {/* Layer 2: the story in three beats */}
      {project.glance && <Story glance={project.glance} />}

      {project.thumbnail && (
        <div className="screen-line-top px-6 py-4">
          <ProjectThumbnail
            src={project.thumbnail}
            alt={project.title}
            url={project.liveUrl?.replace(/https?:\/\//, "")}
            type={project.thumbnailType || "browser"}
            variant="detail"
          />
        </div>
      )}

      {/* Features as one-line tiles */}
      {features.length > 0 && (
        <section className="screen-line-top px-6 py-6">
          <SectionHeading label="What it does" icon="cog" />
          <ul
            className={cn(
              "grid grid-cols-1 gap-px overflow-hidden rounded-lg border border-line bg-line",
              features.length % 3 === 0 ? "sm:grid-cols-3" : "sm:grid-cols-2"
            )}
          >
            {features.map((feature, i) => (
              <li
                key={feature.title}
                className="group relative bg-background p-4 transition-colors duration-200 ease-out hover:bg-tone-wash"
              >
                {/* Tone rule that draws in from the left on hover, as on the homepage. */}
                <span
                  aria-hidden
                  className="absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-tone transition-transform duration-300 ease-out-strong group-hover:scale-x-100"
                />
                <p className="font-mono text-[11px] text-tone">
                  {String(i + 1).padStart(2, "0")}
                </p>
                <h3 className="mt-1 text-[15px] font-medium leading-snug text-foreground">
                  {feature.title}
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground text-pretty">
                  {feature.short ?? firstSentence(feature.description)}
                </p>
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* How it runs: step diagrams and guardrail chips */}
      {ops && (
        <section className="screen-line-top px-6 py-6">
          <SectionHeading label={ops.heading} icon="gauge" />
          <p className="max-w-[62ch] text-sm leading-relaxed text-muted-foreground text-pretty">
            <HighlightedText text={ops.intro} />
          </p>

          {ops.flows?.map((flow) => <Flow key={flow.title} flow={flow} />)}

          {ops.limits && ops.limits.length > 0 && (
            <div className="mt-7">
              <p className="text-xs font-medium text-muted-foreground">
                Guardrails
              </p>
              <ul className="mt-2 flex flex-wrap gap-1.5">
                {ops.limits.map((limit) => (
                  <li
                    key={limit}
                    className="rounded-full border border-tone/25 bg-tone-wash px-2.5 py-1 font-mono text-[11px] text-foreground/80"
                  >
                    {limit}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </section>
      )}

      {/* Tech stack */}
      <div className="screen-line-top px-6 py-6">
        <div data-doodle-trigger className="-mx-6 -mt-6 mb-6 flex items-center justify-between border-b border-line bg-foreground/[0.03] px-6 py-2 text-base font-semibold tracking-tight">
          <h2 className="flex items-center gap-2.5">
            <Doodle name="data" className="h-[26px] w-[26px] text-foreground/80" />
            Tech stack
          </h2>
          <Link
            href="/work"
            className="inline-flex items-center gap-1 text-xs font-normal text-muted-foreground transition-colors hover:text-foreground"
          >
            All projects
            <ArrowRightIcon className="h-3 w-3" />
          </Link>
        </div>
        <ul className="flex flex-wrap gap-1.5">
          {project.tech.map((t) => {
            const iconUrl = getTechIconUrl(t)
            return (
              <li key={t} className="flex">
                <Tag className={iconUrl ? "gap-1.5" : undefined}>
                  {iconUrl && (
                    <img
                      src={iconUrl}
                      alt=""
                      width={12}
                      height={12}
                      aria-hidden="true"
                      className="shrink-0 grayscale opacity-60 dark:invert dark:opacity-80"
                    />
                  )}
                  {t}
                </Tag>
              </li>
            )
          })}
        </ul>
        {PROJECT_BLOG_LINKS[project.slug] && (
          <p className="mt-4 font-mono text-xs text-muted-foreground">
            Read the writeup:{" "}
            <Link
              href={PROJECT_BLOG_LINKS[project.slug]}
              className="text-foreground underline underline-offset-2 transition-opacity hover:opacity-70"
            >
              {project.title} on the blog
            </Link>
          </p>
        )}
      </div>

      {/* Layer 3: everything else, for readers who want depth. Still in the
          HTML for search engines and LLMs, just folded away. */}
      <details className="group screen-line-top">
        <summary data-doodle-trigger className="flex cursor-pointer list-none items-center justify-between gap-4 bg-foreground/[0.03] px-6 py-2 transition-colors duration-200 hover:bg-foreground/[0.06] [&::-webkit-details-marker]:hidden">
          <span className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
            <Doodle name="pencil" className="h-[26px] w-[26px] text-foreground/80" />
            <span className="text-base font-semibold tracking-tight text-foreground">Read the full write-up</span>
            <span className="font-mono text-xs text-muted-foreground">{readMinutes} min read</span>
          </span>
          <ChevronDownIcon className="h-4 w-4 shrink-0 text-tone transition-transform duration-200 group-open:rotate-180" />
        </summary>

        <div className="space-y-8 border-t border-line px-6 pb-8 pt-6">
          <WriteupBlock label="The problem">
            <p className="text-sm leading-relaxed text-muted-foreground">
              <HighlightedText text={project.problem} />
            </p>
          </WriteupBlock>

          {project.highlights && project.highlights.length > 0 && (
            <WriteupBlock label="Highlights">
              <ul className="space-y-2">
                {project.highlights.map((highlight, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm leading-relaxed text-muted-foreground">
                    <span aria-hidden className="mt-0.5 font-mono text-xs text-tone">
                      →
                    </span>
                    <span>
                      <HighlightedText text={highlight} />
                    </span>
                  </li>
                ))}
              </ul>
            </WriteupBlock>
          )}

          <WriteupBlock label="What I built">
            {features.length > 0 ? (
              <dl className="space-y-4">
                {features.map((feature) => (
                  <div key={feature.title}>
                    <dt className="text-sm font-medium text-foreground">{feature.title}</dt>
                    <dd className="mt-1 text-sm leading-relaxed text-muted-foreground">
                      <HighlightedText text={feature.description} />
                    </dd>
                  </div>
                ))}
              </dl>
            ) : (
              <p className="text-sm leading-relaxed text-muted-foreground">
                <HighlightedText text={project.whatIBuilt} />
              </p>
            )}
          </WriteupBlock>

          {ops && ops.items.length > 0 && (
            <WriteupBlock label={ops.heading}>
              <dl className="space-y-4">
                {ops.items.map((item) => (
                  <div key={item.title}>
                    <dt className="flex flex-wrap items-baseline gap-x-2 text-sm font-medium text-foreground">
                      {item.title}
                      <span className="font-mono text-[11px] font-normal text-muted-foreground">
                        {item.status}
                      </span>
                    </dt>
                    <dd className="mt-1 text-sm leading-relaxed text-muted-foreground">
                      <HighlightedText text={item.description} />
                    </dd>
                  </div>
                ))}
              </dl>
            </WriteupBlock>
          )}

          {moreStats.length > 0 && (
            <WriteupBlock label="More numbers">
              <ul className="grid grid-cols-2 gap-x-4 gap-y-3 sm:grid-cols-4">
                {moreStats.map((stat) => (
                  <li key={stat.label}>
                    {stat.url ? (
                      <a
                        href={stat.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-mono text-lg font-semibold text-tone transition-opacity hover:opacity-70"
                      >
                        {stat.value}
                      </a>
                    ) : (
                      <p className="font-mono text-lg font-semibold text-tone">{stat.value}</p>
                    )}
                    <p className="font-mono text-[11px] text-muted-foreground">{stat.label}</p>
                  </li>
                ))}
              </ul>
            </WriteupBlock>
          )}

          {project.architectureImage && (
            <WriteupBlock label="Architecture">
              <div className="overflow-hidden rounded-lg border border-line">
                <Image
                  src={project.architectureImage}
                  alt={`${project.title} architecture`}
                  width={1200}
                  height={600}
                  className="w-full"
                  unoptimized
                />
              </div>
            </WriteupBlock>
          )}

          <ProjectCanvasProbe
            canvasUrl={project.canvasUrl}
            canvasScreenshotUrl={project.canvasScreenshotUrl}
            projectTitle={project.title}
          />
        </div>
      </details>

      {/* Related projects */}
      {(() => {
        const related = getRelatedProjects(project)
        if (related.length === 0) return null
        return (
          <div className="screen-line-top px-6 py-6">
            <SectionHeading label="Related projects" icon="parcel" />
            <div className="grid grid-cols-1 gap-px overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-3">
              {related.map((rel) => (
                <Link
                  key={rel.slug}
                  href={`/work/${rel.slug}`}
                  className={cn(
                    toneClass(projectTone(rel)),
                    "group relative flex cursor-pointer flex-col gap-1 bg-background p-4 transition-colors duration-200 hover:bg-tone-wash"
                  )}
                >
                  <span
                    aria-hidden
                    className="absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-tone transition-transform duration-300 ease-out-strong group-hover:scale-x-100"
                  />
                  <span className="flex items-center justify-between gap-2 text-sm font-semibold tracking-tight text-foreground transition-colors group-hover:text-tone">
                    {rel.title}
                    <ArrowUpRightIcon aria-hidden className="h-3.5 w-3.5 shrink-0 text-muted-foreground/50 transition-[transform,color] duration-200 ease-out-strong group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-tone" />
                  </span>
                  <span className="line-clamp-2 text-sm leading-6 text-muted-foreground">
                    {rel.oneLiner}
                  </span>
                </Link>
              ))}
            </div>
          </div>
        )
      })()}

      <CTA className="border-x-0 border-t border-line" source="case-study" showOffers />
    </div>
  )
}

function Hatch() {
  return <div aria-hidden className="h-8" />
}

function Story({ glance }: { glance: ProjectGlance }) {
  return (
    <ol className="screen-line-top grid grid-cols-1 sm:grid-cols-3">
      {STORY.map((beat, i) => {
        const Icon = beat.icon
        const last = i === STORY.length - 1
        return (
          <li
            key={beat.key}
            className={cn(
              "relative px-6 py-5",
              !last && "border-b border-line sm:border-b-0 sm:border-r"
            )}
          >
            <h2
              className={cn(
                "flex items-center gap-2 text-xs font-medium",
                beat.key === "result" ? "text-tone" : "text-muted-foreground"
              )}
            >
              <span className="flex h-6 w-6 items-center justify-center rounded-md border border-tone/25 bg-tone/10 text-tone">
                <Icon aria-hidden className="h-3.5 w-3.5" />
              </span>
              {beat.label}
            </h2>
            <p className={cn("mt-2 text-[15px] leading-snug text-pretty", beat.text)}>
              <HighlightedText text={glance[beat.key]} />
            </p>

            {/* Arrow on the divider: down on phones, right on wider screens */}
            {!last && (
              <span
                aria-hidden
                className="absolute -bottom-3 left-4 z-10 flex h-6 w-6 items-center justify-center rounded-full border border-tone/30 bg-background text-tone sm:-right-3 sm:bottom-auto sm:left-auto sm:top-1/2 sm:-translate-y-1/2"
              >
                <ArrowDownIcon className="h-3 w-3 sm:hidden" />
                <ArrowRightIcon className="hidden h-3 w-3 sm:block" />
              </span>
            )}
          </li>
        )
      })}
    </ol>
  )
}

function Flow({ flow }: { flow: ProjectFlow }) {
  return (
    <div className="mt-7">
      <div className="mb-4 flex flex-wrap items-center gap-x-3 gap-y-1">
        <h3 className="text-[15px] font-medium text-foreground">{flow.title}</h3>
        {flow.status && (
          <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-muted-foreground">
            <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-success" />
            {flow.status}
          </span>
        )}
      </div>

      {/* Vertical on phones, a left-to-right row on wider screens */}
      <ol className="flex flex-col sm:grid sm:auto-cols-fr sm:grid-flow-col sm:gap-2">
        {flow.steps.map((step, i) => {
          const last = i === flow.steps.length - 1
          return (
            <li key={step.label} className="relative flex gap-3 pb-5 last:pb-0 sm:flex-col sm:gap-2 sm:pb-0">
              {!last && (
                <span
                  aria-hidden
                  className="absolute bottom-1 left-3 top-7 w-px bg-tone/30 sm:-right-1 sm:bottom-auto sm:left-7 sm:top-3 sm:h-px sm:w-auto"
                />
              )}
              <span
                className={cn(
                  "relative flex h-6 w-6 shrink-0 items-center justify-center rounded-full border font-mono text-[11px]",
                  step.human
                    ? "border-tone bg-tone text-background"
                    : "border-tone/35 bg-tone-wash text-tone"
                )}
              >
                {i + 1}
              </span>
              <div className="min-w-0 pt-0.5 sm:pt-0">
                <p className={cn("text-sm font-medium leading-snug", step.human ? "text-tone" : "text-foreground")}>
                  {step.label}
                </p>
                {step.detail && (
                  <p className="mt-0.5 font-mono text-[11px] leading-snug text-muted-foreground">{step.detail}</p>
                )}
              </div>
            </li>
          )
        })}
      </ol>
    </div>
  )
}

function WriteupBlock({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <section>
      <SectionHeading label={label} plain />
      {children}
    </section>
  )
}
