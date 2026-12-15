"use client"

import { use, useEffect, useRef } from "react"
import { format } from "date-fns"
import { LoaderIcon, StarIcon } from "lucide-react"

import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import type { Activity } from "@/components/kibo-ui/contribution-graph"
import {
  ContributionGraph,
  ContributionGraphBlock,
  ContributionGraphCalendar,
  ContributionGraphFooter,
  ContributionGraphLegend,
  ContributionGraphTotalCount,
} from "@/components/kibo-ui/contribution-graph"

// Must match the graph's own label height (14px font + 8px margin) so the
// stars line up with the dots they replace.
const BLOCK = 10
const GAP = 3.6
const LABEL_HEIGHT = 22

export function GitHubContributionGraph({
  contributions,
}: {
  contributions: Promise<Activity[]>
}) {
  const data = use(contributions) || []

  // Dots fill in left to right the first time the graph is on screen.
  const graphRef = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const el = graphRef.current
    if (!el) return
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return
        el.setAttribute("data-in", "")
        io.disconnect()
      },
      { threshold: 0.3 }
    )
    io.observe(el)
    return () => io.disconnect()
  }, [data.length])

  // The three busiest days get a star instead of a dot.
  const stars = new Set(
    [...data]
      .filter((a) => a.count > 0)
      .sort((a, b) => b.count - a.count)
      .slice(0, 3)
      .map((a) => a.date)
  )

  if (data.length === 0) {
    return (
      <div className="flex h-40 w-full items-center justify-center">
        <p className="font-mono text-xs text-muted-foreground">
          Unable to load contributions. Check{" "}
          <a
            className="underline underline-offset-4"
            href="https://github.com/Devansh-365"
            target="_blank"
            rel="noopener"
          >
            GitHub
          </a>
          .
        </p>
      </div>
    )
  }

  return (
    <TooltipProvider>
      <div ref={graphRef} className="gh-graph">
        <ContributionGraph
          className="mx-auto py-2"
          data={data}
          blockSize={BLOCK}
          blockMargin={GAP}
          blockRadius={BLOCK / 2}
        >
          <ContributionGraphCalendar
            className="no-scrollbar px-6"
            title="GitHub Contributions"
          >
            {({ activity, dayIndex, weekIndex }) => (
              <Tooltip>
                <TooltipTrigger asChild>
                  {stars.has(activity.date) ? (
                    <StarIcon
                      x={(BLOCK + GAP) * weekIndex - 1}
                      y={LABEL_HEIGHT + (BLOCK + GAP) * dayIndex - 1}
                      width={BLOCK + 2}
                      height={BLOCK + 2}
                      strokeWidth={2.5}
                      className="cursor-default fill-foreground text-foreground"
                    />
                  ) : (
                    <ContributionGraphBlock
                      activity={activity}
                      dayIndex={dayIndex}
                      weekIndex={weekIndex}
                      className="[transform-box:fill-box] [transform-origin:center]"
                      style={
                        {
                          "--w": weekIndex,
                          "--d": dayIndex,
                        } as React.CSSProperties
                      }
                    />
                  )}
                </TooltipTrigger>
                <TooltipContent className="font-sans">
                  <p>
                    {activity.count} contribution
                    {activity.count !== 1 ? "s" : ""} on{" "}
                    {format(new Date(activity.date), "dd.MM.yyyy")}
                  </p>
                </TooltipContent>
              </Tooltip>
            )}
          </ContributionGraphCalendar>

          <ContributionGraphFooter className="px-6">
            <ContributionGraphTotalCount>
              {({ totalCount, year }) => (
                <div className="text-muted-foreground">
                  {totalCount.toLocaleString("en")} contributions in {year} on{" "}
                  <a
                    className="font-medium underline underline-offset-4"
                    href="https://github.com/Devansh-365"
                    target="_blank"
                    rel="noopener"
                  >
                    GitHub
                  </a>
                  .
                </div>
              )}
            </ContributionGraphTotalCount>

            <div className="flex items-center gap-3">
              <span className="inline-flex items-center gap-1 text-muted-foreground">
                <StarIcon
                  aria-hidden
                  className="h-3 w-3 fill-foreground text-foreground"
                />{" "}
                busiest days
              </span>
              <ContributionGraphLegend />
            </div>
          </ContributionGraphFooter>
        </ContributionGraph>
      </div>
    </TooltipProvider>
  )
}

export function GitHubContributionFallback() {
  return (
    <div className="flex h-40 w-full items-center justify-center">
      <LoaderIcon className="animate-spin text-muted-foreground" />
    </div>
  )
}
