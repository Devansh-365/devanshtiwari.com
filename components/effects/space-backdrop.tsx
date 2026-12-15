"use client"

import { useEffect, useState } from "react"
import { createPortal } from "react-dom"

/**
 * The page's background: a quiet universe behind the content column.
 *
 * - Pixel stars, square like the pixel band, mostly ink with a few in brand.
 *   Two layers drift up at different speeds as you scroll, so space has depth.
 * - Hand-drawn objects in the side margins, in the same line style as the
 *   section doodles and margin notes: a ringed planet, a tiny solar system,
 *   a constellation, an asteroid, a moon and a satellite. Each floats, spins or
 *   orbits slowly. A comet streaks past now and then.
 *
 * Portaled to <body> because the page wrapper animates `filter`, which would
 * otherwise turn `position: fixed` into "fixed to the wrapper". Styles live in
 * globals.css under "Space backdrop"; reduced motion shows a still star map.
 */

function mulberry32(seed: number) {
  return () => {
    seed |= 0
    seed = (seed + 0x6d2b79f5) | 0
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

type Star = { x: number; y: number; size: number; brand: boolean; alpha: number; twinkle?: number }

function buildStars(seed: number, count: number, sizes: number[]): Star[] {
  const rand = mulberry32(seed)
  return Array.from({ length: count }, () => {
    const brand = rand() < 0.12
    return {
      x: 1 + rand() * 97,
      y: rand() * 100,
      size: sizes[Math.floor(rand() * sizes.length)]!,
      brand,
      alpha: brand ? 0.75 : 0.18 + rand() * 0.4,
      twinkle: rand() < 0.22 ? rand() * 6 : undefined,
    }
  })
}

const FAR = buildStars(7, 140, [2, 2, 2, 3])
const NEAR = buildStars(19, 60, [3, 3, 4])

function StarLayer({ stars, className }: { stars: Star[]; className: string }) {
  return (
    <svg className={className} width="100%" height="100%">
      {stars.map((s, i) => (
        <rect
          key={i}
          x={`${s.x}%`}
          y={`${s.y}%`}
          width={s.size}
          height={s.size}
          className={s.twinkle !== undefined ? "space-twinkle" : undefined}
          style={
            {
              fill: s.brand ? "hsl(var(--brand))" : "hsl(var(--foreground))",
              opacity: s.alpha,
              "--a": s.alpha,
              "--tw": `${s.twinkle ?? 0}s`,
            } as React.CSSProperties
          }
        />
      ))}
      {/* A few four-point sparkles, drawn in pixels. */}
      {stars
        .filter((s) => s.brand)
        .slice(0, 5)
        .map((s, i) => (
          <g key={`sp-${i}`} className="space-twinkle" style={{ "--tw": `${i * 1.3}s` } as React.CSSProperties}>
            <rect x={`${s.x}%`} y={`${s.y}%`} width={3} height={3} transform="translate(0 -4)" fill="hsl(var(--brand))" />
            <rect x={`${s.x}%`} y={`${s.y}%`} width={3} height={3} transform="translate(0 4)" fill="hsl(var(--brand))" />
            <rect x={`${s.x}%`} y={`${s.y}%`} width={3} height={3} transform="translate(-4 0)" fill="hsl(var(--brand))" />
            <rect x={`${s.x}%`} y={`${s.y}%`} width={3} height={3} transform="translate(4 0)" fill="hsl(var(--brand))" />
          </g>
        ))}
    </svg>
  )
}

const line = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.5,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
}
const BRAND = "hsl(var(--brand))"
const BG = "hsl(var(--background))"

function RingedPlanet() {
  return (
    <svg viewBox="0 0 96 96" className="space-float">
      <g transform="rotate(-16 48 48)" {...line}>
        <path d="M10 48a38 10 0 0 1 76 0" />
        <circle cx={48} cy={48} r={19} fill={BG} />
        <path d="M32 41c10-3 22-3 32 0M30.5 52c11 3 24 3 35 0" strokeDasharray="3 4" />
        <path d="M10 48a38 10 0 0 0 76 0" />
      </g>
      <circle cx={84} cy={16} r={3.2} fill={BRAND} />
    </svg>
  )
}

function SolarSystem({ animate }: { animate: boolean }) {
  const inner = "M36 70a34 13 0 1 0 68 0a34 13 0 1 0-68 0"
  const outer = "M10 70a60 23 0 1 0 120 0a60 23 0 1 0-120 0"
  return (
    <svg viewBox="0 0 140 140">
      <g {...line}>
        <path d={inner} opacity={0.6} />
        <path d={outer} strokeDasharray="2 5" opacity={0.6} />
        <g className="space-spin-slow" style={{ transformOrigin: "70px 70px" }}>
          <path d="M70 52v-5M70 88v5M52 70h-5M88 70h5M57 57l-3.5-3.5M83 83l3.5 3.5M57 83l-3.5 3.5M83 57l3.5-3.5" />
        </g>
      </g>
      <circle cx={70} cy={70} r={9} fill={BRAND} />
      <circle r={3} fill="currentColor">
        {animate && <animateMotion dur="9s" repeatCount="indefinite" path={inner} />}
      </circle>
      <g>
        <circle r={4.5} fill={BG} stroke="currentColor" strokeWidth={1.5} />
        <circle r={1.6} fill={BRAND} />
        {animate && <animateMotion dur="22s" repeatCount="indefinite" path={outer} />}
      </g>
    </svg>
  )
}

function Constellation() {
  const pts: Array<[number, number]> = [
    [8, 52], [30, 42], [48, 48], [64, 30], [90, 20], [102, 44], [80, 56],
  ]
  return (
    <svg viewBox="0 0 112 72">
      <path
        d={`M${pts.map((p) => p.join(" ")).join("L")}L64 30`}
        {...line}
        strokeDasharray="2 4"
        opacity={0.55}
      />
      {pts.map(([x, y], i) => (
        <path
          key={i}
          d={`M${x} ${y - 3.5}v7M${x - 3.5} ${y}h7`}
          {...line}
          stroke={i === 4 ? BRAND : "currentColor"}
          className="space-twinkle"
          style={{ "--tw": `${i * 0.7}s`, transformBox: "fill-box", transformOrigin: "center" } as React.CSSProperties}
        />
      ))}
    </svg>
  )
}

function Asteroid() {
  return (
    <svg viewBox="0 0 56 56" className="space-spin">
      <path d="M12 26c-2-10 8-18 18-16 10-4 18 6 16 16 4 10-6 20-16 18-10 4-20-6-18-18Z" {...line} fill={BG} />
      <circle cx={24} cy={22} r={3} {...line} />
      <circle cx={34} cy={32} r={2.4} {...line} />
      <circle cx={21} cy={34} r={1.4} fill={BRAND} />
    </svg>
  )
}

function Moon() {
  return (
    <svg viewBox="0 0 64 64" className="space-rock">
      <path d="M38 8a24 24 0 1 0 18 38A20 20 0 1 1 38 8Z" {...line} fill={BG} />
      <circle cx={22} cy={30} r={2.5} {...line} />
      <circle cx={28} cy={44} r={1.6} {...line} />
      <path d="M52 14v6M49 17h6" {...line} stroke={BRAND} className="space-twinkle" />
    </svg>
  )
}

function Satellite() {
  return (
    <svg viewBox="0 0 80 64" className="space-float">
      <g transform="rotate(-20 40 32)" {...line}>
        <rect x={32} y={24} width={16} height={16} rx={2} fill={BG} />
        <rect x={6} y={27} width={20} height={10} />
        <path d="M12 27v10M19 27v10M26 32h6" />
        <rect x={54} y={27} width={20} height={10} />
        <path d="M61 27v10M68 27v10M48 32h6" />
        <path d="M40 24v-8" />
        <path d="M34 12a8 6 0 0 0 12 0" />
      </g>
      <circle cx={47} cy={26} r={2} fill={BRAND} />
    </svg>
  )
}

function Comet() {
  return (
    <svg viewBox="0 0 120 60">
      <g {...line}>
        <path d="M96 17 40 44" opacity={0.7} />
        <path d="M98 22 60 40" opacity={0.45} />
        <path d="M93 13 64 24" opacity={0.45} />
      </g>
      <circle cx={100} cy={15} r={4} fill={BRAND} />
    </svg>
  )
}

type Placement = {
  side: "left" | "right"
  /** Position across the outer part of the gutter, 0 = page edge. */
  gx: number
  top: string
  size: number
  /** How far it drifts up over the whole page scroll, px. Bigger = nearer. */
  travel: number
  node: React.ReactNode
}

export function SpaceBackdrop() {
  const [mounted, setMounted] = useState(false)
  const [animate, setAnimate] = useState(true)

  useEffect(() => {
    setMounted(true)
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)")
    setAnimate(!mq.matches)
    const onChange = () => setAnimate(!mq.matches)
    mq.addEventListener("change", onChange)
    return () => mq.removeEventListener("change", onChange)
  }, [])

  if (!mounted) return null

  const objects: Placement[] = [
    { side: "left", gx: 0.25, top: "12vh", size: 96, travel: 380, node: <RingedPlanet /> },
    { side: "right", gx: 0.1, top: "26vh", size: 150, travel: 260, node: <SolarSystem animate={animate} /> },
    { side: "left", gx: 0.08, top: "60vh", size: 112, travel: 300, node: <Constellation /> },
    { side: "right", gx: 0.3, top: "80vh", size: 56, travel: 560, node: <Asteroid /> },
    { side: "left", gx: 0.3, top: "112vh", size: 64, travel: 640, node: <Moon /> },
    { side: "right", gx: 0.12, top: "124vh", size: 80, travel: 700, node: <Satellite /> },
    { side: "left", gx: 0.12, top: "158vh", size: 36, travel: 880, node: <Asteroid /> },
  ]

  return createPortal(
    <div aria-hidden className="space-backdrop pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <StarLayer stars={FAR} className="space-layer space-far" />
      <StarLayer stars={NEAR} className="space-layer space-near" />

      <div className="hidden text-muted-foreground xl:block">
        {objects.map((o, i) => (
          <div
            key={i}
            className="space-obj"
            style={
              {
                [o.side]: `max(12px, calc((100vw - 768px) / 2 * ${o.gx}))`,
                top: o.top,
                width: o.size,
                "--travel": `${-o.travel}px`,
              } as React.CSSProperties
            }
          >
            {o.node}
          </div>
        ))}
        <div className="space-comet" style={{ width: 120 }}>
          <Comet />
        </div>
      </div>
    </div>,
    document.body
  )
}
