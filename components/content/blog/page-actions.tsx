"use client"

import { useEffect, useRef, useState, type KeyboardEvent } from "react"
import { ArrowUpRightIcon, CheckIcon, ChevronDownIcon, CopyIcon } from "lucide-react"

import { trackEvent } from "@/lib/analytics"
import { cn } from "@/lib/utils"
import { ClaudeIcon, MarkdownIcon, OpenAIIcon, PerplexityIcon } from "./brand-icons"

type Icon = (props: React.SVGProps<SVGSVGElement>) => React.ReactNode

type Item =
  | { kind: "copy"; label: string; hint: string; Icon: Icon; tile: string }
  | { kind: "link"; label: string; hint: string; Icon: Icon; tile: string; href: string }

// Generic actions sit in the site's neutral outline; the assistants keep their
// own app-icon colors, which is how people recognise them at a glance.
const NEUTRAL_TILE = "border border-line bg-background text-foreground"

const ASSISTANTS: { label: string; Icon: Icon; tile: string; url: (q: string) => string }[] = [
  {
    label: "Open in ChatGPT",
    Icon: OpenAIIcon,
    tile: "bg-white text-black ring-1 ring-inset ring-line",
    url: (q) => `https://chatgpt.com/?hints=search&q=${q}`,
  },
  {
    label: "Open in Claude",
    Icon: ClaudeIcon,
    tile: "bg-[#D97757] text-white",
    url: (q) => `https://claude.ai/new?q=${q}`,
  },
  {
    label: "Open in Perplexity",
    Icon: PerplexityIcon,
    tile: "bg-[#091717] text-[#1FB8CD]",
    url: (q) => `https://www.perplexity.ai/search/new?q=${q}`,
  },
]

// Wording per page type. A blog reader wants the gist; someone reading a case
// study is usually deciding whether to hire, so their assistant is asked that.
const COPY = {
  post: {
    noun: "post",
    event: "blog_ai_action",
    hint: "Summarize and highlight the key parts",
    prompt: (url: string) =>
      `Read ${url} and summarize it. Highlight the key parts and any steps I should follow.`,
  },
  project: {
    noun: "case study",
    event: "work_ai_action",
    hint: "Summarize it and ask how he could help you",
    prompt: (url: string) =>
      `Read ${url}. Summarize the problem, what Devansh Tiwari built and the results. Then tell me how he could help with a project like mine, and ask me about it.`,
  },
} as const

/**
 * "Copy page" plus a menu of AI-native ways to take the page elsewhere: its
 * raw Markdown, or a chat in ChatGPT, Claude or Perplexity already pointed at
 * it. Assistants get the `.md` address rather than the page, so they read
 * clean text instead of scraping the layout.
 */
export function PageActions({
  slug,
  markdown,
  markdownUrl,
  kind = "post",
}: {
  slug: string
  markdown: string
  /** Absolute URL of the page's Markdown, e.g. https://…/blog/slug.md */
  markdownUrl: string
  kind?: keyof typeof COPY
}) {
  const copyText = COPY[kind]
  const [open, setOpen] = useState(false)
  const [copied, setCopied] = useState(false)
  const rootRef = useRef<HTMLDivElement>(null)
  const triggerRef = useRef<HTMLButtonElement>(null)
  const itemRefs = useRef<(HTMLElement | null)[]>([])

  useEffect(() => {
    if (!copied) return
    const timer = setTimeout(() => setCopied(false), 2000)
    return () => clearTimeout(timer)
  }, [copied])

  useEffect(() => {
    if (!open) return
    itemRefs.current[0]?.focus()
    const onPointerDown = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener("pointerdown", onPointerDown)
    return () => document.removeEventListener("pointerdown", onPointerDown)
  }, [open])

  const copy = () => {
    void navigator.clipboard.writeText(markdown).then(() => setCopied(true))
    trackEvent(copyText.event, { action: "copy", slug })
  }

  const prompt = encodeURIComponent(copyText.prompt(markdownUrl))

  const items: Item[] = [
    { kind: "copy", label: "Copy page", hint: `Copy this ${copyText.noun} as Markdown for LLMs`, Icon: CopyIcon, tile: NEUTRAL_TILE },
    { kind: "link", label: "View as Markdown", hint: `View this ${copyText.noun} as plain text`, Icon: MarkdownIcon, tile: NEUTRAL_TILE, href: markdownUrl },
    ...ASSISTANTS.map(({ label, Icon, tile, url }): Item => ({
      kind: "link",
      label,
      hint: copyText.hint,
      Icon,
      tile,
      href: url(prompt),
    })),
  ]

  const close = () => {
    setOpen(false)
    triggerRef.current?.focus()
  }

  const onMenuKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const els = itemRefs.current.filter(Boolean) as HTMLElement[]
    const index = els.indexOf(document.activeElement as HTMLElement)
    const move = (to: number) => els[(to + els.length) % els.length]?.focus()

    if (e.key === "Escape") {
      e.preventDefault()
      close()
    } else if (e.key === "ArrowDown") {
      e.preventDefault()
      move(index + 1)
    } else if (e.key === "ArrowUp") {
      e.preventDefault()
      move(index - 1)
    } else if (e.key === "Home") {
      e.preventDefault()
      move(0)
    } else if (e.key === "End") {
      e.preventDefault()
      move(els.length - 1)
    } else if (e.key === "Tab") {
      setOpen(false)
    }
  }

  const button =
    "inline-flex h-8 cursor-pointer items-center rounded-md border border-line bg-background font-mono text-xs font-medium text-foreground transition-colors duration-200 ease-out hover:border-brand/40 hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50"

  return (
    <div ref={rootRef} className="relative flex items-center gap-1.5">
      <button type="button" onClick={copy} className={cn(button, "gap-1.5 px-3")}>
        {copied ? <CheckIcon className="h-3.5 w-3.5 text-success" /> : <CopyIcon className="h-3.5 w-3.5" />}
        <span aria-live="polite">{copied ? "Copied" : "Copy page"}</span>
      </button>

      <button
        ref={triggerRef}
        type="button"
        aria-label={`More ways to use this ${copyText.noun}`}
        aria-haspopup="menu"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        onKeyDown={(e) => {
          if (e.key === "ArrowDown" && !open) {
            e.preventDefault()
            setOpen(true)
          }
        }}
        className={cn(button, "w-8 justify-center", open && "border-brand/40 text-brand")}
      >
        <ChevronDownIcon className={cn("h-3.5 w-3.5 transition-transform duration-200 ease-out", open && "rotate-180")} />
      </button>

      {open && (
        <div
          role="menu"
          aria-label={`Use this ${copyText.noun}`}
          onKeyDown={onMenuKeyDown}
          className="menu-in absolute right-0 top-[calc(100%+0.5rem)] z-30 w-[min(21rem,calc(100vw-2rem))] origin-top-right rounded-xl border border-line bg-card p-1.5 shadow-[0_12px_40px_-12px_hsl(var(--foreground)/0.25)]"
        >
          {items.map((item, i) => {
            const content = (
              <>
                <span className={cn("mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg", item.tile)}>
                  <item.Icon className="h-4 w-4" />
                </span>
                <span className="min-w-0">
                  <span className="flex items-center gap-1 text-sm font-medium text-foreground">
                    {item.kind === "copy" && copied ? "Copied" : item.label}
                    {item.kind === "link" && <ArrowUpRightIcon className="h-3 w-3 text-muted-foreground" />}
                  </span>
                  <span className="mt-0.5 block text-xs leading-snug text-muted-foreground">{item.hint}</span>
                </span>
              </>
            )
            const itemClass =
              "flex w-full cursor-pointer items-start gap-3 rounded-lg px-2.5 py-2 text-left outline-none transition-colors duration-150 hover:bg-accent focus-visible:bg-accent"

            return item.kind === "copy" ? (
              <button
                key={item.label}
                ref={(el) => {
                  itemRefs.current[i] = el
                }}
                type="button"
                role="menuitem"
                onClick={copy}
                className={itemClass}
              >
                {content}
              </button>
            ) : (
              <a
                key={item.label}
                ref={(el) => {
                  itemRefs.current[i] = el
                }}
                role="menuitem"
                href={item.href}
                target="_blank"
                rel="noreferrer"
                onClick={() => {
                  setOpen(false)
                  trackEvent(copyText.event, { action: item.label, slug })
                }}
                className={itemClass}
              >
                {content}
              </a>
            )
          })}
        </div>
      )}
    </div>
  )
}
