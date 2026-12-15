import { Doodle, type DoodleName } from "@/components/icons/doodle"
import { cn } from "@/lib/utils"
import { Panel, PanelHeader, PanelTitle } from "./panel"

// Public numbers are rounded down with a "+"; never exact counts.
const STEPS: Array<{
  icon: DoodleName
  title: string
  proof: string
  metric: string
}> = [
  {
    icon: "data",
    title: "Start with the data",
    proof: "An AI feature is only as good as what it reads. I build the pipeline first, on the same system that runs my scrapers 60k+ times a month.",
    metric: "99%+ runs succeed",
  },
  {
    icon: "rocket",
    title: "Ship in weeks, not months",
    proof: "Nateeq AI went from infrastructure to a production platform in 6 weeks. A 25-module platform for OSIT took 4.",
    metric: "6 weeks to production",
  },
  {
    icon: "gauge",
    title: "Keep it running and cheap",
    proof: "Failures reach my phone within minutes, and an AI agent drafts the fix for me to approve. On Metis, cost per session fell from $0.25 to $0.06.",
    metric: "76% lower LLM cost",
  },
]

export function HowIWork() {
  return (
    <Panel id="process">
      <PanelHeader>
        <PanelTitle icon="cog">How I work</PanelTitle>
      </PanelHeader>

      <ol>
        {STEPS.map((step, i) => (
          <li
            key={step.title}
            data-doodle-trigger
            className={cn(
              "hover-card group flex gap-3 px-6 py-4",
              i > 0 && "border-t border-line"
            )}
          >
            <span
              aria-hidden
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-line bg-background text-foreground/75 transition-colors duration-200 group-hover:border-brand/40"
            >
              <Doodle name={step.icon} delay={i * 150} className="h-6 w-6" />
            </span>
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                <h3 className="text-sm font-medium transition-colors duration-200 group-hover:text-brand">{step.title}</h3>
                <span className="rounded-full border border-line px-2 py-px font-mono text-xs text-muted-foreground">
                  {step.metric}
                </span>
              </div>
              <p className="mt-1 text-sm leading-6 text-muted-foreground text-pretty">{step.proof}</p>
            </div>
          </li>
        ))}
      </ol>
    </Panel>
  )
}
