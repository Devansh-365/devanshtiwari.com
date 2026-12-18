import Image from "next/image"
import { ArrowUpRightIcon, MapPinIcon } from "lucide-react"
import { USER } from "@/features/portfolio/data/user"
import { ContactActions } from "@/components/contact/contact-actions"
import { PixelSky } from "@/components/effects/pixel-space"

// Stagger index for the entrance keyframes in globals.css (.rise-in).
function at(i: number) {
  return { "--i": i } as React.CSSProperties
}

// Small, quiet hero: who, what, one line of proof, two ways to reach me.
// The pixel band sits under the floating nav, like a banner.
export function ProfileHeader() {
  return (
    <div className="relative">
      <PixelSky className="h-32 sm:h-36" />

      <div className="relative -mt-4 space-y-4 px-6 pb-8">
        <div className="rise-in flex flex-wrap items-center gap-x-3 gap-y-2" style={at(0)}>
          <Image
            className="h-9 w-9 select-none rounded-full ring-1 ring-line grayscale transition-[filter] duration-500 ease-out-strong hover:grayscale-0"
            alt=""
            src={USER.avatar}
            width={72}
            height={72}
            priority
          />
          <h1 className="font-serif text-[28px] font-normal leading-none">
            {USER.displayName}
            <span className="sr-only">, AI Product Engineer, freelance and consulting</span>
          </h1>
          <span aria-hidden data-symbiote-glyph className="wave-hand -ml-1 cursor-default text-2xl leading-none">
            👋
          </span>
          <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-line" />
          <span className="inline-flex items-center gap-1.5 text-sm text-muted-foreground">
            <MapPinIcon aria-hidden className="h-3.5 w-3.5" />
            {USER.address}
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-success/30 bg-success/10 px-2 py-0.5 text-xs text-foreground/80">
            <span className="relative inline-flex h-1.5 w-1.5">
              <span className="absolute inset-0 animate-ping rounded-full bg-success/60" />
              <span className="relative inline-block h-1.5 w-1.5 rounded-full bg-success" />
            </span>
            Open for freelance
          </span>
        </div>

        <div className="rise-in space-y-1.5" style={at(1)}>
          <p className="text-lg font-semibold leading-snug tracking-tight text-balance">
            I build AI products and the web data pipelines they run on.
          </p>
          <p className="max-w-[64ch] text-sm leading-6 text-muted-foreground text-pretty">
            Most days I&apos;m shipping scrapers for GetAScraper, adding AI features for clients,
            and keeping both running long after launch.
          </p>
        </div>

        {/* Public numbers, linked to where they live. */}
        <a
          href={USER.proof.href}
          target="_blank"
          rel="noopener noreferrer"
          className="rise-in group flex w-fit cursor-pointer flex-wrap items-center gap-x-2 gap-y-1 font-mono text-xs text-muted-foreground"
          style={at(2)}
        >
          {USER.proof.items.map((item, i) => (
            <span key={item.label} className="inline-flex items-center gap-x-2">
              {i > 0 && <span aria-hidden className="text-line max-sm:hidden">·</span>}
              <span>
                <span className="text-foreground">{item.value}</span> {item.label}
              </span>
            </span>
          ))}
          <span className="inline-flex items-center gap-0.5 underline decoration-line underline-offset-4 transition-colors duration-200 group-hover:text-brand group-hover:decoration-brand/60">
            {USER.proof.label}
            <ArrowUpRightIcon aria-hidden className="h-3 w-3" />
          </span>
        </a>

        <div className="rise-in pt-1" style={at(3)}>
          <ContactActions size="sm" source="hero" emailLabel="Email me" className="flex-wrap" />
        </div>
      </div>
    </div>
  )
}
