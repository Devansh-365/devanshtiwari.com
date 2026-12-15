import { ContactActions } from "@/components/contact/contact-actions"
import { Panel, PanelHeader, PanelTitle } from "./panel"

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
export const OFFERS = [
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

// The close of a post or case study: the same "Work with me" finale as the
// homepage. A post can swap the pitch through `cta` front matter.
export function CTA({ className, heading, body, action, source, showOffers = false }: CTAProps) {
  const isExternal = action && /^https?:\/\//.test(action.href)
  const bodyText = body ?? "Book a 15-minute call or send an email, whichever is easier."

  return (
    <Panel id="contact" className={className}>
      <PanelHeader>
        <PanelTitle icon="plane">Work with me</PanelTitle>
      </PanelHeader>

      <div className="flex flex-col items-center px-6 py-12 text-center">
        <p className="inline-flex items-center gap-2 rounded-full border border-line px-3 py-1 text-xs text-muted-foreground">
          <span className="relative inline-flex h-1.5 w-1.5">
            <span className="absolute inset-0 animate-ping rounded-full bg-success/60" />
            <span className="relative inline-block h-1.5 w-1.5 rounded-full bg-success" />
          </span>
          Open for freelance and consulting
        </p>

        <h2 className="mt-5 max-w-md text-balance text-2xl font-semibold tracking-tight">
          {heading ?? "Need data from a site with no API, or AI built on top of it?"}
        </h2>
        {bodyText && <p className="mt-3 max-w-md text-sm text-muted-foreground text-balance">{bodyText}</p>}

        {action ? (
          <a
            href={action.href}
            {...(isExternal ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            className="mt-6 inline-flex h-10 cursor-pointer items-center rounded-md bg-brand px-4 text-sm font-medium text-brand-foreground transition-[opacity,transform] duration-150 hover:opacity-90 active:scale-[0.97]"
          >
            {action.label}
          </a>
        ) : (
          <ContactActions size="md" source={source} className="mt-6 justify-center" />
        )}

        {showOffers && (
          <ul className="mt-8 flex flex-wrap justify-center gap-x-2 gap-y-1 font-mono text-xs text-muted-foreground">
            {OFFERS.map((offer, i) => (
              <li key={offer.title} className="flex items-center gap-2">
                {i > 0 && <span aria-hidden className="text-line max-sm:hidden">·</span>}
                <span title={offer.body}>{offer.title}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </Panel>
  )
}
