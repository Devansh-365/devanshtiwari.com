import fs from "fs"
import path from "path"
import matter from "gray-matter"

import { siteConfig } from "@/lib/config"
import { parsePublishDate } from "@/lib/mdx"

const POSTS_DIR = path.join(process.cwd(), "features/blog/data/posts")

function formatDate(date: Date) {
  return date.toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })
}

/**
 * A post as clean Markdown for readers and LLMs that want the text without
 * the page. Served at `/blog/<slug>.md` and copied by the "Copy page" button.
 *
 * Returns null for unknown slugs, drafts, and (in production) posts whose
 * publish date hasn't arrived, matching the HTML page's gate.
 */
export function getPostMarkdown(slug: string): string | null {
  if (!/^[a-z0-9-]+$/i.test(slug)) return null

  const file = [".mdx", ".md"]
    .map((ext) => path.join(POSTS_DIR, `${slug}${ext}`))
    .find((p) => fs.existsSync(p))
  if (!file) return null

  const { data, content } = matter(fs.readFileSync(file, "utf8"))
  if (data.draft === true) return null

  const published = data.date ? parsePublishDate(String(data.date)) : null
  if (process.env.NODE_ENV === "production" && published && published.getTime() > Date.now()) {
    return null
  }

  const origin = siteConfig.siteUrl
  const url = `${origin}/blog/${slug}`

  // Root-relative links and images become absolute, so a copy pasted
  // anywhere still resolves. Code samples are left exactly as written.
  let inFence = false
  const body = content
    .trim()
    .split("\n")
    .map((line) => {
      if (/^\s*(```|~~~)/.test(line)) inFence = !inFence
      if (inFence) return line
      return line
        .replace(/\]\(\/(?!\/)/g, `](${origin}/`)
        .replace(/(src|href)="\/(?!\/)/g, `$1="${origin}/`)
    })
    .join("\n")

  const dates = [
    published ? `Published ${formatDate(published)}` : null,
    data.lastmod ? `updated ${formatDate(parsePublishDate(String(data.lastmod)))}` : null,
    url,
  ].filter(Boolean)

  // Byline, dates and source URL up top, so a copy taken out of context can
  // still be dated and cited.
  return [
    `# ${data.title}`,
    `By ${siteConfig.author} (${origin})`,
    dates.join(" · "),
    data.summary ? String(data.summary) : null,
    data.tldr ? `> **TL;DR:** ${String(data.tldr).trim()}` : null,
    body,
  ]
    .filter(Boolean)
    .join("\n\n")
    .concat("\n")
}
