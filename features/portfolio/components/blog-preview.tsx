import { ArrowRightIcon, ExternalLinkIcon } from "lucide-react"
import Link from "next/link"
import { getAllFilesFrontMatter } from "@/lib/mdx"
import { getMediumPosts } from "@/lib/medium"
import { Panel, PanelHeader, PanelTitle, PanelTitleSup } from "./panel"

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
        <PanelTitle>
          Blog
          <PanelTitleSup>({allPosts.length})</PanelTitleSup>
        </PanelTitle>
      </PanelHeader>
      <div className="relative py-4">
        {allPosts.length >= 2 && (
          <div className="pointer-events-none absolute inset-0 -z-[1] grid grid-cols-1 gap-4 max-sm:hidden sm:grid-cols-2">
            <div className="border-r border-line" />
            <div className="border-l border-line" />
          </div>
        )}
        <div className={`grid grid-cols-1 gap-4 ${allPosts.length >= 2 ? "sm:grid-cols-2" : ""}`}>
          {allPosts.slice(0, 4).map((post) => {
            const isMedium = post.source === "medium"
            const isScheduled =
              !isMedium && new Date(post.date).getTime() > Date.now()

            const content = (
              <>
                <div className="flex flex-wrap items-center gap-1.5">
                  {isScheduled && (
                    <span className="shrink-0 rounded-md border border-line bg-foreground/5 px-1.5 py-0.5 font-mono text-[10px] font-medium uppercase tracking-wider text-foreground">
                      Scheduled
                    </span>
                  )}
                  <h3 className="text-[15px] font-medium leading-snug transition-colors group-hover:text-brand sm:text-base">{post.title}</h3>
                  {isMedium && (
                    <ExternalLinkIcon className="h-3 w-3 shrink-0 text-muted-foreground" />
                  )}
                </div>
                <div className="mt-1.5 flex items-center gap-2 font-mono text-xs text-muted-foreground">
                  <time>
                    {new Date(post.date).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
                  </time>
                  {post.readingTime?.text && (
                    <>
                      <span>·</span>
                      <span>{post.readingTime.text}</span>
                    </>
                  )}
                  {isMedium && (
                    <>
                      <span>·</span>
                      <span>Medium</span>
                    </>
                  )}
                </div>
              </>
            )

            if (isMedium) {
              return (
                <a
                  key={post.href}
                  href={post.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group block cursor-pointer p-4 transition-colors hover:bg-accent/50 screen-line-top screen-line-bottom"
                >
                  {content}
                </a>
              )
            }

            return (
              <Link
                key={post.href}
                href={post.href}
                className="group block cursor-pointer p-4 transition-colors hover:bg-accent/50 screen-line-top screen-line-bottom"
              >
                {content}
              </Link>
            )
          })}
        </div>
      </div>
      <div className="screen-line-top flex justify-center py-2">
        <Link href="/blog" className="inline-flex cursor-pointer items-center gap-2 rounded-md border border-line bg-background px-3 py-1.5 text-sm font-medium text-muted-foreground transition-colors hover:border-brand/40 hover:bg-brand/5 hover:text-brand">
          All Posts <ArrowRightIcon className="h-4 w-4" />
        </Link>
      </div>
    </Panel>
  )
}
