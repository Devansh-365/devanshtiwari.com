"use client"

import { useCallback, useEffect, useRef, useState } from "react"
import { createPortal } from "react-dom"
import Image from "next/image"
import Link from "next/link"
import { ArrowUpRightIcon, FolderOpenIcon } from "lucide-react"
import { cn } from "@/lib/utils"
import type { Tone } from "@/lib/tones"

export type WorkRowItem = {
  slug: string
  title: string
  tagline: string
  tone: Tone
  year: string
  thumbnail?: string
}

const CARD_W = 300
const CARD_H = 228

/**
 * Year-grouped project rows. On pointer devices, hovering a row brings up a
 * tilted "polaroid" of the project that trails the cursor: its cover, name
 * and year. Projects without a screenshot get a typographic cover in their
 * own color. Purely decorative, so the card is hidden from screen readers.
 */
export function WorkRows({ groups }: { groups: Array<{ year: string; items: WorkRowItem[] }> }) {
  const all = groups.flatMap((g) => g.items)
  const [active, setActive] = useState<string | null>(null)
  // Mount the preview images only once someone points at the list.
  const [armed, setArmed] = useState(false)
  const [canHover, setCanHover] = useState(false)

  const card = useRef<HTMLDivElement>(null)
  const target = useRef({ x: 0, y: 0 })
  const pos = useRef({ x: 0, y: 0 })
  const frame = useRef<number | null>(null)
  const visible = useRef(false)

  useEffect(() => {
    const mq = window.matchMedia("(hover: hover) and (pointer: fine) and (min-width: 1024px)")
    const update = () => setCanHover(mq.matches)
    update()
    mq.addEventListener("change", update)
    return () => mq.removeEventListener("change", update)
  }, [])

  const paint = useCallback(() => {
    const p = pos.current
    const t = target.current
    // Ease toward the cursor so the card trails it a little.
    p.x += (t.x - p.x) * 0.22
    p.y += (t.y - p.y) * 0.22
    if (card.current) card.current.style.transform = `translate3d(${p.x}px, ${p.y}px, 0)`
    if (Math.abs(t.x - p.x) > 0.3 || Math.abs(t.y - p.y) > 0.3) {
      frame.current = requestAnimationFrame(paint)
    } else {
      frame.current = null
    }
  }, [])

  const aim = useCallback(
    (clientX: number, clientY: number) => {
      const x = Math.min(clientX + 32, window.innerWidth - CARD_W - 16)
      const y = Math.min(Math.max(clientY - CARD_H / 2, 16), window.innerHeight - CARD_H - 16)
      target.current = { x, y }
      if (!visible.current) {
        // First appearance: start at the cursor, not fly in from the corner.
        pos.current = { x, y }
        visible.current = true
      }
      if (frame.current === null) frame.current = requestAnimationFrame(paint)
    },
    [paint]
  )

  useEffect(() => () => {
    if (frame.current !== null) cancelAnimationFrame(frame.current)
  }, [])

  // Scrolling moves rows under a still cursor: hide until the mouse moves.
  useEffect(() => {
    if (!active) return
    const hide = () => {
      setActive(null)
      visible.current = false
    }
    window.addEventListener("scroll", hide, { passive: true, once: true })
    return () => window.removeEventListener("scroll", hide)
  }, [active])

  const activeIndex = all.findIndex((p) => p.slug === active)
  const tilt = activeIndex % 2 === 0 ? "rotate-[1.5deg]" : "-rotate-[1.5deg]"
  const current = all[activeIndex]

  return (
    <div
      onPointerEnter={() => canHover && setArmed(true)}
      onPointerMove={(e) => {
        if (!canHover) return
        // The row under the cursor decides the card, so it stays right
        // even after the list scrolls beneath a still mouse.
        const row = (e.target as Element).closest<HTMLElement>("[data-slug]")
        setActive(row?.dataset.slug ?? null)
        aim(e.clientX, e.clientY)
      }}
      onPointerLeave={() => {
        setActive(null)
        visible.current = false
      }}
    >
      {groups.map(({ year, items }) => (
        <section key={year} aria-labelledby={`work-${year}`} className="group/year">
          <h3 id={`work-${year}`} className="flex items-center gap-2.5 pb-1 pt-5">
            <span
              aria-hidden
              className="flex h-8 w-8 items-center justify-center rounded-md border border-line bg-background text-muted-foreground transition-[transform,color] duration-300 ease-out-strong group-hover/year:-rotate-6 group-hover/year:text-brand"
            >
              <FolderOpenIcon className="h-4 w-4" />
            </span>
            <span className="rounded bg-foreground/[0.06] px-2 py-0.5 font-serif text-xl italic leading-tight">
              {year}
            </span>
          </h3>
          <ul>
            {items.map((p) => (
              <li key={p.slug}>
                <Link
                  href={`/work/${p.slug}`}
                  data-slug={p.slug}
                  className="hover-card group -mx-3 flex cursor-pointer items-center gap-3 overflow-hidden rounded-md px-3 py-3"
                >
                  <span className="flex min-w-0 flex-1 items-baseline gap-x-3 text-sm transition-transform duration-200 ease-out-strong group-hover:translate-x-0.5 max-sm:flex-col max-sm:gap-y-0.5">
                    <span className="shrink-0 font-medium text-foreground transition-colors duration-200 group-hover:text-brand">
                      {p.title}
                    </span>
                    <span className="truncate text-muted-foreground max-sm:w-full">{p.tagline}</span>
                  </span>
                  <ArrowUpRightIcon
                    aria-hidden
                    className="h-3.5 w-3.5 shrink-0 text-muted-foreground/50 transition-[transform,color] duration-200 ease-out-strong group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand"
                  />
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}

      {/* Portaled to <body>: a page wrapper uses a CSS filter, which would
          otherwise make it the containing block for this fixed card. */}
      {armed && canHover && createPortal(
        <div
          ref={card}
          aria-hidden
          className="pointer-events-none fixed left-0 top-0 z-50 will-change-transform"
          style={{ width: CARD_W }}
        >
          <div
            className={cn(
              "polaroid rounded-[3px] p-3 transition-[opacity,transform] duration-200 ease-out-strong",
              current ? cn("scale-100 opacity-100", tilt) : "rotate-0 scale-90 opacity-0"
            )}
          >
            <div className="relative aspect-video overflow-hidden rounded-[2px] bg-muted">
              {all.map((p) => (
                <div
                  key={p.slug}
                  className={cn(
                    "absolute inset-0 transition-opacity duration-200",
                    p.slug === active ? "opacity-100" : "opacity-0"
                  )}
                >
                  {p.thumbnail ? (
                    <Image
                      src={p.thumbnail}
                      alt=""
                      fill
                      sizes={`${CARD_W}px`}
                      className="object-cover object-left-top saturate-[0.85]"
                    />
                  ) : (
                    <TypeCover item={p} />
                  )}
                </div>
              ))}
            </div>
            <div className="mt-2 flex items-end justify-between gap-3">
              <span className="truncate font-serif text-[26px] italic leading-none">{current?.title ?? ""}</span>
              <span className="shrink-0 font-mono text-xs text-muted-foreground">{current?.year ?? ""}</span>
            </div>
          </div>
        </div>,
        document.body
      )}
    </div>
  )
}

// Cover for projects without a screenshot: their color, a big initial and
// the one-line description (the name is already in the caption below).
function TypeCover({ item }: { item: WorkRowItem }) {
  return (
    <div className="hatch-cover tone-brand flex h-full flex-col justify-between bg-tone-wash p-4">
      <span className="font-serif text-[64px] italic leading-[0.8] text-brand">{item.title.charAt(0)}</span>
      <p className="max-w-[24ch] text-sm leading-snug text-foreground/80">{item.tagline}</p>
    </div>
  )
}
