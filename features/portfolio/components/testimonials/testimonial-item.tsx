import Image from "next/image"
import { cn } from "@/lib/utils"
import type { Testimonial } from "../../types/testimonials"

function getInitials(name: string) {
  return name
    .split(" ")
    .map((w) => w[0])
    .join("")
    .toUpperCase()
    .slice(0, 2)
}

export function TestimonialItem({
  className,
  authorAvatar,
  authorName,
  authorTagline,
  url,
  quote,
}: Testimonial & { className?: string; size?: "md" | "lg" }) {
  const Wrapper = url && url !== "#" ? "a" : "div"
  const linkProps =
    url && url !== "#"
      ? { href: url, target: "_blank" as const, rel: "noopener" }
      : {}

  return (
    <Wrapper
      {...linkProps}
      className={cn(
        "hover-card group flex h-full flex-col gap-4 px-6 py-5",
        className
      )}
    >
      <p className="text-sm leading-6 text-muted-foreground transition-colors duration-200 text-pretty group-hover:text-foreground/90">
        {quote}
      </p>

      <div className="mt-auto flex items-center gap-3">
        {authorAvatar ? (
          <Image
            src={authorAvatar}
            alt={authorName}
            width={36}
            height={36}
            className="h-9 w-9 rounded-full"
            unoptimized
          />
        ) : (
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-line bg-foreground/[0.04] font-mono text-xs font-medium text-muted-foreground">
            {getInitials(authorName)}
          </div>
        )}
        <div className="min-w-0">
          <p className="truncate text-sm font-medium">{authorName}</p>
          {authorTagline && (
            <p className="truncate font-mono text-xs text-muted-foreground">{authorTagline}</p>
          )}
        </div>
      </div>
    </Wrapper>
  )
}
