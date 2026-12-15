"use client"

import { CalendarIcon, MailIcon } from "lucide-react"
import { siteConfig } from "@/lib/config"
import { trackBookCall, trackEmailClick } from "@/lib/analytics"
import { MagneticButton } from "@/components/effects/magnetic-button"
import { cn } from "@/lib/utils"

type ContactActionsProps = {
  size?: "sm" | "md"
  className?: string
  /** Analytics source; defaults to "contact-bar" (sm) or "cta" (md) */
  source?: string
  /** Text for the email button; defaults to "Email" (sm) or the full address (md) */
  emailLabel?: string
}

export function ContactActions({ size = "md", className, source, emailLabel }: ContactActionsProps) {
  const isSmall = size === "sm"
  const trackingSource = source ?? (isSmall ? "contact-bar" : "cta")

  return (
    <div className={cn("flex flex-wrap items-center gap-2", className)}>
      <MagneticButton>
        <a
          href={siteConfig.calUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackBookCall(trackingSource)}
          className={cn(
            "inline-flex shrink-0 cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-md bg-brand font-medium text-brand-foreground transition-opacity hover:opacity-90",
            isSmall ? "h-7 px-2.5 text-xs" : "h-9 gap-2 px-4 text-sm"
          )}
        >
          <CalendarIcon className={isSmall ? "h-3.5 w-3.5" : "h-4 w-4"} />
          {isSmall ? "Book a call" : "Book a 15-min call"}
        </a>
      </MagneticButton>

      <MagneticButton>
        <a
          href={`mailto:${siteConfig.email}`}
          onClick={() => trackEmailClick(trackingSource)}
          className={cn(
            "inline-flex shrink-0 cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-md border border-line font-medium text-muted-foreground transition-colors hover:border-brand/40 hover:text-brand",
            isSmall ? "h-7 px-2.5 text-xs" : "h-9 gap-2 px-4 text-sm"
          )}
        >
          <MailIcon className={isSmall ? "h-3.5 w-3.5" : "h-4 w-4"} />
          {emailLabel ?? (isSmall ? "Email" : siteConfig.email)}
        </a>
      </MagneticButton>
    </div>
  )
}
