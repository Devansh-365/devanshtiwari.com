import dynamic from "next/dynamic"
import Link from "next/link"

import { MAIN_NAV } from "@/lib/config"
import { cn } from "@/lib/utils"
import { Separator } from "@/components/ui/separator"
import { DesktopNav } from "@/components/navigation/desktop-nav"
import { NavItemGitHub } from "@/components/navigation/nav-item-github"
import { SiteHeaderMark } from "@/components/branding/site-header-mark"
import { ThemeToggle } from "@/components/theme/theme-toggle"
import { getAllFilesFrontMatter } from "@/lib/mdx"
import { WORK_PROJECTS } from "@/features/work/data/projects"
import { TAGLINES } from "@/features/portfolio/components/work-preview"
import type { CommandMenuPost, CommandMenuProject } from "@/components/navigation/command-menu"

const BrandContextMenu = dynamic(() =>
  import("@/components/branding/brand-context-menu").then((mod) => mod.BrandContextMenu)
)

const CommandMenu = dynamic(() =>
  import("@/components/navigation/command-menu").then((mod) => mod.CommandMenu)
)

const MobileNav = dynamic(() =>
  import("@/components/navigation/mobile-nav").then((mod) => mod.MobileNav)
)

// The command menu searches real content, so the header hands it a light index.
async function getSearchIndex() {
  const projects: CommandMenuProject[] = WORK_PROJECTS.map((p) => ({
    slug: p.slug,
    title: p.title,
    tagline: TAGLINES[p.slug] ?? p.oneLiner,
    year: p.period.match(/\d{4}/g)?.at(-1) ?? "",
    featured: p.featured,
  }))
  let posts: CommandMenuPost[] = []
  try {
    const all = await getAllFilesFrontMatter("blog")
    posts = all
      .map((p) => ({ slug: p.slug, title: p.title, date: p.date ?? null }))
      .sort((a, b) => (b.date ?? "").localeCompare(a.date ?? ""))
  } catch {
    // Search still works for pages and projects if posts can't be read.
  }
  return { projects, posts }
}

export async function SiteHeader() {
  const index = await getSearchIndex()
  return (
    <>
      <header className="pointer-events-none sticky top-0 z-50 w-full overflow-x-hidden px-2">
        <div className="mx-auto flex h-14 items-center justify-between gap-2 border-x border-line px-6 sm:gap-3 md:max-w-3xl [&>*]:pointer-events-auto">
          <BrandContextMenu>
            <Link
              className="flex h-9 items-center rounded-lg border border-line bg-background/85 px-1.5 backdrop-blur transition-transform ease-out active:scale-[0.98] [&_svg]:h-6"
              href="/"
              aria-label="Home"
            >
              <SiteHeaderMark />
            </Link>
          </BrandContextMenu>

          <div className="flex-1" />

          <DesktopNav items={MAIN_NAV} />

          <div className="flex items-center gap-2">
            <div className="hidden rounded-full border border-line bg-background/85 backdrop-blur sm:block">
              <CommandMenu {...index} />
            </div>
            <div className="rounded-full border border-line bg-background/85 backdrop-blur">
              <ThemeToggle />
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Nav - floating bottom bar */}
      <div className="pointer-events-none fixed inset-x-0 bottom-0 z-50 h-16 bg-gradient-to-t from-background to-transparent sm:hidden" />
      <div
        className={cn(
          "fixed bottom-[calc(0.5rem+env(safe-area-inset-bottom,0px))] left-1/2 z-50 flex w-fit -translate-x-1/2 items-center rounded-xl bg-popover py-1 pr-1 pl-2.5 shadow-md ring-1 ring-foreground/10 sm:hidden dark:ring-foreground/20"
        )}
      >
        <CommandMenu {...index} shortcut={false} />
        <Separator orientation="vertical" className="mx-2 h-6 self-center" />
        <MobileNav items={MAIN_NAV} />
      </div>
    </>
  )
}
