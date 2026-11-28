import { Suspense } from "react";
import { getGitHubContributions } from "@/data/github";
import { ArrowUpRight, Github, LoaderIcon } from "lucide-react";
import { GitHubContributionGraph } from "../molecules/contributions";
import { ProfileStats } from "../molecules/profile-stats";
import * as Fade from "@/components/motion/fade";
import Link from "next/link";

const GITHUB_URL = "https://github.com/iamabhay17";

export function GithubSection() {
  const contributions = getGitHubContributions();
  return (
    <section aria-labelledby="github-activity">
      <Fade.Item>
        <div className="w-full overflow-hidden rounded-xl border border-border bg-card">
          {/* Header: what it is + where to go */}
          <div className="flex items-center gap-3 px-4 pt-4 sm:px-6 sm:pt-6">
            <div className="flex size-10 shrink-0 items-center justify-center rounded-lg border border-emerald-800/15 bg-emerald-700/10 dark:border-emerald-500/15 dark:bg-emerald-500/10">
              <Github className="size-5 text-emerald-700 dark:text-emerald-400" aria-hidden="true" />
            </div>
            <div className="min-w-0 flex-1">
              <h2 id="github-activity" className="text-label-md text-foreground">
                Shipping activity
              </h2>
              <p className="truncate text-paragraph-xs sm:text-paragraph-sm text-muted-foreground">
                Last 12 months on GitHub
              </p>
            </div>
            <Link
              href={GITHUB_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Open @iamabhay17 on GitHub"
              className="group inline-flex h-9 shrink-0 items-center gap-1.5 rounded-full border border-border bg-background/60 px-3 text-label-xs text-muted-foreground transition-colors hover:text-foreground sm:text-label-sm"
            >
              <span className="hidden sm:inline">@iamabhay17</span>
              <ArrowUpRight
                className="size-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          </div>

          <div className="px-1.5 pt-4">
            <ProfileStats />
          </div>

          {/* Graph */}
          <div className="m-1.5 mt-1.5 rounded-[8px] border border-border bg-background/60 p-3 sm:p-5">
            <Suspense fallback={<GitHubContributionFallback />}>
              <GitHubContributionGraph contributions={contributions} />
            </Suspense>
          </div>
        </div>
      </Fade.Item>
    </section>
  );
}

export function GitHubContributionFallback() {
  return (
    <div className="flex h-40 w-full items-center justify-center">
      <div className="flex flex-col items-center gap-2">
        <LoaderIcon className="size-5 animate-spin text-muted-foreground" />
        <span className="text-paragraph-xs text-muted-foreground">
          Loading contributions…
        </span>
      </div>
    </div>
  );
}
