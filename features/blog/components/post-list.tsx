"use client"

import Link from "next/link"
import { ArrowUpRightIcon, SearchIcon, XIcon } from "lucide-react"
import { useState } from "react"
import { PageIntro } from "@/components/layout/page-intro"
import { Panel, PanelHeader, PanelTitle } from "@/features/portfolio/components/panel"
import { cn } from "@/lib/utils"
import type { Post } from "../types"

// Same row language as the homepage: one line per post, grouped by year.
export function PostList({ posts }: { posts: Post[] }) {
  const [query, setQuery] = useState("")
  const [activeTag, setActiveTag] = useState<string | null>(null)
  const [showAllTags, setShowAllTags] = useState(false)

  // Most-used tags first; the long tail waits behind "More" so posts stay above the fold.
  const tagCounts = new Map<string, number>()
  for (const t of posts.flatMap((p) => p.tags || [])) tagCounts.set(t, (tagCounts.get(t) ?? 0) + 1)
  const allTags = [...tagCounts.keys()].sort(
    (a, b) => tagCounts.get(b)! - tagCounts.get(a)! || a.localeCompare(b)
  )
  const TAG_LIMIT = 8
  const visibleTags =
    showAllTags || allTags.length <= TAG_LIMIT
      ? allTags
      : [...allTags.slice(0, TAG_LIMIT), ...(activeTag && !allTags.slice(0, TAG_LIMIT).includes(activeTag) ? [activeTag] : [])]
  const hiddenCount = allTags.length - TAG_LIMIT

  const filtered = posts.filter((p) => {
    const q = query.toLowerCase()
    const matchesQuery =
      !q || p.title.toLowerCase().includes(q) || p.summary.toLowerCase().includes(q)
    const matchesTag = !activeTag || (p.tags || []).includes(activeTag)
    return matchesQuery && matchesTag
  })

  // With no search or tag, the newest post leads; the list below holds the rest.
  const idle = !query && !activeTag
  const latest = idle ? filtered[0] : undefined
  const listed = latest ? filtered.slice(1) : filtered

  const byYear = new Map<string, Post[]>()
  for (const p of listed) {
    const y = String(new Date(p.date).getFullYear())
    byYear.set(y, [...(byYear.get(y) ?? []), p])
  }
  const years = [...byYear.keys()].sort((a, b) => b.localeCompare(a))

  return (
    <div className="min-h-svh pb-8">
      <PageIntro
        icon="pencil"
        title="Blog"
        description="Notes on LLM infrastructure, cost optimization, and shipping AI products end to end."
      >
        <div className="relative mt-5">
          <SearchIcon className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search posts"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Escape") setQuery("")
            }}
            aria-label="Search blog posts"
            className="h-10 w-full rounded-md border border-line bg-background pl-9 pr-9 text-sm transition-colors placeholder:text-muted-foreground hover:border-foreground/20 focus-visible:border-brand/50 focus-visible:outline-none"
          />
          {query && (
            <button
              onClick={() => setQuery("")}
              className="absolute inset-y-0 right-0 flex cursor-pointer items-center pr-3 text-muted-foreground hover:text-foreground"
              aria-label="Clear search"
            >
              <XIcon className="h-4 w-4" />
            </button>
          )}
        </div>

        {/* Announces the result count to screen readers as you type or filter. */}
        <p aria-live="polite" className="sr-only">
          {query || activeTag ? `${filtered.length} ${filtered.length === 1 ? "post" : "posts"} found` : ""}
        </p>

        {allTags.length > 0 && (
          <div className="mt-3 flex flex-wrap gap-1.5">
            {[null, ...visibleTags].map((tag) => {
              const active = activeTag === tag
              return (
                <button
                  key={tag ?? "all"}
                  onClick={() => setActiveTag(tag === null || active ? null : tag)}
                  aria-pressed={active}
                  className={cn(
                    "h-7 cursor-pointer rounded-full border px-3 text-xs font-medium transition-[color,background-color,border-color,transform] duration-150 active:scale-[0.97]",
                    active
                      ? "border-brand/40 bg-brand/15 text-brand"
                      : "border-line text-muted-foreground hover:border-foreground/20 hover:text-foreground"
                  )}
                >
                  {tag ?? "All"}
                  {tag && <span className="ml-1.5 font-mono text-[10px] text-muted-foreground/70">{tagCounts.get(tag)}</span>}
                </button>
              )
            })}
            {hiddenCount > 0 && (
              <button
                onClick={() => setShowAllTags((v) => !v)}
                aria-expanded={showAllTags}
                className="h-7 cursor-pointer rounded-full px-3 text-xs font-medium text-muted-foreground underline decoration-line underline-offset-4 transition-colors hover:text-foreground hover:decoration-foreground/40"
              >
                {showAllTags ? "Fewer tags" : `${hiddenCount} more`}
              </button>
            )}
          </div>
        )}
      </PageIntro>

      {latest && (
        <Panel>
          <PanelHeader>
            <PanelTitle>Latest</PanelTitle>
          </PanelHeader>
          <LatestPost post={latest} />
        </Panel>
      )}

      <Panel>
        <PanelHeader>
          <PanelTitle>
            {activeTag ?? (latest ? "Earlier posts" : "All posts")}
            <span className="ml-2 font-mono text-xs font-normal text-muted-foreground">{listed.length}</span>
          </PanelTitle>
        </PanelHeader>

        <div className="px-6 py-4">
          {years.map((year) => (
            <section key={year} className="mb-3 last:mb-0">
              <h3 className="mb-1 inline-flex rounded-md bg-foreground/[0.05] px-2 py-0.5 font-serif text-xl italic leading-7">
                {year}
              </h3>
              <ul>
                {byYear.get(year)!.map((post) => (
                  <li key={post.href}>
                    <PostRow post={post} />
                  </li>
                ))}
              </ul>
            </section>
          ))}

          {filtered.length === 0 && (
            <div className="flex flex-col items-center gap-3 py-10 text-center">
              <p className="text-sm font-medium">No posts match {query ? `“${query}”` : "that tag"}</p>
              <p className="text-sm text-muted-foreground">Try another word, or see every post.</p>
              <button
                onClick={() => {
                  setQuery("")
                  setActiveTag(null)
                }}
                className="mt-1 inline-flex h-8 cursor-pointer items-center rounded-md border border-line px-3 text-xs font-medium transition-[color,border-color,transform] duration-150 hover:border-foreground/20 active:scale-[0.97]"
              >
                Clear filters
              </button>
            </div>
          )}
        </div>
      </Panel>
    </div>
  )
}

function PostRow({ post }: { post: Post }) {
  const isMedium = post.source === "medium"
  const scheduled = !isMedium && new Date(post.date).getTime() > Date.now()
  const date = new Date(post.date).toLocaleDateString("en-US", { month: "short", day: "numeric" })
  const className =
    "hover-card group -mx-3 grid cursor-pointer grid-cols-[1fr_auto] items-baseline gap-x-4 rounded-md px-3 py-3"

  const body = (
    <>
      <span className="min-w-0">
        <span className="block text-sm font-medium transition-colors duration-200 group-hover:text-brand">
          {post.title}
        </span>
        {post.summary && (
          <span className="mt-0.5 block truncate text-sm text-muted-foreground">{post.summary}</span>
        )}
      </span>
      <span className="flex items-center gap-2 font-mono text-xs tabular-nums text-muted-foreground">
        {scheduled ? "Soon" : isMedium ? `Medium · ${date}` : date}
        <ArrowUpRightIcon
          aria-hidden
          className="h-3.5 w-3.5 text-muted-foreground/50 transition-[transform,color] duration-200 ease-out-strong group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand"
        />
      </span>
    </>
  )

  return isMedium ? (
    <a href={post.href} target="_blank" rel="noopener noreferrer" className={className}>
      {body}
    </a>
  ) : (
    <Link href={post.href} className={className}>
      {body}
    </Link>
  )
}

function LatestPost({ post }: { post: Post }) {
  const isMedium = post.source === "medium"
  const date = new Date(post.date).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })
  const body = (
    <>
      <p className="flex flex-wrap items-center gap-x-2 font-mono text-xs text-muted-foreground">
        <time dateTime={post.date}>{date}</time>
        {post.readingTime?.text && (
          <>
            <span aria-hidden>·</span>
            <span>{post.readingTime.text}</span>
          </>
        )}
      </p>
      <h2 className="mt-2 text-xl font-semibold leading-snug tracking-tight text-balance transition-colors duration-200 group-hover:text-brand">
        {post.title}
      </h2>
      {post.summary && (
        <p className="mt-2 line-clamp-3 max-w-[62ch] text-sm leading-6 text-muted-foreground text-pretty">{post.summary}</p>
      )}
      <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-foreground">
        Read the post
        <ArrowUpRightIcon aria-hidden className="h-3.5 w-3.5 transition-transform duration-200 ease-out-strong group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
      </span>
    </>
  )
  const className = "hover-card group block cursor-pointer px-6 py-6"
  return isMedium ? (
    <a href={post.href} target="_blank" rel="noopener noreferrer" className={className}>{body}</a>
  ) : (
    <Link href={post.href} className={className}>{body}</Link>
  )
}
