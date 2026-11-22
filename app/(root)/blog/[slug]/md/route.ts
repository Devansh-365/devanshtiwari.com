import { siteConfig } from "@/lib/config"
import { getPostMarkdown } from "@/lib/blog-markdown"

// Same freshness window as the HTML post, so scheduled posts appear in both
// at once.
export const revalidate = 60

/**
 * The post as plain Markdown. Public address is `/blog/<slug>.md` (rewritten
 * here in next.config.mjs). Assistants opened from the post's AI menu are
 * pointed at this URL, so they read clean text instead of scraping the layout.
 */
export async function GET(
  _request: Request,
  { params }: { params: Promise<{ slug: string }> }
) {
  const { slug } = await params
  const markdown = getPostMarkdown(slug)
  if (!markdown) return new Response("Not found", { status: 404 })

  return new Response(markdown, {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      // Indexable so it can be quoted, but credited to the HTML page.
      Link: `<${siteConfig.siteUrl}/blog/${slug}>; rel="canonical"`,
      "X-Content-Type-Options": "nosniff",
    },
  })
}
