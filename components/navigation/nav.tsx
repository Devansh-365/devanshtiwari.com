"use client"

import type { ComponentProps } from "react"
import Link from "next/link"

import type { NavItem } from "@/types/nav"
import { cn } from "@/lib/utils"

export function Nav({
  items,
  activeId,
  className,
  exactMatch = false,
}: {
  items: NavItem[]
  activeId?: string
  className?: string
  exactMatch?: boolean
}) {
  return (
    <nav className={cn("relative flex items-center gap-1.5", className)}>
      {items.map(({ title, href, className }) => {
        const active = exactMatch
          ? activeId === href
          : activeId === href ||
            (href === "/"
              ? ["/", "/index"].includes(activeId || "")
              : activeId?.startsWith(href))

        return (
          <NavLink key={href} className={className} href={href} active={!!active}>
            {title}
          </NavLink>
        )
      })}
    </nav>
  )
}

function NavLink({
  className,
  active,
  children,
  ...props
}: ComponentProps<typeof Link> & { active: boolean }) {
  return (
    <Link
      data-active={active}
      aria-current={active ? "page" : undefined}
      className={cn(
        "relative flex h-8 items-center rounded-full border border-line bg-background/85 px-3 text-[13px] font-medium text-muted-foreground backdrop-blur transition-colors duration-200 hover:text-foreground",
        active && "border-brand/40 bg-brand/15 text-brand hover:text-brand",
        className
      )}
      {...props}
    >
      {children}
    </Link>
  )
}
