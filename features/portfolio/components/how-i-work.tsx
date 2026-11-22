import { DatabaseIcon, RocketIcon, GaugeIcon } from "lucide-react"
import { cn } from "@/lib/utils"
import { toneClass, type Tone } from "@/lib/tones"
import { Panel, PanelHeader, PanelTitle } from "./panel"

// Public numbers are rounded down with a "+"; never exact counts.
const STEPS: Array<{
  icon: typeof DatabaseIcon
  tone: Tone
  number: string
  title: string
  proof: string
  metric: string
  metricLabel: string
}> = [
  {
    icon: DatabaseIcon,
    tone: "sage",
    number: "01",
    title: "Start with the data",
    proof: "An AI feature is only as good as what it reads. I build the pipeline first, on the same system that runs my scrapers 60k+ times a month.",
    metric: "99%+",
    metricLabel: "runs succeed",
  },
  {
    icon: RocketIcon,
    tone: "ochre",
    number: "02",
    title: "Ship in weeks, not months",
    proof: "Nateeq AI went from infrastructure to a production platform in 6 weeks. A 25-module platform for OSIT took 4.",
    metric: "6",
    metricLabel: "weeks to production",
  },
  {
    icon: GaugeIcon,
    tone: "teal",
    number: "03",
    title: "Keep it running and cheap",
    proof: "Failures reach my phone within minutes, and an AI agent drafts the fix for me to approve. On Metis, cost per session fell from $0.25 to $0.06.",
    metric: "76%",
    metricLabel: "lower LLM cost",
  },
]

export function HowIWork() {
  return (
    <Panel id="process">
      <PanelHeader>
        <PanelTitle>
          How I <em className="italic">work</em>
        </PanelTitle>
      </PanelHeader>

      <div className="grid grid-cols-1 sm:grid-cols-3">
        {STEPS.map((step, i) => {
          const Icon = step.icon
          return (
            <div
              key={step.number}
              className={cn(
                toneClass(step.tone),
                "group relative flex flex-col p-4 pb-5 transition-colors duration-200 ease-out hover:bg-tone/[0.05] sm:pb-4",
                i < STEPS.length - 1 && "screen-line-bottom sm:border-r sm:border-line"
              )}
            >
              {/* Tone rule that draws in from the left on hover. */}
              <span
                aria-hidden
                className="absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-tone transition-transform duration-300 ease-out-strong group-hover:scale-x-100"
              />
              {/* Top row: Icon + Number + Metric (metric inline on mobile) */}
              <div className="mb-3 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-tone/25 bg-tone/10 text-tone transition-transform duration-200 ease-out-strong group-hover:-rotate-6">
                    <Icon className="h-4 w-4" />
                  </div>
                  <span className="font-mono text-xs text-muted-foreground">
                    {step.number}
                  </span>
                </div>

                {/* Metric — inline on mobile, hidden on desktop (shown below instead) */}
                <div className="flex items-baseline gap-1 sm:hidden">
                  <span className="font-serif text-3xl leading-none text-tone">
                    {step.metric}
                  </span>
                  <span className="font-mono text-[10px] text-muted-foreground">
                    {step.metricLabel}
                  </span>
                </div>
              </div>

              {/* Title */}
              <h3 className="font-semibold leading-snug">{step.title}</h3>

              {/* Proof */}
              <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground text-pretty">
                {step.proof}
              </p>

              {/* Metric callout — desktop only */}
              <div className="mt-4 hidden border-t border-line pt-3 sm:block">
                <span className="font-serif text-4xl leading-none text-tone">
                  {step.metric}
                </span>
                <span className="ml-1.5 font-mono text-xs text-muted-foreground">
                  {step.metricLabel}
                </span>
              </div>
            </div>
          )
        })}
      </div>
    </Panel>
  )
}
