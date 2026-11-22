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
  size = "md",
}: Testimonial & { className?: string; size?: "md" | "lg" }) {
  const isLarge = size === "lg"
  const Wrapper = url && url !== "#" ? "a" : "div"
  const linkProps =
    url && url !== "#"
      ? { href: url, target: "_blank" as const, rel: "noopener" }
      : {}

  return (
    <Wrapper
      {...linkProps}
      className={cn(
        "flex h-full flex-col rounded-xl border border-line bg-card transition-colors duration-200 ease-out hover:border-brand/30",
        isLarge ? "p-5 sm:p-6" : "p-5",
        className
      )}
    >
      <span aria-hidden className="block h-7 font-serif text-6xl leading-[0.9] text-brand">
        &ldquo;
      </span>
      <p
        className={cn(
          "font-serif leading-snug text-foreground text-pretty",
          isLarge ? "text-xl sm:text-[1.7rem]" : "text-[17px] sm:text-lg"
        )}
      >
        {quote}
      </p>

      <div className={cn("mt-auto flex items-center gap-2", isLarge ? "pt-5" : "pt-4")}>
        {authorAvatar ? (
          <Image
            src={authorAvatar}
            alt={authorName}
            width={24}
            height={24}
            className="h-6 w-6 rounded-full"
            unoptimized
          />
        ) : (
          <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-muted font-mono text-[10px] font-medium text-muted-foreground">
            {getInitials(authorName)}
          </div>
        )}
        <div className="min-w-0">
          <p className="truncate text-xs font-medium">{authorName}</p>
          {authorTagline && (
            <p className="truncate text-[10px] text-muted-foreground">
              {authorTagline}
            </p>
          )}
        </div>
      </div>
    </Wrapper>
  )
}
