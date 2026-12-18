import Link from "next/link"
import { Github, Linkedin, Mail, RssIcon, Twitter } from "lucide-react"

import { SOURCE_CODE_GITHUB_URL } from "@/lib/config"
import { LiveClock } from "@/components/effects/live-clock"
import { FooterStatus } from "@/components/effects/footer-status"
import { PixelPlanet } from "@/components/effects/pixel-space"

export function SiteFooter() {
  return (
    <footer className="w-full overflow-x-hidden">
      <div className="mx-auto border-x border-t border-line bg-background md:max-w-3xl">
        {/* The finale: the rule I work by, what I'm doing right now, where it's made. */}
        <div className="flex flex-col items-center gap-5 px-6 pb-10 pt-14 text-center">
          <p className="font-serif text-3xl italic leading-tight tracking-tight sm:text-4xl">
            Build it. Ship it. Keep it running.
          </p>

          <div className="flex flex-col items-center gap-1.5">
            <FooterStatus />
            <LiveClock />
          </div>

          <nav aria-label="Elsewhere" className="flex items-center gap-1.5">
            <SocialLink href="https://twitter.com/devansh_0718" label="X / Twitter">
              <Twitter className="h-4 w-4" />
            </SocialLink>
            <SocialLink href="https://github.com/Devansh-365" label="GitHub">
              <Github className="h-4 w-4" />
            </SocialLink>
            <SocialLink href="https://www.linkedin.com/in/devansh-tiwari-3342611a6/" label="LinkedIn">
              <Linkedin className="h-4 w-4" />
            </SocialLink>
            <SocialLink href="mailto:devanshtiwari365@gmail.com" label="Email">
              <Mail className="h-4 w-4" />
            </SocialLink>
            <SocialLink href="/rss" label="RSS">
              <RssIcon className="h-4 w-4" />
            </SocialLink>
          </nav>

          <p className="flex flex-wrap items-center justify-center gap-x-2 gap-y-1 font-mono text-xs text-muted-foreground">
            <span className="max-sm:w-full">© {new Date().getFullYear()} Devansh Tiwari</span>
            <span aria-hidden className="text-line max-sm:hidden">·</span>
            <Link className="transition-colors hover:text-foreground" href="/skills" prefetch>
              skills
            </Link>
            <span aria-hidden className="text-line">·</span>
            <Link className="transition-colors hover:text-foreground" href="/llms.txt" target="_blank" rel="noopener">
              llms.txt
            </Link>
            <span aria-hidden className="text-line">·</span>
            <a
              className="transition-colors hover:text-foreground"
              href={SOURCE_CODE_GITHUB_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              source
            </a>
          </p>
        </div>

        <PixelPlanet className="h-32 sm:h-[180px]" />
      </div>
      <div className="pb-[env(safe-area-inset-bottom,0px)]">
        <div className="flex h-24 sm:h-2" />
      </div>
    </footer>
  )
}

function SocialLink({
  href,
  label,
  children,
}: {
  href: string
  label: string
  children: React.ReactNode
}) {
  const external = href.startsWith("http")
  return (
    <a
      className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-md border border-line text-muted-foreground transition-[color,border-color,transform] duration-150 ease-out hover:-translate-y-0.5 hover:border-brand/40 hover:text-brand active:scale-[0.96]"
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
    >
      {children}
      <span className="sr-only">{label}</span>
    </a>
  )
}
