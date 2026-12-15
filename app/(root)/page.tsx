import { Metadata } from "next"
import dynamic from "next/dynamic"
import { ProfileHeader } from "@/features/portfolio/components/profile-header"
import { WorkPreview } from "@/features/portfolio/components/work-preview"
import { ScrollReveal } from "@/components/effects/scroll-reveal"
import { MarginNote } from "@/components/effects/margin-note"

// Below-the-fold sections are code-split; ssr stays on so the HTML is complete.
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
const HomeContact = dynamic(() =>
  import("@/features/portfolio/components/home/contact").then((m) => m.HomeContact)
)

export const metadata: Metadata = {
  alternates: { canonical: "/" },
}

export default function HomePage() {
  return (
    <>

      {/* -mt-14 pulls the pixel band up under the floating nav. The page
          clips sideways overflow on small screens; from xl up the side
          margins hold handwritten notes, so they must stay visible. */}
      <div className="mx-auto -mt-14 max-w-full overflow-x-hidden border-x border-line bg-background md:max-w-3xl [&_[data-slot=panel]]:border-x-0 xl:overflow-x-visible">
        <div className="relative">
          <MarginNote side="right" className="top-40">
            yep, that&apos;s me
          </MarginNote>
          <ProfileHeader />
        </div>

        <div className="relative">
          <MarginNote className="top-4">things I&apos;ve shipped</MarginNote>
          <WorkPreview />
        </div>

        <ScrollReveal delay={0.05}>
          <HowIWork />
        </ScrollReveal>

        <div className="relative">
          <MarginNote className="top-4">kind words from clients</MarginNote>
          <ScrollReveal delay={0.05}>
            <Testimonials />
          </ScrollReveal>
        </div>

        <ScrollReveal delay={0.05}>
          <Experiences />
        </ScrollReveal>

        <ScrollReveal delay={0.05}>
          <BlogPreview />
        </ScrollReveal>

        <div className="relative">
          <MarginNote side="right" className="top-4">
            most days look like this
          </MarginNote>
          <ScrollReveal delay={0.05}>
            <GitHubContributions />
          </ScrollReveal>
        </div>

        <div className="relative">
          <MarginNote className="top-4">say hi, I reply fast</MarginNote>
          <ScrollReveal delay={0.05}>
            <HomeContact />
          </ScrollReveal>
        </div>
      </div>
    </>
  )
}
