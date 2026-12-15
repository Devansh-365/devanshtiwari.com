import { ContactActions } from "@/components/contact/contact-actions"
import { OFFERS } from "../cta"
import { Panel, PanelHeader, PanelTitle } from "../panel"

// The page's close: what I can do for you, and the two ways to start.
export function HomeContact() {
  return (
    <Panel id="contact">
      <PanelHeader>
        <PanelTitle icon="plane">Work with me</PanelTitle>
      </PanelHeader>

      {/* A centered close, like the end of a letter: one question, two ways to answer. */}
      <div className="flex flex-col items-center px-6 py-12 text-center">
        <p className="inline-flex items-center gap-2 rounded-full border border-line px-3 py-1 text-xs text-muted-foreground">
          <span className="relative inline-flex h-1.5 w-1.5">
            <span className="absolute inset-0 animate-ping rounded-full bg-success/60" />
            <span className="relative inline-block h-1.5 w-1.5 rounded-full bg-success" />
          </span>
          Open for freelance and consulting
        </p>

        <h3 className="mt-5 max-w-md text-balance text-2xl font-semibold tracking-tight">
          Need data from a site with no API, or AI built on top of it?
        </h3>
        <p className="mt-3 text-sm text-muted-foreground">
          Book a 15-minute call or send an email, whichever is easier.
        </p>

        <ContactActions size="md" source="cta" className="mt-6 justify-center" />

        <ul className="mt-8 flex flex-wrap justify-center gap-x-3 gap-y-1 font-mono sm:gap-x-2 text-xs text-muted-foreground">
          {OFFERS.map((offer, i) => (
            <li key={offer.title} className="flex items-center gap-2">
              {i > 0 && <span aria-hidden className="text-line max-sm:hidden">·</span>}
              <span title={offer.body}>{offer.title}</span>
            </li>
          ))}
        </ul>
      </div>
    </Panel>
  )
}
