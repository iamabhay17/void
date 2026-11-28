"use client";

import { Activity } from "@/components/ui/contribution-graph";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { Calligraph } from "calligraph";

interface GitHubUser {
  followers: number;
  respositories: number;
  public_repos: number;
}

interface StatsData {
  followers: string;
  respositories: string;
  contributions: string;
}

export const ProfileStats = () => {
  const [stats, setStats] = useState<StatsData>({
    followers: "—",
    respositories: "—",
    contributions: "—",
  });
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        // Fetch GitHub user data
        const userRes = await fetch("https://api.github.com/users/iamabhay17");
        const userData: GitHubUser = await userRes.json();

        // Fetch contributions data
        const contribRes = await fetch(
          "https://github-contributions-api.jogruber.de/v4/iamabhay17?y=last",
        );
        const contribData = await contribRes.json();

        const totalContributions =
          contribData.contributions?.reduce(
            (sum: number, day: Activity) => sum + day.count,
            0,
          ) ?? 0;

        setStats({
          followers: userData.followers.toLocaleString(),
          respositories: userData.public_repos.toLocaleString(),
          contributions: totalContributions.toLocaleString(),
        });
      } catch (error) {
        console.error("Failed to fetch GitHub stats:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchStats();
  }, []);

  const STATS = [
    {
      label: "contributions",
      value: stats.contributions,
      className: "text-emerald-700 dark:text-emerald-400",
    },
    {
      label: "repos",
      value: stats.respositories,
      className: "text-sky-700 dark:text-sky-400",
    },
    {
      label: "followers",
      value: stats.followers,
      className: "text-violet-700 dark:text-violet-400",
    },
  ];

  return (
    <ul
      className="grid grid-cols-3 divide-x divide-border overflow-hidden rounded-[8px] border border-border bg-background/60"
      aria-busy={isLoading}
    >
      {STATS.map((stat) => (
        <li key={stat.label} className="flex min-w-0 flex-col gap-0.5 px-3 py-2.5 sm:px-4 sm:py-3">
          <Calligraph
            variant="number"
            className={cn(
              "text-label-lg sm:text-title-h6 tabular-nums",
              stat.className,
              isLoading && "animate-pulse opacity-60",
            )}
          >
            {stat.value}
          </Calligraph>
          <span className="truncate text-paragraph-xs text-muted-foreground">{stat.label}</span>
        </li>
      ))}
    </ul>
  );
};
