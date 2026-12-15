"use client"

import { useCallback, useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import * as DialogPrimitive from "@radix-ui/react-dialog"
import { Command } from "cmdk"
import {
  ArrowUpRightIcon,
  BriefcaseBusinessIcon,
  CornerDownLeftIcon,
  FileTextIcon,
  FolderOpenIcon,
  GithubIcon,
  HomeIcon,
  LaptopIcon,
  LinkedinIcon,
  MailIcon,
  MessageSquareQuoteIcon,
  MoonStarIcon,
  PackageIcon,
  RssIcon,
  SearchIcon,
  SendIcon,
  SunMediumIcon,
  TwitterIcon,
  UserIcon,
} from "lucide-react"
import { useTheme } from "next-themes"

import { trackCommandMenuOpen } from "@/lib/analytics"
import { cn } from "@/lib/utils"
import { Kbd } from "@/components/ui/kbd"
import { DTMark } from "@/components/branding/dt-mark"

export type CommandMenuProject = { slug: string; title: string; tagline: string; year: string; featured?: boolean }
export type CommandMenuPost = { slug: string; title: string; date: string | null }

type Icon = React.ComponentType<{ className?: string }>
type LinkItem = { title: string; hint?: string; href: string; icon: Icon; external?: boolean; keywords?: string[] }

const PAGES: LinkItem[] = [
  { title: "Home", hint: "Start here", href: "/", icon: HomeIcon },
  { title: "Work", hint: "Every case study", href: "/work", icon: FolderOpenIcon },
  { title: "Blog", hint: "Notes and write-ups", href: "/blog", icon: FileTextIcon },
  { title: "About", hint: "Who I am", href: "/about", icon: UserIcon },
  { title: "Experience", hint: "Section on the homepage", href: "/#experience", icon: BriefcaseBusinessIcon, keywords: ["career", "jobs"] },
  { title: "Kind words", hint: "Section on the homepage", href: "/#testimonials", icon: MessageSquareQuoteIcon, keywords: ["testimonials", "reviews"] },
  { title: "Work with me", hint: "Book a call or send an email", href: "/#contact", icon: SendIcon, keywords: ["contact", "hire", "call"] },
]

const CONNECT: LinkItem[] = [
  { title: "Email", hint: "devanshtiwari365@gmail.com", href: "mailto:devanshtiwari365@gmail.com", icon: MailIcon, external: true },
  { title: "GitHub", hint: "Devansh-365", href: "https://github.com/Devansh-365", icon: GithubIcon, external: true },
  { title: "LinkedIn", hint: "Devansh Tiwari", href: "https://www.linkedin.com/in/devansh-tiwari-3342611a6/", icon: LinkedinIcon, external: true },
  { title: "X", hint: "@devansh_0718", href: "https://twitter.com/devansh_0718", icon: TwitterIcon, external: true, keywords: ["twitter"] },
  { title: "RSS feed", href: "/rss", icon: RssIcon, external: true },
  { title: "llms.txt", hint: "This site, for AI agents", href: "/llms.txt", icon: FileTextIcon, external: true },
]

// With an empty query the menu shows a short, useful starting set; typing searches everything.
const IDLE_PROJECTS = 4
const IDLE_POSTS = 3

export function CommandMenu({
  projects = [],
  posts = [],
  shortcut = true,
}: {
  projects?: CommandMenuProject[]
  posts?: CommandMenuPost[]
  /** The header mounts two triggers (desktop and phone bar); only one owns ⌘K. */
  shortcut?: boolean
}) {
  const router = useRouter()
  const { setTheme } = useTheme()
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState("")

  useEffect(() => {
    if (!shortcut) return
    const down = (e: KeyboardEvent) => {
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault()
        setOpen((prev) => !prev)
        return
      }
      const typing =
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement ||
        (e.target instanceof HTMLElement && e.target.isContentEditable)
      if (e.key === "/" && !typing) {
        e.preventDefault()
        setOpen((prev) => !prev)
      }
    }
    document.addEventListener("keydown", down)
    return () => document.removeEventListener("keydown", down)
  }, [shortcut])

  useEffect(() => {
    if (!open) setQuery("")
  }, [open])

  const go = useCallback(
    (href: string, external = false) => {
      setOpen(false)
      if (external) {
        window.open(href, "_blank", "noopener")
        return
      }
      const [path, hash] = href.split("#")
      if (hash && window.location.pathname === (path || "/")) {
        const el = document.getElementById(hash)
        if (el) {
          const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
          window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 72, behavior: reduce ? "auto" : "smooth" })
          window.history.pushState(null, "", href)
          return
        }
      }
      router.push(href)
    },
    [router]
  )

  const searching = query.trim().length > 0
  const shownProjects = searching
    ? projects
    : [...projects.filter((p) => p.featured), ...projects.filter((p) => !p.featured)].slice(0, IDLE_PROJECTS)
  const shownPosts = searching ? posts : posts.slice(0, IDLE_POSTS)

  return (
    <>
      <button
        type="button"
        data-slot="command-menu-trigger"
        onClick={() => {
          setOpen(true)
          trackCommandMenuOpen()
        }}
        className="inline-flex h-8 cursor-pointer select-none items-center gap-1.5 rounded-full px-3 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
      >
        <SearchIcon className="h-4 w-4" />
        Search…
        <Kbd className="ml-1 hidden sm:inline-flex">⌘K</Kbd>
      </button>

      <DialogPrimitive.Root open={open} onOpenChange={setOpen}>
        <DialogPrimitive.Portal>
          <DialogPrimitive.Overlay className="fixed inset-0 z-[90] bg-black/40 backdrop-blur-[2px] data-[state=closed]:animate-out data-[state=open]:animate-in data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0" />
          <DialogPrimitive.Content
            aria-describedby={undefined}
            className={cn(
              "fixed z-[91] flex flex-col overflow-hidden border border-line bg-background text-foreground shadow-[0_24px_64px_-24px_rgba(0,0,0,0.55)] outline-none",
              // Desktop: a centered panel high on the screen, same width family as the column.
              "sm:left-1/2 sm:top-[12vh] sm:w-[calc(100%-2rem)] sm:max-w-xl sm:-translate-x-1/2 sm:rounded-xl",
              // Phones: a bottom sheet the thumb can reach.
              "max-sm:inset-x-0 max-sm:bottom-0 max-sm:max-h-[85dvh] max-sm:rounded-t-xl max-sm:border-b-0",
              "duration-200 data-[state=closed]:animate-out data-[state=open]:animate-in data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 sm:data-[state=open]:zoom-in-[0.98] sm:data-[state=closed]:zoom-out-[0.98] max-sm:data-[state=open]:slide-in-from-bottom-8 max-sm:data-[state=closed]:slide-out-to-bottom-8"
            )}
          >
            <DialogPrimitive.Title className="sr-only">Search the site</DialogPrimitive.Title>

            <Command
              loop
              className={cn(
                "flex min-h-0 flex-1 flex-col",
                // Group headings: the same tinted title strip as the page sections, in miniature.
                "[&_[cmdk-group-heading]]:sticky [&_[cmdk-group-heading]]:top-0 [&_[cmdk-group-heading]]:z-10 [&_[cmdk-group-heading]]:border-y [&_[cmdk-group-heading]]:border-line [&_[cmdk-group-heading]]:bg-[hsl(var(--background))] [&_[cmdk-group-heading]]:px-4 [&_[cmdk-group-heading]]:py-1.5 [&_[cmdk-group-heading]]:text-xs [&_[cmdk-group-heading]]:font-semibold [&_[cmdk-group-heading]]:text-foreground/80",
                "[&_[cmdk-group-heading]]:[background-image:linear-gradient(hsl(var(--foreground)/0.03),hsl(var(--foreground)/0.03))]",
                "[&_[cmdk-group]:first-child_[cmdk-group-heading]]:border-t-0"
              )}
            >
              <div className="flex items-center gap-3 border-b border-line px-4">
                <SearchIcon aria-hidden className="h-4 w-4 shrink-0 text-muted-foreground" />
                <Command.Input
                  value={query}
                  onValueChange={setQuery}
                  placeholder="Search projects, posts and pages"
                  className="h-12 w-full min-w-0 bg-transparent text-sm outline-none placeholder:text-muted-foreground"
                />
                <DialogPrimitive.Close className="shrink-0 cursor-pointer rounded-md border border-line px-1.5 py-0.5 font-mono text-[11px] text-muted-foreground transition-colors hover:border-foreground/20 hover:text-foreground">
                  Esc
                  <span className="sr-only"> to close</span>
                </DialogPrimitive.Close>
              </div>

              <Command.List className="min-h-0 flex-1 overflow-y-auto overscroll-contain sm:max-h-[min(440px,60vh)] [&_[cmdk-list-sizer]]:pb-1">
                <Command.Empty className="flex flex-col items-center gap-1 px-6 py-12 text-center">
                  <span className="text-sm font-medium">Nothing matches “{query}”</span>
                  <span className="text-xs text-muted-foreground">Try a project name, a post title or a page.</span>
                </Command.Empty>

                <Command.Group heading="Pages">
                  {PAGES.map((p) => (
                    <Item key={p.href} value={`page ${p.title}`} keywords={p.keywords} icon={p.icon} title={p.title} hint={p.hint} onSelect={() => go(p.href)} />
                  ))}
                </Command.Group>

                {shownProjects.length > 0 && (
                  <Command.Group heading={searching ? "Work" : "Work, featured"}>
                    {shownProjects.map((p) => (
                      <Item
                        key={p.slug}
                        value={`project ${p.title}`}
                        keywords={[p.tagline, p.slug]}
                        icon={PackageIcon}
                        title={p.title}
                        hint={p.tagline}
                        meta={p.year}
                        onSelect={() => go(`/work/${p.slug}`)}
                      />
                    ))}
                  </Command.Group>
                )}

                {shownPosts.length > 0 && (
                  <Command.Group heading={searching ? "Writing" : "Writing, latest"}>
                    {shownPosts.map((p) => (
                      <Item
                        key={p.slug}
                        value={`post ${p.title}`}
                        icon={FileTextIcon}
                        title={p.title}
                        meta={p.date ? new Date(p.date).toLocaleDateString("en-US", { month: "short", year: "numeric" }) : undefined}
                        onSelect={() => go(`/blog/${p.slug}`)}
                      />
                    ))}
                  </Command.Group>
                )}

                <Command.Group heading="Connect">
                  {CONNECT.map((l) => (
                    <Item key={l.href} value={`connect ${l.title}`} keywords={l.keywords} icon={l.icon} title={l.title} hint={l.hint} external onSelect={() => go(l.href, true)} />
                  ))}
                </Command.Group>

                <Command.Group heading="Theme">
                  {([
                    ["light", "Light", SunMediumIcon],
                    ["dark", "Dark", MoonStarIcon],
                    ["system", "Match my system", LaptopIcon],
                  ] as const).map(([value, label, icon]) => (
                    <Item
                      key={value}
                      value={`theme ${label}`}
                      keywords={["mode", "appearance"]}
                      icon={icon}
                      title={label}
                      onSelect={() => {
                        setTheme(value)
                        setOpen(false)
                      }}
                    />
                  ))}
                </Command.Group>
              </Command.List>

              <div className="flex h-10 shrink-0 items-center justify-between gap-2 border-t border-line bg-foreground/[0.03] px-4 text-xs text-muted-foreground">
                <DTMark className="h-3.5 text-muted-foreground/80" />
                <div className="flex items-center gap-3 max-sm:hidden">
                  <span className="flex items-center gap-1.5">
                    <Kbd className="text-xs">↑</Kbd>
                    <Kbd className="text-xs">↓</Kbd>
                    Move
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Kbd>
                      <CornerDownLeftIcon className="h-3 w-3" />
                    </Kbd>
                    Open
                  </span>
                </div>
              </div>
            </Command>
          </DialogPrimitive.Content>
        </DialogPrimitive.Portal>
      </DialogPrimitive.Root>
    </>
  )
}

function Item({
  value,
  keywords,
  icon: Icon,
  title,
  hint,
  meta,
  external,
  onSelect,
}: {
  value: string
  keywords?: string[]
  icon: Icon
  title: string
  hint?: string
  meta?: string
  external?: boolean
  onSelect: () => void
}) {
  return (
    <Command.Item
      value={value}
      keywords={keywords}
      onSelect={onSelect}
      className={cn(
        "group/item relative flex cursor-pointer select-none items-center gap-3 px-4 py-2 outline-none transition-colors duration-100",
        "data-[selected=true]:bg-foreground/[0.05]",
        // A thin accent rule marks the active row, the only use of the brand color in the menu.
        "before:absolute before:inset-y-2 before:left-0 before:w-0.5 before:rounded-full before:bg-brand before:opacity-0 data-[selected=true]:before:opacity-100"
      )}
    >
      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-line bg-background text-muted-foreground transition-colors group-data-[selected=true]/item:border-foreground/20 group-data-[selected=true]/item:text-foreground">
        <Icon className="h-4 w-4" />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block truncate text-sm font-medium">{title}</span>
        {hint && <span className="block truncate text-xs text-muted-foreground">{hint}</span>}
      </span>
      {meta && <span className="shrink-0 font-mono text-xs tabular-nums text-muted-foreground">{meta}</span>}
      <span aria-hidden className="w-4 shrink-0 text-muted-foreground opacity-0 transition-opacity group-data-[selected=true]/item:opacity-100">
        {external ? <ArrowUpRightIcon className="h-3.5 w-3.5" /> : <CornerDownLeftIcon className="h-3.5 w-3.5" />}
      </span>
    </Command.Item>
  )
}
