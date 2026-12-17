"use client"

import { useState } from "react"
import { ArrowUpRightIcon, CheckIcon, CopyIcon } from "lucide-react"

import { Doodle, type DoodleName } from "@/components/icons/doodle"
import { copyText } from "@/lib/copy"
import { cn } from "@/lib/utils"
import type { AgentSkill } from "../types/skill"

// A drawn mark per skill so each tile reads as its own tool. New skills fall back to the cog.
const ICONS: Record<string, DoodleName> = {
  "chrome-web-store-publish": "parcel",
  "directory-submissions": "plane",
  humanizer: "pencil",
  "peerlist-launch": "rocket",
}

// SKILL.md descriptions are written for agents ("Use this whenever..."), so
// the page shows only the first sentence, which is the human summary.
function summary(text: string) {
  return text.match(/^.+?[.!?](?=\s|$)/)?.[0] ?? text
}

export function SkillCard({ skill, className }: { skill: AgentSkill; className?: string }) {
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    await copyText(skill.installCommand)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <article data-doodle-trigger className={cn("hover-card group flex min-w-0 flex-col p-6", className)}>
      <div className="flex items-start justify-between gap-3">
        <span className="flex h-11 w-11 items-center justify-center rounded-lg border border-line bg-foreground/[0.03] text-foreground/80 transition-colors duration-200 group-hover:text-brand">
          <Doodle name={ICONS[skill.slug] ?? "cog"} className="h-7 w-7" />
        </span>
        <ArrowUpRightIcon
          aria-hidden
          className="h-4 w-4 text-muted-foreground/50 transition-[transform,color] duration-200 ease-out-strong group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand"
        />
      </div>

      <h3 className="mt-4 text-base font-semibold tracking-tight transition-colors duration-200 group-hover:text-brand">
        {/* Stretched link: the whole tile opens the source, the copy chip sits above it. */}
        <a
          href={skill.sourceUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="after:absolute after:inset-0 after:content-['']"
        >
          {skill.name}
        </a>
      </h3>
      <p className="mt-1.5 flex-1 text-sm leading-6 text-muted-foreground text-pretty">
        {summary(skill.description)}
      </p>

      <button
        onClick={handleCopy}
        title={skill.installCommand}
        aria-label={`Copy install command for ${skill.name}`}
        className="relative z-10 mt-5 flex w-full cursor-pointer items-center justify-between gap-2 rounded-md border border-line bg-background px-3 py-2 font-mono text-xs text-muted-foreground transition-[color,border-color,transform] duration-200 hover:border-foreground/20 hover:text-foreground active:scale-[0.98]"
      >
        <span className="truncate">
          <span className="select-none text-brand">$ </span>
          {copied ? "Copied to clipboard" : `--skill ${skill.slug}`}
        </span>
        {copied ? (
          <CheckIcon className="h-3.5 w-3.5 shrink-0 text-success" />
        ) : (
          <CopyIcon className="h-3.5 w-3.5 shrink-0" />
        )}
      </button>
    </article>
  )
}
