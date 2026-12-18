import { mulberry32, sphere } from "@/components/effects/pixel-space"

/**
 * Pixel space scene for the share image (app/opengraph-image.tsx), drawn on
 * the same 6px grid as the site's PixelSky and PixelPlanet, in the dark stone
 * palette. Returns an SVG string so the route can hand it to Satori as one
 * image instead of thousands of nodes. Fixed seed, so every build matches.
 */

export const OG_W = 1200
export const OG_H = 630

const CELL = 6
const PIXEL = 5
const COLS = OG_W / CELL // 200
const ROWS = OG_H / CELL // 105

const STONE = {
  bg: "#161614",
  cream: "235,232,225", // --foreground
  brand: "214,207,194", // --brand
  ink: "163,159,150", // --muted-foreground
}
const cream = (a: number) => `rgba(${STONE.cream},${a})`
const brand = (a: number) => `rgba(${STONE.brand},${a})`
const ink = (a: number) => `rgba(${STONE.ink},${a})`

type Px = { c: number; r: number; fill: string }

/** Cell boxes that hold text, kept free of stars so the copy stays readable. */
const QUIET = [
  { c0: 6, c1: 96, r0: 5, r1: 42 }, // name and proof lines
  { c0: 118, c1: 196, r0: 5, r1: 20 }, // roles
]
const quiet = (c: number, r: number) =>
  QUIET.some((q) => c >= q.c0 && c <= q.c1 && r >= q.r0 && r <= q.r1)

// The pixel cursor, one row per string: # outline, o fill.
const CURSOR = [
  "#",
  "##",
  "#o#",
  "#oo#",
  "#ooo#",
  "#oooo#",
  "#ooooo#",
  "#oooooo#",
  "#ooo####",
  "#o#o#",
  "## #o#",
  "#   #o#",
  "    #o#",
  "     #",
]
export const CURSOR_AT = { c: 184, r: 57 } // pointing at the ringed planet

export function buildSpaceScene(seed = 29) {
  const rand = mulberry32(seed)
  const px: Px[] = []

  const P = { cx: 104, cy: ROWS + 168, r: 196 } // big planet rising from the bottom
  const R = { cx: 178, cy: 52, r: 6.4 } // small ringed planet, right side
  const M = { cx: 66, cy: 60, r: 3 } // moon

  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c < COLS; c++) {
      // Big planet: bright rim, banded surface, dithered air above it.
      const depth = P.r - Math.hypot(c - P.cx, r - P.cy)
      if (depth >= 0) {
        if (depth < 1.2) {
          px.push({ c, r, fill: brand(1) })
          continue
        }
        const band = Math.sin(depth * 0.9 + Math.sin(c / 13) * 1.6) * 0.5 + 0.5
        if (depth > 8 && rand() < 0.025) continue
        const shade = Math.max(0.25, 1 - depth / 40)
        px.push({
          c,
          r,
          fill: brand((band > 0.7 ? 0.8 : band > 0.35 ? 0.55 : 0.36) * shade),
        })
        continue
      }
      if (depth > -3 && rand() < 0.5 + depth * 0.15) {
        px.push({ c, r, fill: brand(0.3) })
        continue
      }

      // Ringed planet, tilted ring split into back and front halves.
      const rx = c - R.cx
      const ry = r - R.cy
      const a = -0.3
      const u = rx * Math.cos(a) + ry * Math.sin(a)
      const v = -rx * Math.sin(a) + ry * Math.cos(a)
      const onRing = Math.abs((u * u) / (12 * 12) + (v * v) / (3 * 3) - 1) < 0.24
      const lit = sphere(c, r, R.cx, R.cy, R.r)
      if (onRing && (v > 0 || lit === null)) {
        px.push({ c, r, fill: cream(0.55) })
        continue
      }
      if (lit !== null) {
        if (lit < 0.18 && rand() < 0.45) continue
        const stripe = Math.sin((r - R.cy) * 1.4 + c / 3) > 0.6
        px.push({
          c,
          r,
          fill: stripe ? ink(0.6) : brand(lit > 0.55 ? 1 : lit > 0.3 ? 0.7 : 0.4),
        })
        continue
      }

      const mlit = sphere(c, r, M.cx, M.cy, M.r)
      if (mlit !== null) {
        px.push({ c, r, fill: cream(mlit > 0.4 ? 0.7 : 0.32) })
        continue
      }

      if (quiet(c, r)) continue

      // Nebula: a faint band climbing from the lower left to the right edge.
      const n =
        Math.sin(c / 9 + r / 5 + seed) +
        Math.sin(c / 4.3 - r / 3.1) * 0.6 +
        Math.sin((c + r) / 13 + seed * 2) * 0.8
      const bandRow = 80 - c * 0.2
      const nb = Math.exp(-(((r - bandRow) / 7) ** 2))
      const density = Math.max(0, (n + 1.1) / 3.4) * nb
      if (rand() < density * 0.9) {
        px.push({ c, r, fill: rand() < 0.8 ? brand(density > 0.45 ? 0.42 : 0.22) : ink(0.25) })
        continue
      }

      if (rand() < 0.018) {
        px.push({ c, r, fill: rand() < 0.15 ? brand(0.9) : cream(0.2 + rand() * 0.45) })
      }
    }
  }

  // Shooting star in the open sky under the roles.
  for (let i = 0; i < 10; i++) {
    px.push({ c: 140 - i, r: 27 + Math.floor(i / 2), fill: cream(Math.max(0.1, 0.85 - i * 0.08)) })
  }
  px.push({ c: 141, r: 26, fill: brand(1) })

  // Cursor last so it sits on top of everything.
  CURSOR.forEach((row, dr) => {
    ;[...row].forEach((ch, dc) => {
      if (ch === " ") return
      px.push({
        c: CURSOR_AT.c + dc,
        r: CURSOR_AT.r + dr,
        fill: ch === "#" ? STONE.bg : cream(1),
      })
    })
  })

  const rects = px
    .map((p) => `<rect x="${p.c * CELL}" y="${p.r * CELL}" width="${PIXEL}" height="${PIXEL}" fill="${p.fill}"/>`)
    .join("")
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${OG_W}" height="${OG_H}" viewBox="0 0 ${OG_W} ${OG_H}"><rect width="${OG_W}" height="${OG_H}" fill="${STONE.bg}"/>${rects}</svg>`
}
