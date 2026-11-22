import { siteConfig } from "@/lib/config"
import { WORK_PROJECTS } from "@/features/work/data/projects"
import { PROJECT_BLOG_LINKS } from "@/features/work/data/project-blog-links"
import type { ProjectStatus, WorkProject } from "@/features/work/types/project"

const STATUS_LABEL: Record<ProjectStatus, string> = {
  shipped: "Shipped",
  beta: "Beta",
  "in-progress": "In progress",
  archived: "Archived",
  ended: "Ended",
}

export function getWorkProject(slug: string): WorkProject | undefined {
  return WORK_PROJECTS.find((p) => p.slug === slug)
}

export function workUrl(slug: string) {
  return `${siteConfig.siteUrl}/work/${slug}`
}

// Table cells can't hold a raw pipe.
const cell = (text: string) => text.replace(/\|/g, "\\|")

/**
 * A case study as clean Markdown, for AI assistants and agents that want the
 * facts without the layout. Served at `/work/<slug>.md`, returned for
 * `Accept: text/markdown` requests, and copied by the "Copy page" button.
 *
 * It holds everything the HTML page does, including the folded write-up, in
 * reading order: what it is, the key facts, the story, the numbers, then the
 * detail. It ends with how to hire for similar work, since the usual question
 * behind reading a case study is "could he build this for me?".
 */
export function getProjectMarkdown(project: WorkProject): string {
  const origin = siteConfig.siteUrl
  const url = workUrl(project.slug)
  const out: string[] = []
  const add = (...blocks: Array<string | false | null | undefined>) => {
    for (const b of blocks) if (b) out.push(b)
  }

  add(
    `# ${project.title}`,
    `Case study by ${siteConfig.author} (${origin}) · ${url}`,
    project.oneLiner
  )

  const facts = [
    `- Role: ${project.role}`,
    `- Client: ${project.company}`,
    `- Year: ${project.period}`,
    project.status && `- Status: ${STATUS_LABEL[project.status]}`,
    project.liveUrl && `- Live: ${project.liveUrl}`,
    project.githubUrl && `- Source code: ${project.githubUrl}`,
    project.demoUrl && `- Demo: ${project.demoUrl}`,
    project.tech.length > 0 && `- Tech: ${project.tech.join(", ")}`,
  ].filter(Boolean)
  add("## Key facts", facts.join("\n"))

  if (project.glance) {
    add(
      "## At a glance",
      [
        `- Problem: ${project.glance.problem}`,
        `- What I built: ${project.glance.built}`,
        `- Result: ${project.glance.result}`,
      ].join("\n")
    )
  }

  if (project.stats?.length) {
    const rows = project.stats.map(
      (s) => `| ${cell(s.label)} | ${cell(s.value)}${s.url ? ` ([source](${s.url}))` : ""} |`
    )
    const rounded = project.stats.some((s) => s.value.includes("+"))
    add(
      "## Numbers",
      ["| Metric | Value |", "| --- | --- |", ...rows].join("\n"),
      rounded && "Values with a + are public figures rounded down."
    )
  }

  add("## The problem", project.problem)
  add("## What I built", project.whatIBuilt)
  for (const f of project.features ?? []) add(`### ${f.title}`, f.description)

  const ops = project.operations
  if (ops) {
    add(`## ${ops.heading}`, ops.intro)
    for (const flow of ops.flows ?? []) {
      const steps = flow.steps.map(
        (s, i) =>
          `${i + 1}. ${s.label}${s.detail ? `: ${s.detail}` : ""}${s.human ? " (my decision)" : ""}`
      )
      add(`### ${flow.title}${flow.status ? ` (${flow.status})` : ""}`, steps.join("\n"))
    }
    if (ops.limits?.length) add("### Guardrails", ops.limits.map((l) => `- ${l}`).join("\n"))
    for (const item of ops.items) add(`### ${item.title} (${item.status})`, item.description)
  }

  if (project.highlights?.length) {
    add("## Highlights", project.highlights.map((h) => `- ${h}`).join("\n"))
  }

  const blog = PROJECT_BLOG_LINKS[project.slug]
  if (blog) add("## Further reading", `- [${project.title} on the blog](${origin}${blog}) (Markdown: ${origin}${blog}.md)`)

  add(
    "## Work with Devansh",
    `${siteConfig.author} is an AI product engineer based in India, available for freelance and consulting work: custom data feeds from sites without APIs, AI features (agents, chat, RAG, MCP servers) built on that data, and running them after launch.`,
    [
      `- Book a 15 minute call: ${siteConfig.calUrl}`,
      `- Email: ${siteConfig.email}`,
      `- All case studies: ${origin}/work`,
      `- Site summary for AI tools: ${origin}/llms.txt`,
    ].join("\n")
  )

  return out.join("\n\n") + "\n"
}
