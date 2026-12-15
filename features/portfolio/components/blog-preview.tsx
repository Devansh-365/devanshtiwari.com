import { ArrowUpRightIcon } from "lucide-react"
import Link from "next/link"
import { getAllFilesFrontMatter } from "@/lib/mdx"
import { getMediumPosts } from "@/lib/medium"
import { Panel, PanelFooterLink, PanelHeader, PanelTitle } from "./panel"

type BlogPost = {
  title: string
  date: string
  href: string
  source: "local" | "medium"
  readingTime?: { text: string }
}

export async function BlogPreview() {
  let localPosts: BlogPost[] = []
  try {
    const allPosts = await getAllFilesFrontMatter("blog", {
      includeScheduled: process.env.NODE_ENV !== "production",
    })
    localPosts = allPosts.map((p) => ({
      title: p.title,
      date: p.date,
      href: `/blog/${p.slug}`,
      source: "local" as const,
      readingTime: p.readingTime,
    }))
  } catch {
    localPosts = []
  }

  let mediumPosts: BlogPost[] = []
  try {
    const posts = await getMediumPosts()
    mediumPosts = posts.map((p) => ({
      title: p.title,
      date: p.date,
      href: p.link,
      source: "medium" as const,
    }))
  } catch {
    mediumPosts = []
  }

  // Deduplicate: if a Medium post title matches a local post, keep only the local one
  const localTitles = new Set(localPosts.map((p) => p.title.toLowerCase().trim()))
  const dedupedMedium = mediumPosts.filter(
    (p) => !localTitles.has(p.title.toLowerCase().trim())
  )

  const allPosts = [...localPosts, ...dedupedMedium]
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())

  return (
    <Panel id="blog">
      <PanelHeader>
        <PanelTitle icon="pencil">Writing</PanelTitle>
      </PanelHeader>

      {/* One line per post, like the work list: title, then the date. */}
      <ul className="px-6 py-3">
        {allPosts.slice(0, 5).map((post) => {
          const isMedium = post.source === "medium"
          const row =
            "hover-card group -mx-3 flex cursor-pointer items-center gap-4 rounded-md px-3 py-3"
          const content = (
            <>
              <span className="min-w-0 flex-1 truncate text-sm font-medium transition-colors duration-200 group-hover:text-brand">
                {post.title}
              </span>
              <span className="shrink-0 font-mono text-xs tabular-nums text-muted-foreground">
                {isMedium && "Medium · "}
                {new Date(post.date).toLocaleDateString("en-US", { month: "short", year: "numeric" })}
              </span>
              <ArrowUpRightIcon
                aria-hidden
                className="h-3.5 w-3.5 shrink-0 text-muted-foreground/50 transition-[transform,color] duration-200 ease-out-strong group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand"
              />
            </>
          )
          return (
            <li key={post.href}>
              {isMedium ? (
                <a href={post.href} target="_blank" rel="noopener noreferrer" className={row}>
                  {content}
                </a>
              ) : (
                <Link href={post.href} className={row}>
                  {content}
                </Link>
              )}
            </li>
          )
        })}
      </ul>

      <PanelFooterLink href="/blog">
        Read all {allPosts.length} posts
        <ArrowUpRightIcon className="h-3.5 w-3.5 transition-transform duration-200 ease-out-strong group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
      </PanelFooterLink>
    </Panel>
  )
}
