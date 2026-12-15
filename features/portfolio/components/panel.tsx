import Link from "next/link"
import { Doodle, type DoodleName } from "@/components/icons/doodle"
import { cn } from "@/lib/utils"

// One section frame for the whole page: an empty dashed gap, then a tinted
// title bar, then content on a 24px edge. Every section uses it, so the page
// reads as one column of the same rhythm.
function Panel({ className, children, ...props }: React.ComponentProps<"section">) {
  return (
    <section data-slot="panel" className={cn("border-x border-line", className)} {...props}>
      <div aria-hidden className="h-8" />
      {children}
    </section>
  )
}

function PanelHeader({ className, ...props }: React.ComponentProps<"header">) {
  return (
    <header
      data-slot="panel-header"
      data-doodle-trigger
      className={cn("border-y border-line bg-foreground/[0.03] px-6 py-2", className)}
      {...props}
    />
  )
}

function PanelTitle({
  className,
  variant = "sans",
  icon,
  children,
  ...props
}: React.ComponentProps<"h2"> & { variant?: "sans" | "serif"; icon?: DoodleName }) {
  return (
    <h2
      data-slot="panel-title"
      className={cn(
        variant === "serif"
          ? "-my-1 font-serif text-[26px] font-normal italic leading-9"
          : "text-xl font-semibold leading-[30px] tracking-tight",
        icon && "flex items-center gap-2.5",
        className
      )}
      {...props}
    >
      {icon && <Doodle name={icon} className="h-[26px] w-[26px] text-foreground/80" />}
      {children}
    </h2>
  )
}

function PanelTitleSup({ className, ...props }: React.ComponentProps<"sup">) {
  return (
    <sup
      className={cn("-top-[0.6em] ml-1 font-mono text-xs font-normal tracking-normal text-muted-foreground", className)}
      {...props}
    />
  )
}

function PanelDescription({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="panel-description"
      className={cn("py-4 text-sm text-balance text-muted-foreground", className)}
      {...props}
    />
  )
}

function PanelContent({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="panel-body" className={cn("px-6 py-4", className)} {...props} />
}

// Centered "see more" row that closes a section.
function PanelFooterLink({
  className,
  children,
  ...props
}: React.ComponentProps<typeof Link>) {
  return (
    <Link
      className={cn(
        "group flex cursor-pointer items-center justify-center gap-1.5 border-t border-line py-3 text-sm text-muted-foreground transition-colors duration-200 hover:text-foreground",
        className
      )}
      {...props}
    >
      {children}
    </Link>
  )
}

export {
  Panel,
  PanelContent,
  PanelDescription,
  PanelFooterLink,
  PanelHeader,
  PanelTitle,
  PanelTitleSup,
}
