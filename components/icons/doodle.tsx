"use client"

import { useEffect, useRef } from "react"
import { cn } from "@/lib/utils"

// Hand-drawn icons in the same spirit as the margin notes. Each one draws
// itself in once when it scrolls into view, then plays a small motion that
// fits it (the plane flies, the heart beats). Hovering the closest
// [data-doodle-trigger] plays that motion again. Styles live in globals.css
// under "Doodles"; reduced motion shows the finished drawing with no movement.

type Part = {
  d?: string
  circle?: [number, number, number]
  /** Brand-filled accent, fades in after its outline is drawn. */
  fill?: boolean
  /** Motion class for this part, see globals.css. */
  move?: string
}

const DOODLES = {
  // A parcel: things I've shipped.
  parcel: {
    move: "dd-hop",
    parts: [
      { d: "M6 11.2 16 7l10 4.2-10 4.3Z" },
      { d: "M6 11.2V22l10 4.5V15.5" },
      { d: "M26 11.2V22l-10 4.5" },
      { d: "m11 9.1 10 4.3v4" },
      { d: "M27.5 3.5v3.4M25.8 5.2h3.4", fill: true, move: "dd-twinkle" },
    ],
  },
  // A cog: how I work.
  cog: {
    move: "dd-spin",
    parts: [
      { circle: [16, 16, 7.5] },
      { d: "M24.5 16h3M16 24.5v3M7.5 16h-3M16 7.5v-3M22 22l2.1 2.1M10 22l-2.1 2.1M10 10 7.9 7.9M22 10l2.1-2.1" },
      { circle: [16, 16, 2.6], fill: true },
    ],
  },
  // A speech bubble with a heart: kind words.
  bubble: {
    parts: [
      { d: "M6 8.5C6 6 7.4 5 9.5 5h13C24.8 5 26 6 26 8.5v8c0 2.4-1.3 3.5-3.5 3.5H14l-5 4.5V20h0c-2 0-3-1.2-3-3.5Z" },
      {
        d: "M16 16.2c-3.7-2.6-4.3-4.8-2.8-6 1.2-.9 2.3-.3 2.8.7.5-1 1.6-1.6 2.8-.7 1.5 1.2.9 3.4-2.8 6Z",
        fill: true,
        move: "dd-beat",
      },
    ],
  },
  // A winding path to a flag: experience.
  path: {
    parts: [
      { circle: [5.5, 26.5, 1.6], fill: true },
      { d: "M7.5 26.5c4 0 3-5.5 7-5.5s3.5-6 7.5-6" },
      { d: "M22 15V3.8" },
      { d: "M22 4.5 28 7l-6 2.6", fill: true, move: "dd-wave" },
    ],
  },
  // A pencil: writing.
  pencil: {
    move: "dd-scribble",
    parts: [
      { d: "M20 5.5 26.5 12 13 25.5H6.5V19Z" },
      { d: "M17.5 8 24 14.5" },
      { d: "M6.5 19 13 25.5" },
      { d: "M20 5.5 26.5 12 24 14.5 17.5 8Z", fill: true },
    ],
  },
  // A branch with commits: GitHub.
  branch: {
    parts: [
      { d: "M10 8.6v14.8" },
      { d: "M10 20.5c0-6 12-4 12-8.8" },
      { circle: [10, 6, 2.5], move: "dd-pulse-1" },
      { circle: [10, 26, 2.5], move: "dd-pulse-3" },
      { circle: [22, 9.2, 2.5], fill: true, move: "dd-pulse-2" },
    ],
  },
  // A paper plane: work with me.
  plane: {
    move: "dd-fly",
    parts: [
      { d: "M4 14.2 28 5l-7.8 22-5.2-9Z" },
      { d: "M15 18 28 5" },
      { d: "M15 18v6.2l3.3-2.8Z", fill: true },
    ],
  },
  // Stacked data: start with the data.
  data: {
    parts: [
      { d: "M8 8.5c0-1.7 3.6-3 8-3s8 1.3 8 3-3.6 3-8 3-8-1.3-8-3Z", move: "dd-lift-3" },
      { d: "M8 8.5v15c0 1.7 3.6 3 8 3s8-1.3 8-3v-15" },
      { d: "M8 16c0 1.7 3.6 3 8 3s8-1.3 8-3", move: "dd-lift-2" },
      { circle: [20.5, 13.2, 1], fill: true },
    ],
  },
  // A rocket: ship in weeks.
  rocket: {
    move: "dd-launch",
    parts: [
      { d: "M16 4c4.6 3.6 5.8 9.4 4 16h-8c-1.8-6.6-.6-12.4 4-16Z" },
      { circle: [16, 11.5, 2] },
      { d: "m12.3 16.5-3.8 4.8 3.9-.8M19.7 16.5l3.8 4.8-3.9-.8" },
      { d: "M14 23.2c.6 2.6 1.3 4 2 4.8.7-.8 1.4-2.2 2-4.8Z", fill: true, move: "dd-flame" },
    ],
  },
  // A gauge: keep it running and cheap.
  gauge: {
    parts: [
      { d: "M5 22.5a11 11 0 0 1 22 0" },
      { d: "M8 15.4l1.6 1.2M16 11.5v2M24 15.4l-1.6 1.2" },
      { d: "m16 22.5 5.5-7", move: "dd-needle" },
      { circle: [16, 22.5, 1.8], fill: true },
    ],
  },
} satisfies Record<string, { move?: string; parts: Part[] }>

export type DoodleName = keyof typeof DOODLES

export function Doodle({
  name,
  className,
  delay = 0,
}: {
  name: DoodleName
  className?: string
  /** Extra wait before drawing, in ms, to stagger doodles that enter together. */
  delay?: number
}) {
  const ref = useRef<SVGSVGElement>(null)
  const doodle: { move?: string; parts: Part[] } = DOODLES[name]

  useEffect(() => {
    const svg = ref.current
    if (!svg) return

    // Restart the motion by removing the attribute and forcing a reflow.
    const play = () => {
      svg.removeAttribute("data-play")
      void svg.getBoundingClientRect()
      svg.setAttribute("data-play", "")
    }

    let timer: number | undefined
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return
        io.disconnect()
        timer = window.setTimeout(() => {
          svg.setAttribute("data-drawn", "")
          // Play once the outline has finished drawing.
          timer = window.setTimeout(play, 650 + doodle.parts.length * 90)
        }, delay)
      },
      { threshold: 0.6 }
    )
    io.observe(svg)

    const trigger = svg.closest("[data-doodle-trigger]")
    const onEnter = () => svg.hasAttribute("data-drawn") && play()
    trigger?.addEventListener("pointerenter", onEnter)

    return () => {
      io.disconnect()
      window.clearTimeout(timer)
      trigger?.removeEventListener("pointerenter", onEnter)
    }
  }, [delay, doodle.parts.length])

  return (
    <svg
      ref={ref}
      aria-hidden
      viewBox="0 0 32 32"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={cn("doodle shrink-0 overflow-visible", className)}
    >
      <g className={doodle.move}>
        {doodle.parts.map((part, i) => {
          const common = {
            pathLength: 1,
            "data-d": "",
            "data-fill": part.fill ? "" : undefined,
            className: part.move,
            style: { "--i": i } as React.CSSProperties,
          }
          return part.circle ? (
            <circle key={i} cx={part.circle[0]} cy={part.circle[1]} r={part.circle[2]} {...common} />
          ) : (
            <path key={i} d={part.d} {...common} />
          )
        })}
      </g>
    </svg>
  )
}
