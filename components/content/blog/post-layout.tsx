"use client"

import { ReactNode } from "react"
import Link from "next/link"
import { ArrowLeftIcon, ArrowRightIcon } from "lucide-react"

import { PostFrontMatter } from "@/types/PostFrontMatter"
import { Toc } from "@/types/Toc"
import { siteConfig } from "@/lib/config"
import { CTA } from "@/features/portfolio/components/cta"
import { PageActions } from "@/components/content/blog/page-actions"
import { PostShare } from "@/components/content/blog/post-share"
import { proseInlineCodeSelector } from "@/components/content/inline-code"
import TOCInline from "@/components/content/mdx/TOCInline"

interface Props {
  frontMatter: PostFrontMatter
  next?: { slug: string; title: string }
  prev?: { slug: string; title: string }
  toc?: Toc
  children: ReactNode
  views?: number
  /** The post as Markdown, for "Copy page"; omitted when unavailable */
  markdown?: string
}

export default function PostLayout({
  frontMatter,
  next,
  prev,
  toc,
  children,
  views,
  markdown,
}: Props) {
  const { title, summary, date, readingTime, slug, tldr } = frontMatter
  const postUrl = `${siteConfig.siteUrl}/blog/${slug}`
  const cta = frontMatter.cta

  function formatViews(n: number): string {
    if (n >= 1000) return `${(n / 1000).toFixed(1)}k`
    return String(n)
  }

  return (
    <>
      {/* Back link + nav */}
      <div className="flex items-center justify-between border-b border-line px-6 py-2.5">
        <Link
          href="/blog"
          className="group inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeftIcon className="h-4 w-4 transition-transform duration-200 ease-out-strong group-hover:-translate-x-0.5" />
          All posts
        </Link>

        <div className="flex items-center gap-2">
          {prev && (
            <Link
              href={`/blog/${prev.slug}`}
              className="inline-flex h-7 w-7 items-center justify-center rounded-md border border-line text-muted-foreground transition-colors hover:text-foreground"
              title={`Previous: ${prev.title}`}
            >
              <ArrowLeftIcon className="h-4 w-4" />
              <span className="sr-only">Previous</span>
            </Link>
          )}
          {next && (
            <Link
              href={`/blog/${next.slug}`}
              className="inline-flex h-7 w-7 items-center justify-center rounded-md border border-line text-muted-foreground transition-colors hover:text-foreground"
              title={`Next: ${next.title}`}
            >
              <ArrowRightIcon className="h-4 w-4" />
              <span className="sr-only">Next</span>
            </Link>
          )}
        </div>
      </div>

      {/* Prose content area */}
      <div
        className={[
          "prose prose-sm max-w-none px-6 font-sans dark:prose-invert",
          // Base text: sans, muted, 16px for long-form reading
          "text-base text-muted-foreground",
          // Headings: serif display (weight 400 is the only cut), foreground
          "prose-headings:font-sans prose-headings:font-semibold prose-headings:tracking-tight prose-headings:text-foreground",
          "prose-h1:text-3xl prose-h2:text-2xl prose-h3:text-xl",
          // Paragraphs: sans, muted, relaxed
          "prose-p:font-sans prose-p:text-base prose-p:leading-7 prose-p:text-muted-foreground prose-p:text-pretty",
          // Lists: sans, muted
          "prose-li:font-sans prose-li:text-base prose-li:text-muted-foreground prose-li:marker:text-muted-foreground/50",
          // Blockquote: serif italic, brand border
          "prose-blockquote:font-serif prose-blockquote:text-xl prose-blockquote:font-normal prose-blockquote:italic prose-blockquote:border-l-2 prose-blockquote:border-brand/50 prose-blockquote:pl-4 prose-blockquote:text-foreground/85",
          // Links: foreground text, brand underline
          "prose-a:text-foreground prose-a:underline prose-a:underline-offset-4 prose-a:decoration-brand/50 prose-a:transition-colors hover:prose-a:text-brand hover:prose-a:decoration-brand",
          // Strong — foreground weight
          "prose-strong:font-semibold prose-strong:text-foreground",
          proseInlineCodeSelector,
          // Pre block container — Pre.tsx owns its background and border.
          "prose-pre:!p-0 prose-pre:!border-0",
          // Images
          "prose-img:rounded-xl",
          // Table — reset prose defaults, our Table components handle styling
          "[&_table]:!my-0 [&_thead]:!border-none [&_tr]:!border-none [&_th]:!px-4 [&_th]:!py-3 [&_td]:!px-4 [&_td]:!py-3",
        ].join(" ")}
      >
        {/* Header sits outside prose so its rhythm is deliberate: room
            under the stripe, title and dek tight, then a ruled meta row. */}
        <header className="not-prose pb-2 pt-8">
          <h1 className="text-3xl font-semibold leading-tight tracking-tight text-foreground text-balance sm:text-4xl">
            {title}
          </h1>

          {summary && (
            <p className="mt-4 max-w-[60ch] text-base leading-relaxed text-muted-foreground text-pretty sm:text-[17px]">
              {summary}
            </p>
          )}

          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4">
            <p className="flex items-center gap-2 font-mono text-xs text-muted-foreground">
              {date && (
                <time dateTime={date}>
                  {new Date(date).toLocaleDateString("en-US", {
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  })}
                </time>
              )}
              {date && readingTime?.text && <span aria-hidden>·</span>}
              {readingTime?.text && <span>{readingTime.text}</span>}
              {(date || readingTime?.text) && views !== undefined && views > 0 && (
                <span aria-hidden>·</span>
              )}
              {views !== undefined && views > 0 && <span>{formatViews(views)} views</span>}
            </p>

            {markdown && (
              <PageActions slug={slug} markdown={markdown} markdownUrl={`${postUrl}.md`} />
            )}
          </div>
        </header>

        {/* Answer first: the one paragraph a skimmer (or an LLM) needs. */}
        {tldr && (
          <blockquote className="not-prose my-8 border-l-2 border-brand pl-5">
            <p className="text-lg font-medium leading-snug text-foreground text-pretty">{tldr}</p>
            <footer className="mt-3 text-xs font-medium text-muted-foreground">
              TL;DR
            </footer>
          </blockquote>
        )}

        {toc && toc.length > 0 && <TOCInline toc={toc} asDisclosure />}

        <div>{children}</div>
      </div>

      {/* Keep reading: the next step for someone who got to the end. */}
      {(prev || next) && (
        <nav aria-label="More posts" className="mt-10 grid border-t border-line sm:grid-cols-2">
          {[
            prev && { label: "Previous post", post: prev, align: "left" as const },
            next && { label: "Next post", post: next, align: "right" as const },
          ]
            .filter(Boolean)
            .map((item) => {
              const { label, post, align } = item as { label: string; post: { slug: string; title: string }; align: "left" | "right" }
              return (
                <Link
                  key={post.slug}
                  href={`/blog/${post.slug}`}
                  className={[
                    "hover-card group flex cursor-pointer flex-col gap-1 px-6 py-5",
                    align === "right" ? "sm:col-start-2 sm:items-end sm:text-right" : "",
                    "border-b border-line last:border-b-0 sm:border-b-0 sm:[&:not(:last-child)]:border-r",
                  ].join(" ")}
                >
                  <span className="inline-flex items-center gap-1.5 text-xs text-muted-foreground">
                    {align === "left" && <ArrowLeftIcon aria-hidden className="h-3.5 w-3.5 transition-transform duration-200 ease-out-strong group-hover:-translate-x-0.5" />}
                    {label}
                    {align === "right" && <ArrowRightIcon aria-hidden className="h-3.5 w-3.5 transition-transform duration-200 ease-out-strong group-hover:translate-x-0.5" />}
                  </span>
                  <span className="line-clamp-2 text-sm font-semibold tracking-tight transition-colors duration-200 group-hover:text-brand">
                    {post.title}
                  </span>
                </Link>
              )
            })}
        </nav>
      )}

      {/* Share: one quiet hairline row, mono label like the rest of the meta. */}
      <div className="screen-line-top">
        <div className="flex items-center justify-between gap-4 px-6 py-3">
          <p className="text-sm font-medium text-muted-foreground">
            Share this post
          </p>
          <PostShare url={postUrl} title={title} />
        </div>
      </div>

      {/* Same closing panel as the homepage; a post can swap the pitch via
          `cta` front matter. The blog layout already draws the side borders. */}
      <CTA
        className="border-x-0 border-t border-line"
        source="blog-post"
        {...(cta && { heading: cta.text, body: "", action: { label: cta.label, href: cta.href } })}
        showOffers
      />
    </>
  )
}

