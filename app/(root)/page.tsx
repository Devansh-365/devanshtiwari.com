import { Metadata } from "next"
import dynamic from "next/dynamic"
import { ProfileHeader } from "@/features/portfolio/components/profile-header"
import { WorkPreview } from "@/features/portfolio/components/work-preview"
import { ScrollReveal } from "@/components/effects/scroll-reveal"
import { cn } from "@/lib/utils"

// Below-the-fold sections — code-split so framer-motion and other heavy deps
// stay out of the initial JS chunk. ssr:true keeps HTML in the document so
// SEO, OG previews, and no-JS rendering all work.
const HowIWork = dynamic(() =>
  import("@/features/portfolio/components/how-i-work").then((m) => m.HowIWork)
)
const Testimonials = dynamic(() =>
  import("@/features/portfolio/components/testimonials").then((m) => m.Testimonials)
)
const Experiences = dynamic(() =>
  import("@/features/portfolio/components/experiences").then((m) => m.Experiences)
)
const BlogPreview = dynamic(() =>
  import("@/features/portfolio/components/blog-preview").then((m) => m.BlogPreview)
)
const GitHubContributions = dynamic(() =>
  import("@/features/portfolio/components/github-contributions").then((m) => m.GitHubContributions)
)
const CTA = dynamic(() =>
  import("@/features/portfolio/components/cta").then((m) => m.CTA)
)

export const metadata: Metadata = {
  alternates: { canonical: "/" },
}

export default function HomePage() {
  return (
    <div className="mx-auto max-w-full overflow-x-hidden md:max-w-3xl">
      <ProfileHeader />

      {/* Work sits directly under the hero: visitors came for proof. It's
          above the fold, so it renders plain (animation-timeline could leave
          it stuck at opacity 0 on tall viewports) and is imported statically. */}
      <WorkPreview />
      <Line />

      <ScrollReveal delay={0.05}>
        <HowIWork />
      </ScrollReveal>
      <Line />

      <ScrollReveal delay={0.05}>
        <Testimonials />
      </ScrollReveal>
      <Line />

      <ScrollReveal delay={0.05}>
        <Experiences />
      </ScrollReveal>
      <Line />

      <ScrollReveal delay={0.05}>
        <BlogPreview />
      </ScrollReveal>
      <Line />

      <ScrollReveal delay={0.1}>
        <GitHubContributions />
      </ScrollReveal>
      <Stripe />

      <ScrollReveal delay={0.05}>
        <CTA showOffers />
      </ScrollReveal>
      <Stripe />
    </div>
  )
}

function Stripe({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "relative flex h-8 w-full overflow-hidden border-x border-line",
        "before:absolute before:inset-0 before:-z-[1]",
        "before:bg-[repeating-linear-gradient(315deg,hsl(var(--line))_0,hsl(var(--line))_1px,transparent_0,transparent_50%)] before:[background-size:10px_10px]",
        className
      )}
    />
  )
}

function Line() {
  return <div className="h-3 w-full border-x border-b border-line" />
}
