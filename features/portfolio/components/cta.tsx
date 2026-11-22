import { ContactActions } from "@/components/contact/contact-actions"
import { cn } from "@/lib/utils"
import { Panel } from "./panel"

type CTAProps = {
  className?: string
  /** Override the headline (plain text); defaults to the site-wide pitch */
  heading?: string
  /** Override the line under the headline */
  body?: string
  /** A single custom action instead of the book-a-call + email pair */
  action?: { label: string; href: string }
  /** Analytics source for the default actions */
  source?: string
  /** Show the three ways to work together (homepage only; posts stay compact) */
  showOffers?: boolean
}

// Three ways to hire, each backed by proof elsewhere on the page.
const OFFERS = [
  {
    title: "Custom data feeds",
    body: "A site with no API, delivered as a clean, scheduled feed to your Sheets, CRM, API or n8n.",
  },
  {
    title: "AI on your data",
    body: "Agents, chat, RAG and MCP servers built on that data, with the LLM bill kept in check.",
  },
  {
    title: "After launch",
    body: "I stay on to watch every run, catch failures within minutes and review each fix before it ships.",
  },
]

export function CTA({ className, heading, body, action, source, showOffers = false }: CTAProps) {
  const isExternal = action && /^https?:\/\//.test(action.href)
  const bodyText = body ?? "I take on freelance builds and consulting. Book a 15-minute call or send an email."

  return (
    // Flat brand-tinted surface instead of a glow: one solid color moment
    // at the end of the page, carrying the single filled action.
    <Panel id="contact" className={cn("bg-brand/[0.06] before:content-none", className)}>
      <div className="p-6 text-center sm:p-10">
        <div className="flex items-center justify-center gap-2">
          <span className="relative flex h-2.5 w-2.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-success opacity-50" />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-success" />
          </span>
          <p className="font-mono text-xs font-medium uppercase tracking-wider text-muted-foreground">
            Available for freelance and consulting
          </p>
        </div>

        <h2 className="mt-4 font-serif text-4xl font-normal leading-[1.05] tracking-[-0.01em] text-balance sm:text-5xl">
          {heading ?? (
            <>
              Have an AI product to <em className="italic text-brand">ship</em>?
            </>
          )}
        </h2>

        {bodyText && (
          <p className="mx-auto mt-2 max-w-md font-mono text-sm text-muted-foreground text-balance">{bodyText}</p>
        )}

        {showOffers && (
          <ul className="mx-auto mt-8 grid max-w-3xl divide-y divide-line border-y border-line text-left sm:grid-cols-3 sm:divide-x sm:divide-y-0">
            {OFFERS.map((offer, i) => (
              <li key={offer.title} className="px-1 py-4 sm:px-4">
                <p className="flex items-baseline gap-2">
                  <span className="font-mono text-xs text-muted-foreground">0{i + 1}</span>
                  <span className="font-medium text-foreground">{offer.title}</span>
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground text-pretty">{offer.body}</p>
              </li>
            ))}
          </ul>
        )}

        {action ? (
          <a
            href={action.href}
            {...(isExternal ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            className="mt-6 inline-flex h-9 cursor-pointer items-center rounded-md bg-brand px-4 font-mono text-sm font-medium text-brand-foreground transition-opacity hover:opacity-90"
          >
            {action.label}
          </a>
        ) : (
          <ContactActions
            size="md"
            source={source}
            className="mt-6 flex-col justify-center sm:flex-row"
          />
        )}
      </div>
    </Panel>
  )
}
