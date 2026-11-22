import { SocialIcon } from "@/features/portfolio/components/social-icons"
import { HackerNewsIcon, RedditIcon } from "./brand-icons"

type Target = {
  label: string
  icon: React.ReactNode
  href: (url: string, title: string) => string
}

const TARGETS: Target[] = [
  {
    label: "Share on X",
    icon: <SocialIcon name="x" className="h-4 w-4" />,
    href: (url, title) => `https://x.com/intent/post?url=${url}&text=${title}`,
  },
  {
    label: "Share on LinkedIn",
    icon: <SocialIcon name="linkedin" className="h-4 w-4" />,
    href: (url) => `https://www.linkedin.com/sharing/share-offsite/?url=${url}`,
  },
  {
    label: "Share on Reddit",
    icon: <RedditIcon className="h-4 w-4" />,
    href: (url, title) => `https://www.reddit.com/submit?url=${url}&title=${title}`,
  },
  {
    label: "Share on Hacker News",
    icon: <HackerNewsIcon className="h-4 w-4" />,
    href: (url, title) => `https://news.ycombinator.com/submitlink?u=${url}&t=${title}`,
  },
]

/** Share links for a post, built from its canonical URL. */
export function PostShare({ url, title }: { url: string; title: string }) {
  const u = encodeURIComponent(url)
  const t = encodeURIComponent(title)

  return (
    <ul className="flex items-center gap-1">
      {TARGETS.map((target) => (
        <li key={target.label}>
          <a
            href={target.href(u, t)}
            target="_blank"
            rel="noreferrer"
            aria-label={target.label}
            title={target.label}
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-md text-muted-foreground transition-colors duration-200 ease-out hover:bg-accent hover:text-foreground"
          >
            {target.icon}
          </a>
        </li>
      ))}
    </ul>
  )
}
