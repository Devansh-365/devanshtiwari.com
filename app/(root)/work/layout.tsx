import { SpacePageShell } from "@/components/layout/space-page-shell"

export default function Layout({ children }: { children: React.ReactNode }) {
  return <SpacePageShell>{children}</SpacePageShell>
}
