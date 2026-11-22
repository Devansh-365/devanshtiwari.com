import Link from "next/link"
import { ArrowUpRightIcon } from "lucide-react"
import { Tag } from "@/components/ui/tag"
import { toneClass } from "@/lib/tones"
import { cn } from "@/lib/utils"
import type { WorkProject } from "../types/project"
import { getTechIconUrl } from "../data/tech-icons"

export function ProjectCardCompact({ project }: { project: WorkProject }) {
  return (
    <Link
      href={`/work/${project.slug}`}
      className={cn(
        toneClass(project.tone ?? "teal"),
        "group flex cursor-pointer items-start gap-4 p-4 transition-colors duration-200 hover:bg-tone-wash"
      )}
    >
      <div className="flex-1">
        <div className="flex items-center gap-1.5">
          <span aria-hidden className="h-1.5 w-1.5 shrink-0 rounded-full bg-tone" />
          <h3 className="font-medium leading-snug transition-colors group-hover:text-tone">
            {project.title}
          </h3>
          <ArrowUpRightIcon className="h-3.5 w-3.5 shrink-0 text-muted-foreground opacity-0 transition-all duration-300 group-hover:rotate-45 group-hover:opacity-100" />
        </div>

        <p className="mt-1 line-clamp-1 text-sm text-muted-foreground">
          {project.oneLiner}
        </p>

        <ul className="mt-2 flex flex-wrap gap-1">
          {project.tech.slice(0, 4).map((t) => {
            const iconUrl = getTechIconUrl(t)
            return (
              <li key={t} className="flex">
                <Tag className={`px-1.5 py-0 text-[10px]${iconUrl ? " gap-1" : ""}`}>
                  {iconUrl && (
                    <img
                      src={iconUrl}
                      alt=""
                      width={10}
                      height={10}
                      aria-hidden="true"
                      className="shrink-0 grayscale opacity-60 dark:invert dark:opacity-80"
                    />
                  )}
                  {t}
                </Tag>
              </li>
            )
          })}
        </ul>
      </div>

      <span className="shrink-0 font-mono text-[11px] text-muted-foreground max-sm:hidden">
        {project.period}
      </span>
    </Link>
  )
}
