import { Doodle, type DoodleName } from "@/components/icons/doodle"

// The top of an inner page (Work, Blog): drawn icon, title, one line of context.
// Sits right under the pixel sky, on the same 24px edge as every section.
export function PageIntro({
  icon,
  title,
  description,
  children,
}: {
  icon: DoodleName
  title: string
  description: string
  children?: React.ReactNode
}) {
  return (
    <header data-doodle-trigger className="relative -mt-3 px-6 pb-2">
      <h1 className="flex items-center gap-3 text-3xl font-semibold tracking-tight">
        <Doodle name={icon} className="h-8 w-8 text-foreground/80" />
        {title}
      </h1>
      <p className="mt-2 max-w-[60ch] text-sm leading-6 text-muted-foreground text-pretty">{description}</p>
      {children}
    </header>
  )
}
