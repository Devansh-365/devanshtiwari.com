import { Suspense } from "react"

import { getGitHubContributions } from "../../data/github-contributions"
import { Panel, PanelHeader, PanelTitle } from "../panel"
import { GitHubContributionFallback, GitHubContributionGraph } from "./graph"

export function GitHubContributions() {
  const contributions = getGitHubContributions()

  return (
    // Brand: the page's one accent color.
    <Panel className="tone-brand">
      <PanelHeader>
        <PanelTitle icon="branch">On GitHub</PanelTitle>
      </PanelHeader>

      <Suspense fallback={<GitHubContributionFallback />}>
        <GitHubContributionGraph contributions={contributions} />
      </Suspense>
    </Panel>
  )
}
