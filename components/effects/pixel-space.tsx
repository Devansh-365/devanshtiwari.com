import { cn } from "@/lib/utils"

/**
 * Pixel scenes for the top and bottom of the page, in the same 6px pixel
 * grid as the background stars and the DT mark. Each scene is split into
 * layers so parts can move on their own (styles in globals.css under
 * "Pixel space"; all motion is off for reduced motion).
 *
 * - PixelSky (top of the hero): a two-layer nebula that drifts, pixel stars,
 *   a ringed planet whose surface spins as it traces a slow orbit, a moon and
 *   a shooting star.
 * - PixelPlanet (bottom of the footer): a large planet rising from the bottom
 *   edge whose craters rotate slowly past, a moon and a satellite crossing.
 *
 * Generated from fixed seeds, so server and client render the same SVG.
 */

const CELL = 6
const PIXEL = 5
const COLS = 128 // 768px, the content column

const INK = (a: number) => `hsl(var(--muted-foreground) / ${a})`
const CREAM = (a: number) => `hsl(var(--foreground) / ${a})`
const BRAND = (a: number) => `hsl(var(--brand) / ${a})`
const BG = "hsl(var(--background))"

export function mulberry32(seed: number) {
  return () => {
    seed |= 0
    seed = (seed + 0x6d2b79f5) | 0
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

type Pixel = { c: number; r: number; fill: string; twinkle?: number }

/** Shaded sphere lit from the top left. Returns null outside the disc. */
export function sphere(c: number, r: number, cx: number, cy: number, rad: number) {
  const dx = (c - cx) / rad
  const dy = (r - cy) / rad
  const d2 = dx * dx + dy * dy
  if (d2 > 1) return null
  const dz = Math.sqrt(1 - d2)
  return Math.max(0, -dx * 0.55 - dy * 0.55 + dz * 0.63)
}

function star(rand: () => number, c: number, r: number): Pixel {
  return {
    c,
    r,
    fill: rand() < 0.15 ? BRAND(0.9) : CREAM(0.25 + rand() * 0.45),
    twinkle: rand() < 0.3 ? Math.floor(rand() * 3200) : undefined,
  }
}

function Pixels({ pixels, className }: { pixels: Pixel[]; className?: string }) {
  return (
    <g className={className}>
      {pixels.map((p, i) => (
        <rect
          key={i}
          x={p.c * CELL}
          y={p.r * CELL}
          width={PIXEL}
          height={PIXEL}
          style={
            p.twinkle === undefined
              ? { fill: p.fill }
              : ({ fill: p.fill, "--d": `${p.twinkle}ms` } as React.CSSProperties)
          }
          className={p.twinkle === undefined ? undefined : "pixel-twinkle"}
        />
      ))}
    </g>
  )
}

/** Clip path made of the given cells, so clipped layers stay pixel-exact. */
function CellClip({ id, cells }: { id: string; cells: Pixel[] }) {
  return (
    <clipPath id={id}>
      {cells.map((p, i) => (
        <rect key={i} x={p.c * CELL} y={p.r * CELL} width={PIXEL} height={PIXEL} />
      ))}
    </clipPath>
  )
}

// ---------- Top: the night sky ----------

const SKY_ROWS = 24
const SKY_PLANET = { cx: 26, cy: 12, r: 5.6 }
const SPOT_SPAN = 24 // surface pattern width in cells; one full turn

function buildSky(seed: number) {
  const rand = mulberry32(seed)
  const nebulaA: Pixel[] = []
  const nebulaB: Pixel[] = []
  const stars: Pixel[] = []
  const disc: Pixel[] = []
  const ringBack: Pixel[] = []
  const ringFront: Pixel[] = []
  const moon: Pixel[] = []
  const P = SKY_PLANET
  const M = { cx: 47, cy: 6, r: 2.8 }

  // The nebula is generated a little wider than the band so it can drift.
  for (let r = 0; r < SKY_ROWS; r++) {
    for (let c = -6; c < COLS + 6; c++) {
      const lit = sphere(c, r, P.cx, P.cy, P.r)
      const rx = c - P.cx
      const ry = r - P.cy
      const a = -0.28
      const u = rx * Math.cos(a) + ry * Math.sin(a)
      const v = -rx * Math.sin(a) + ry * Math.cos(a)
      const onRing = Math.abs((u * u) / (10.5 * 10.5) + (v * v) / (2.6 * 2.6) - 1) < 0.24
      if (onRing) {
        ;(v > 0 ? ringFront : ringBack).push({ c, r, fill: CREAM(0.55) })
      }
      if (lit !== null) {
        if (lit < 0.18 && rand() < 0.45) continue // dithered night side
        disc.push({ c, r, fill: lit > 0.55 ? BRAND(1) : lit > 0.3 ? BRAND(0.7) : BRAND(0.4) })
        continue
      }
      if (onRing) continue

      const mlit = sphere(c, r, M.cx, M.cy, M.r)
      if (mlit !== null) {
        moon.push({ c, r, fill: mlit > 0.4 ? CREAM(0.75) : CREAM(0.35) })
        continue
      }

      const n =
        Math.sin(c / 9 + r / 5 + seed) +
        Math.sin(c / 4.3 - r / 3.1) * 0.6 +
        Math.sin((c + r) / 13 + seed * 2) * 0.8
      const band = Math.exp(-(((r - (1 + c * 0.1)) / 7.5) ** 2))
      const fade = Math.pow(1 - r / SKY_ROWS, 1.5)
      const density = Math.max(0, (n + 1.1) / 3.4) * band * fade
      if (rand() < density * 1.25) {
        const alpha = density > 0.5 ? 0.85 : density > 0.3 ? 0.55 : 0.3
        const px = { c, r, fill: rand() < 0.75 ? BRAND(alpha) : INK(0.35) }
        ;(rand() < 0.5 ? nebulaA : nebulaB).push(px)
        continue
      }
      if (c >= 0 && c < COLS && rand() < 0.035 * fade + 0.004) stars.push(star(rand, c, r))
    }
  }

  // Surface spots, two copies side by side so the scroll loops seamlessly.
  const spots: Pixel[] = []
  const top = Math.floor(P.cy - P.r)
  const left = Math.floor(P.cx - P.r)
  for (let r = top; r <= P.cy + P.r; r++) {
    for (let i = 0; i < SPOT_SPAN; i++) {
      const stripe = Math.sin(i / 3.8) + Math.sin((r - top) * 1.3 + i / 2.1) * 0.6
      if (stripe > 0.55) {
        for (const copy of [0, SPOT_SPAN]) {
          spots.push({ c: left + i + copy, r, fill: INK(0.55) })
        }
      }
    }
  }

  const shoot: Pixel[] = []
  for (let i = 0; i < 9; i++) {
    shoot.push({ c: 112 - i, r: 13 + Math.floor(i / 2), fill: CREAM(Math.max(0.1, 0.85 - i * 0.09)) })
  }
  shoot.push({ c: 113, r: 12, fill: BRAND(1) })

  return { nebulaA, nebulaB, stars, disc, ringBack, ringFront, spots, moon, shoot }
}

// ---------- Bottom: the planet rising ----------

const PLANET_ROWS = 30

function buildPlanet(seed: number) {
  const rand = mulberry32(seed)
  const surface: Pixel[] = []
  const air: Pixel[] = []
  const stars: Pixel[] = []
  const moon: Pixel[] = []
  const P = { cx: 64, cy: PLANET_ROWS + 150, r: 166 }
  const M = { cx: 22, cy: 7, r: 3.8 }

  for (let r = 0; r < PLANET_ROWS; r++) {
    for (let c = 0; c < COLS; c++) {
      const depth = P.r - Math.hypot(c - P.cx, r - P.cy)
      if (depth >= 0) {
        if (depth < 1.2) {
          surface.push({ c, r, fill: BRAND(1) })
          continue
        }
        const band = Math.sin(depth * 1.1 + Math.sin(c / 11) * 1.4) * 0.5 + 0.5
        if (depth > 6 && rand() < 0.08) continue
        surface.push({ c, r, fill: band > 0.7 ? BRAND(0.85) : band > 0.35 ? BRAND(0.6) : BRAND(0.42) })
        continue
      }
      if (depth > -2.5 && rand() < 0.45 + depth * 0.15) {
        air.push({ c, r, fill: BRAND(0.35) })
        continue
      }
      const mlit = sphere(c, r, M.cx, M.cy, M.r)
      if (mlit !== null) {
        moon.push({ c, r, fill: mlit > 0.4 ? CREAM(0.75) : CREAM(0.35) })
        continue
      }
      if (rand() < 0.03 * (1 - r / PLANET_ROWS) + 0.003) stars.push(star(rand, c, r))
    }
  }

  // Craters drawn across two widths so they can rotate past and loop.
  const craters: Pixel[] = []
  const spots = [
    { cx: 34, cy: 25, r: 2.4 },
    { cx: 74, cy: 20, r: 3.2 },
    { cx: 102, cy: 26, r: 2.2 },
    { cx: 54, cy: 28, r: 1.6 },
    { cx: 14, cy: 28, r: 1.6 },
    { cx: 120, cy: 22, r: 2.6 },
  ]
  for (const copy of [0, COLS]) {
    for (const k of spots) {
      for (let r = Math.floor(k.cy - k.r); r <= k.cy + k.r; r++) {
        for (let c = Math.floor(k.cx - k.r); c <= k.cx + k.r; c++) {
          if (Math.hypot(c - k.cx, r - k.cy) > k.r) continue
          const lower = r - k.cy > k.r * 0.35
          craters.push({ c: c + copy, r, fill: lower ? BRAND(0.95) : INK(0.55) })
        }
      }
    }
  }

  const satellite: Pixel[] = [
    { c: 102, r: 5, fill: INK(0.7) },
    { c: 103, r: 5, fill: INK(0.7) },
    { c: 104, r: 5, fill: CREAM(0.8) },
    { c: 105, r: 5, fill: INK(0.7) },
    { c: 106, r: 5, fill: INK(0.7) },
    { c: 104, r: 4, fill: BRAND(1), twinkle: 400 },
  ]

  return { surface, air, stars, moon, craters, satellite }
}

const SKY = buildSky(11)
const PLANET = buildPlanet(29)

export function PixelSky({ className }: { className?: string }) {
  const s = SKY
  return (
    <svg
      aria-hidden
      viewBox={`0 0 ${COLS * CELL} ${SKY_ROWS * CELL}`}
      preserveAspectRatio="xMidYMin slice"
      className={cn("pixel-space pointer-events-none block w-full", className)}
    >
      <defs>
        <CellClip id="sky-disc" cells={s.disc} />
      </defs>
      <Pixels pixels={s.nebulaA} className="sky-nebula-a" />
      <Pixels pixels={s.nebulaB} className="sky-nebula-b" />
      <Pixels pixels={s.stars} />
      <Pixels pixels={s.moon} className="sky-moon" />

      <g className="sky-planet">
        <Pixels pixels={s.ringBack} />
        {/* Mask the ring behind the disc, then the lit disc and its spinning surface. */}
        <Pixels pixels={s.disc.map((p) => ({ ...p, fill: BG }))} />
        <Pixels pixels={s.disc} />
        <g clipPath="url(#sky-disc)">
          <Pixels pixels={s.spots} className="sky-spots" />
        </g>
        <Pixels pixels={s.ringFront} />
      </g>

      <Pixels pixels={s.shoot} className="sky-shoot" />
    </svg>
  )
}

export function PixelPlanet({ className }: { className?: string }) {
  const p = PLANET
  return (
    <svg
      aria-hidden
      viewBox={`0 0 ${COLS * CELL} ${PLANET_ROWS * CELL}`}
      preserveAspectRatio="xMidYMax slice"
      className={cn("pixel-space pointer-events-none block w-full", className)}
    >
      <defs>
        <CellClip id="planet-surface" cells={p.surface} />
      </defs>
      <Pixels pixels={p.stars} />
      <Pixels pixels={p.moon} className="sky-moon" />
      <Pixels pixels={p.satellite} className="planet-satellite" />
      <Pixels pixels={p.air} className="planet-air" />
      <Pixels pixels={p.surface} />
      <g clipPath="url(#planet-surface)">
        <Pixels pixels={p.craters} className="planet-craters" />
      </g>
    </svg>
  )
}
