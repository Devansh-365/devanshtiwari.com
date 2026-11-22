import { siteConfig } from "@/lib/config"
import { WORK_PROJECTS } from "@/features/work/data/projects"
import { getProjectMarkdown, getWorkProject } from "@/lib/work-markdown"

// Case studies are plain data, so every Markdown copy is built at deploy time.
export const dynamic = "force-static"
export const dynamicParams = false

export function generateStaticParams() {
  return WORK_PROJECTS.map((p) => ({ slug: p.slug }))
}

/**
 * The case study as plain Markdown. Public address is `/work/<slug>.md`
 * (rewritten here in next.config.mjs). Assistants opened from the page's AI
 * menu are pointed at this URL, so they read clean text instead of the layout.
 */
export async function GET(
  _request: Request,
  { params }: { params: Promise<{ slug: string }> }
) {
  const { slug } = await params
  const project = getWorkProject(slug)
  if (!project) return new Response("Not found", { status: 404 })

  return new Response(getProjectMarkdown(project), {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      // Indexable so it can be quoted, but credited to the HTML page.
      Link: `<${siteConfig.siteUrl}/work/${slug}>; rel="canonical"`,
      "X-Content-Type-Options": "nosniff",
    },
  })
}
