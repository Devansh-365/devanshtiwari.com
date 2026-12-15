import { cn } from "@/lib/utils"

/**
 * A handwritten note in the empty side margin, with a hand-drawn arrow that
 * curls toward the content column. Desktop only (xl+): below that there is no
 * margin to write in. Decorative, so hidden from screen readers.
 *
 * Place it inside a `relative` wrapper around a section.
 */
export function MarginNote({
  children,
  side = "left",
  className,
}: {
  children: React.ReactNode
  side?: "left" | "right"
  className?: string
}) {
  const left = side === "left"

  return (
    <div
      aria-hidden
      className={cn(
        "pointer-events-none absolute z-10 hidden w-44 select-none xl:block",
        left ? "right-full mr-8 text-right" : "left-full ml-8 text-left",
        className
      )}
    >
      <p
        className={cn(
          "font-hand text-[22px] leading-[1.1] text-muted-foreground",
          left ? "-rotate-3" : "rotate-3"
        )}
      >
        {children}
      </p>
      <svg
        viewBox="0 0 64 48"
        fill="none"
        className={cn(
          "note-arrow mt-1 h-10 w-14 text-muted-foreground/80",
          left ? "ml-auto" : "-scale-x-100"
        )}
      >
        {/* Loose curl down and toward the column, then an open arrowhead. */}
        <path
          d="M8 4c-4 14 2 30 22 34 8 2 16 0 24-4"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        <path
          d="M46 28l9 6-10 4"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  )
}
