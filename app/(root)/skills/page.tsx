import { Metadata } from "next"
import { getAgentSkills } from "@/lib/skills"
import { SkillCard } from "@/features/skills/components/skill-card"
import { InstallAllCommand } from "@/features/skills/components/install-all-command"
import { PageIntro } from "@/components/layout/page-intro"
import { Panel, PanelHeader, PanelTitle, PanelTitleSup } from "@/features/portfolio/components/panel"

const INSTALL_ALL_COMMAND = "npx skills add Devansh-365/skills --skill '*'"
const REPO_URL = "https://github.com/Devansh-365/skills"

export const metadata: Metadata = {
  title: "Skills",
  description:
    "Agent skills I've built and use daily, packaged workflows for Claude Code and other coding agents.",
  alternates: { canonical: "/skills" },
}

export default async function SkillsPage() {
  const skills = await getAgentSkills()

  return (
    <div className="pb-8">
      <PageIntro
        icon="cog"
        title="Skills"
        description="Agent skills I've built and use daily, packaged for Claude Code and any agent that reads skills."
      >
        <div className="mt-5 min-w-0">
          <p className="mb-2 flex items-center justify-between gap-3 text-xs text-muted-foreground">
            <span>Install all {skills.length > 0 ? skills.length : ""} at once</span>
            <a
              href={REPO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono underline-offset-4 transition-colors hover:text-foreground hover:underline"
            >
              Devansh-365/skills ↗
            </a>
          </p>
          <InstallAllCommand command={INSTALL_ALL_COMMAND} />
        </div>
      </PageIntro>

      <Panel>
        <PanelHeader>
          <PanelTitle>
            All skills
            {skills.length > 0 && <PanelTitleSup>{skills.length}</PanelTitleSup>}
          </PanelTitle>
        </PanelHeader>

        {skills.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2">
            {skills.map((skill) => (
              <SkillCard
                key={skill.slug}
                skill={skill}
                className="border-t border-line first:border-t-0 sm:odd:border-r sm:[&:nth-child(2)]:border-t-0"
              />
            ))}
          </div>
        ) : (
          <div className="px-6 py-12 text-center">
            <p className="text-sm text-muted-foreground">No skills published yet.</p>
            <a
              href={REPO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-block font-mono text-xs text-muted-foreground underline underline-offset-4 hover:text-foreground"
            >
              See the repo on GitHub
            </a>
          </div>
        )}
      </Panel>
    </div>
  )
}
