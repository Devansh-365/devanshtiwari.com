"use client"

import { useState } from "react"
import { ChevronDownIcon } from "lucide-react"
import { Markdown } from "@/components/content/markdown"
import { cn } from "@/lib/utils"
import { EXPERIENCES } from "../../data/experiences"
import { Panel, PanelHeader, PanelTitle } from "../panel"

const MAX_VISIBLE = 4

// "04.2024" -> "2024". Years only, same as the project list.
function year(value: string) {
  return value.match(/\d{4}/)?.[0] ?? value
}

type Row = {
  key: string
  company: string
  companyWebsite?: string
  title: string
  period: string
  detail?: string
  description?: string
  skills?: string[]
}

const ROWS: Row[] = EXPERIENCES.flatMap((e) =>
  e.positions.map((p) => {
    const from = year(p.employmentPeriod.start)
    const to = p.employmentPeriod.end ? year(p.employmentPeriod.end) : "Now"
    return {
      key: `${e.id}-${p.id}`,
      company: e.companyName,
      companyWebsite: e.companyWebsite,
      title: p.title,
      period: from === to ? from : `${from} – ${to}`,
      detail: p.periodLabel ?? p.employmentType,
      description: p.description,
      skills: p.skills,
    }
  })
)

// One line per role, like the work list: years, role, company. Click a row
// to read what the role involved.
export function Experiences() {
  const [showAll, setShowAll] = useState(false)
  const [open, setOpen] = useState<string | null>(null)
  const visible = showAll ? ROWS : ROWS.slice(0, MAX_VISIBLE)

  return (
    <Panel id="experience">
      <PanelHeader>
        <PanelTitle icon="path">Experience</PanelTitle>
      </PanelHeader>

      <ul className="px-6 py-3">
        {visible.map((row) => {
          const isOpen = open === row.key
          const expandable = Boolean(row.description)
          return (
            <li key={row.key}>
              <button
                type="button"
                disabled={!expandable}
                aria-expanded={expandable ? isOpen : undefined}
                onClick={() => setOpen(isOpen ? null : row.key)}
                className="hover-card group -mx-3 grid w-[calc(100%+1.5rem)] cursor-pointer grid-cols-[92px_1fr_auto] items-baseline gap-3 rounded-md px-3 py-3 text-left disabled:cursor-default sm:grid-cols-[112px_1fr_auto]"
              >
                <span className="font-mono text-xs tabular-nums text-muted-foreground">{row.period}</span>
                <span className="min-w-0 text-sm">
                  <span className="font-medium transition-colors duration-200 group-hover:text-brand">
                    {row.title}
                  </span>
                  <span className="text-muted-foreground"> at {row.company}</span>
                </span>
                {expandable && (
                  <ChevronDownIcon
                    aria-hidden
                    className={cn(
                      "h-3.5 w-3.5 translate-y-0.5 text-muted-foreground/60 transition-transform duration-200 ease-out-strong group-hover:text-brand",
                      isOpen && "rotate-180"
                    )}
                  />
                )}
              </button>

              {isOpen && (
                <div className="pb-4 pl-[104px] pr-6 text-sm leading-6 text-muted-foreground sm:pl-[124px]">
                  {row.detail && <p className="font-mono text-xs">{row.detail}</p>}
                  {row.description && (
                    <div className="mt-1.5 text-pretty [&_p]:m-0">
                      <Markdown>{row.description}</Markdown>
                    </div>
                  )}
                  {row.skills && row.skills.length > 0 && (
                    <p className="mt-2 font-mono text-xs">{row.skills.join(" · ")}</p>
                  )}
                </div>
              )}
            </li>
          )
        })}
      </ul>

      {ROWS.length > MAX_VISIBLE && (
        <button
          type="button"
          onClick={() => setShowAll((v) => !v)}
          className="flex w-full cursor-pointer items-center justify-center gap-1.5 border-t border-line py-3 text-sm text-muted-foreground transition-colors duration-200 hover:text-foreground"
        >
          {showAll ? "Show less" : `Show ${ROWS.length - MAX_VISIBLE} more`}
          <ChevronDownIcon className={cn("h-3.5 w-3.5 transition-transform", showAll && "rotate-180")} />
        </button>
      )}
    </Panel>
  )
}
