"use client"

import Image from "next/image"
import { ArrowUpRightIcon, AsteriskIcon } from "lucide-react"
import { USER } from "@/features/portfolio/data/user"
import { TextFlip } from "@/components/effects/text-flip"
import { LiveClock } from "@/components/effects/live-clock"
import { ContactActions } from "@/components/contact/contact-actions"
import { SOCIAL_LINKS } from "@/features/portfolio/data/social-links"
import { SocialIcon } from "./social-icons"

// Stagger index for the entrance keyframes in globals.css (.mask-word, .rise-in).
function at(i: number) {
  return { "--i": i } as React.CSSProperties
}

export function ProfileHeader() {
  return (
    <div className="screen-line-bottom relative border-x border-line">
      <div className="flex items-start justify-between gap-4 px-4 py-8 sm:px-6 sm:py-10 md:py-12">
        <div className="flex min-w-0 flex-1 flex-col gap-5 md:gap-6">
          {/* pr-20 keeps the name clear of the floating avatar below md */}
          <h1 className="pr-20 font-serif text-6xl font-normal leading-[0.9] tracking-[-0.02em] md:pr-0 md:text-8xl">
            <span className="mask-word" style={at(0)}>
              <span>{USER.firstName}</span>
            </span>{" "}
            <span className="mask-word" style={at(1)}>
              <span>
                <em className="italic text-brand">{USER.lastName}</em>
              </span>
            </span>
            <span className="sr-only">
              {" "}
              — AI Product Engineer, freelance and consulting
            </span>
          </h1>

          <div className="rise-in flex items-center gap-2" style={at(0)}>
            <AsteriskIcon aria-hidden className="spin-slow h-4 w-4 shrink-0 text-brand md:h-5 md:w-5" />
            <div className="h-6 md:h-7">
              <TextFlip
                texts={USER.flipSentences}
                interval={2.5}
                className="text-base text-muted-foreground md:text-lg"
              />
            </div>
          </div>

          <p className="rise-in -mt-2 max-w-[44ch] text-[15px] leading-relaxed text-foreground/80 text-pretty md:-mt-3 md:text-base" style={at(1)}>
            {USER.valueLine}
          </p>

          {/* Proof right under the claim: public numbers, linked to where they live. */}
          <a
            href={USER.proof.href}
            target="_blank"
            rel="noopener noreferrer"
            className="rise-in group -mt-2 inline-flex w-fit cursor-pointer flex-wrap items-baseline gap-x-3 gap-y-1 text-sm text-muted-foreground sm:gap-x-2 md:-mt-3"
            style={at(1)}
          >
            {USER.proof.items.map((item, i) => (
              <span key={item.label} className="inline-flex items-baseline gap-x-2">
                {/* Dividers would start a wrapped line on phones, so spacing does the job there. */}
                {i > 0 && <span aria-hidden className="text-line max-sm:hidden">/</span>}
                <span>
                  <span className="font-medium tabular-nums text-foreground">{item.value}</span>{" "}
                  {item.label}
                </span>
              </span>
            ))}
            <span className="inline-flex items-center gap-0.5 underline decoration-line underline-offset-4 transition-colors duration-200 group-hover:text-brand group-hover:decoration-brand/60">
              {USER.proof.label}
              <ArrowUpRightIcon aria-hidden className="h-3.5 w-3.5" />
            </span>
          </a>

          {/* The page's first decision point: talk now, or keep reading. */}
          <div className="rise-in flex flex-wrap items-center gap-x-3 gap-y-3" style={at(2)}>
            <ContactActions size="md" source="hero" emailLabel="Email me" className="flex-wrap" />
            <span aria-hidden className="h-5 w-px bg-line max-sm:hidden" />
            <ul className="flex items-center gap-1" aria-label="Elsewhere">
              {SOCIAL_LINKS.filter((link) => link.icon !== "mail").map((link) => (
                <li key={link.icon}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={link.title}
                    title={link.title}
                    className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-md text-muted-foreground transition-colors duration-200 ease-out hover:bg-accent hover:text-foreground"
                  >
                    <SocialIcon name={link.icon} className="h-4 w-4" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div
            className="rise-in flex flex-wrap items-center gap-x-3 gap-y-2 font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground md:text-[11px]"
            style={at(3)}
          >
            <span>{USER.address}</span>
            <Divider />
            <LiveClock />
            <Divider />
            <span className="inline-flex items-center gap-1.5 text-foreground/80">
              <span className="relative inline-flex h-1.5 w-1.5">
                <span className="absolute inset-0 animate-ping rounded-full bg-success/60" />
                <span className="relative inline-block h-1.5 w-1.5 rounded-full bg-success" />
              </span>
              Open for freelance
            </span>
          </div>
        </div>

        <div className="rise-in absolute right-4 top-8 shrink-0 sm:right-6 sm:top-10 md:static" style={at(0)}>
          <Image
            className="h-16 w-16 select-none rounded-full ring-1 ring-border ring-offset-2 ring-offset-background grayscale transition-[filter,box-shadow] duration-500 ease-out-strong hover:ring-brand/60 hover:grayscale-0 md:h-24 md:w-24"
            alt="Devansh Tiwari"
            src={USER.avatar}
            width={96}
            height={96}
            priority
          />
        </div>
      </div>
    </div>
  )
}

function Divider() {
  return <span aria-hidden className="text-line">/</span>
}
