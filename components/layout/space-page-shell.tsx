import { PixelSky } from "@/components/effects/pixel-space"

// Frame for inner pages: the same column as the homepage, opening on the
// pixel night sky that sits under the floating nav.
export function SpacePageShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="mx-auto -mt-14 min-h-[calc(100vh-10rem)] max-w-full overflow-x-hidden border-x border-line bg-background md:max-w-3xl [&_[data-slot=panel]]:border-x-0">
      <PixelSky className="h-24 sm:h-28" />
      {children}
    </div>
  )
}
