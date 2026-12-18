import { readFile } from "node:fs/promises"
import { join } from "node:path"

import { ImageResponse } from "next/og"

import { buildSpaceScene, OG_H, OG_W } from "@/lib/og-space-scene"

export const alt = "Devansh Tiwari, AI and web data engineer"
export const size = { width: OG_W, height: OG_H }
export const contentType = "image/png"

// No counts here: scraper and run numbers change, and this image is built once.
const PROOF = [
  "builds AI products",
  "and the web data pipelines they run on",
  "open for freelance and consulting",
]

const ROLES = ["AI", "Web Data", "Products"]

const CREAM = "#ebe8e1"
const MUTED = "#a39f96"
const BRAND = "#d6cfc2"

export default async function Image() {
  const dir = join(process.cwd(), "assets/og")
  const [serif, regular] = await Promise.all([
    readFile(join(dir, "instrument-serif.ttf")),
    readFile(join(dir, "geist-400.ttf")),
  ])
  const scene = `data:image/svg+xml;base64,${Buffer.from(buildSpaceScene()).toString("base64")}`

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          position: "relative",
          color: CREAM,
          fontFamily: "Geist",
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={scene} width={OG_W} height={OG_H} alt="" style={{ position: "absolute", inset: 0 }} />

        <div style={{ position: "absolute", top: 46, left: 60, display: "flex", flexDirection: "column" }}>
          <div style={{ fontFamily: "Instrument Serif", fontSize: 76, lineHeight: 1, letterSpacing: "-0.01em" }}>
            Devansh Tiwari
          </div>
          <div style={{ display: "flex", flexDirection: "column", marginTop: 26, gap: 12 }}>
            {PROOF.map((line) => (
              <div key={line} style={{ fontSize: 26, color: MUTED }}>
                {line}
              </div>
            ))}
          </div>
        </div>

        <div
          style={{
            position: "absolute",
            top: 52,
            right: 60,
            display: "flex",
            alignItems: "center",
            fontFamily: "Instrument Serif",
            fontSize: 54,
            lineHeight: 1,
          }}
        >
          {ROLES.map((role, i) => (
            <div key={role} style={{ display: "flex", alignItems: "center" }}>
              {i > 0 && (
                // pixel separator on the 6px grid instead of a pipe
                <div style={{ width: 5, height: 5, background: BRAND, margin: "6px 20px 0" }} />
              )}
              <span>{role}</span>
            </div>
          ))}
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Instrument Serif", data: serif, weight: 400, style: "normal" },
        { name: "Geist", data: regular, weight: 400, style: "normal" },
      ],
    }
  )
}
