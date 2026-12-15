"use client"

import { useEffect, useState } from "react"

// What I'm probably doing right now, by the hour in India. Rendered after
// mount so the server's clock never disagrees with the visitor's.
const STATUS: Array<{ until: number; awake: boolean; text: string }> = [
  { until: 7, awake: false, text: "Asleep in India. I'll reply in the morning." },
  { until: 10, awake: true, text: "Having chai, then straight to work." },
  { until: 19, awake: true, text: "At my desk, probably shipping something." },
  { until: 23, awake: true, text: "Probably fixing a scraper." },
  { until: 24, awake: true, text: "Late night build session." },
]

function statusFor(date: Date) {
  const hour = Number(
    new Intl.DateTimeFormat("en-GB", {
      hour: "numeric",
      hourCycle: "h23",
      timeZone: "Asia/Kolkata",
    }).format(date)
  )
  return STATUS.find((s) => hour < s.until) ?? STATUS[0]
}

export function FooterStatus() {
  const [status, setStatus] = useState<(typeof STATUS)[number] | null>(null)

  useEffect(() => {
    setStatus(statusFor(new Date()))
    const id = setInterval(() => setStatus(statusFor(new Date())), 60_000)
    return () => clearInterval(id)
  }, [])

  return (
    <p className="flex min-h-6 items-center gap-2 text-sm text-muted-foreground">
      {status && (
        <>
          <span
            aria-hidden
            className={status.awake ? "h-2 w-2 rounded-full bg-success" : "h-2 w-2 rounded-full bg-muted-foreground/40"}
          />
          {status.text}
        </>
      )}
    </p>
  )
}
