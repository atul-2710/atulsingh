import type { Metadata } from "next";

import { Heatmap } from "@/components/achievements/heatmap";
import { CountUp, Lift, Rise } from "@/components/achievements/motion";
import { PageContainer } from "@/components/shared/page-container";
import { getBadges, getGitHubDays, getLeetCode, streaks } from "@/lib/data/achievements";

import styles from "@/components/achievements/achievements.module.css";

export const metadata: Metadata = {
  title: "Achievements",
  description: "Coding streaks, contributions, solved problems and badges.",
};

export const revalidate = 3600;

const SNAKE =
  "https://raw.githubusercontent.com/atul-2710/atul-2710/output/github-contribution-grid-snake-dark.svg";

function Stat({ label, value }: { label: string; value: number | null }) {
  return (
    <div>
      <p className={styles.number}>{value === null ? "–" : <CountUp value={value} />}</p>
      <p className="text-sm opacity-75">{label}</p>
    </div>
  );
}

export default async function AchievementsPage() {
  const [github, leetcode, badges] = await Promise.all([
    getGitHubDays(),
    getLeetCode(),
    getBadges(),
  ]);

  const contributions = github?.reduce((sum, day) => sum + day.count, 0) ?? null;
  const code = github ? streaks(github) : null;
  const practice = leetcode ? streaks(leetcode.days) : null;
  const stars = badges?.reduce((sum, badge) => sum + badge.stars, 0) ?? null;

  // Each one unlocks from real numbers.
  const goals = [
    { name: "First flame", detail: "7-day GitHub streak", done: (code?.longest ?? 0) >= 7 },
    { name: "Century", detail: "100 contributions in a year", done: (contributions ?? 0) >= 100 },
    { name: "Problem hunter", detail: "50 LeetCode problems", done: (leetcode?.total ?? 0) >= 50 },
    {
      name: "Hard mode",
      detail: "Solve a hard problem",
      done: (leetcode?.levels[2].count ?? 0) >= 1,
    },
    {
      name: "Month of focus",
      detail: "30-day LeetCode streak",
      done: (practice?.longest ?? 0) >= 30,
    },
    { name: "Star collector", detail: "10 HackerRank stars", done: (stars ?? 0) >= 10 },
  ];

  return (
    <main id="main-content" tabIndex={-1}>
      <PageContainer className="space-y-8 py-8 sm:py-12">
        <header className={`${styles.panel} ${styles.hero}`}>
          <p className="font-mono text-xs uppercase tracking-widest opacity-80">Live record</p>
          <h1 className={styles.title}>Achievements</h1>
          <div className="mt-8 grid grid-cols-2 gap-6 lg:grid-cols-4">
            <Stat label="GitHub contributions this year" value={contributions} />
            <Stat label="Day GitHub streak" value={code?.current ?? null} />
            <Stat label="LeetCode problems solved" value={leetcode?.total ?? null} />
            <Stat label="HackerRank stars" value={stars} />
          </div>
        </header>

        <Rise className={`${styles.panel} ${styles.github}`}>
          <h2 className={styles.heading}>GitHub</h2>
          <div className="my-6 flex flex-wrap gap-10">
            <div>
              <p className={styles.number}>
                <span className={styles.flame} aria-hidden="true">
                  🔥
                </span>{" "}
                {code ? <CountUp value={code.current} /> : "–"}
              </p>
              <p className="text-sm opacity-75">Current streak</p>
            </div>
            <Stat label="Longest streak" value={code?.longest ?? null} />
            <Stat
              label="Best day"
              value={github ? Math.max(0, ...github.map((d) => d.count)) : null}
            />
          </div>
          {github ? (
            <Heatmap days={github} colour="#3ee6a0" label={`${contributions} contributions`} />
          ) : (
            <p>The contribution calendar is unavailable right now.</p>
          )}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={SNAKE}
            alt="Snake animation over the contribution grid"
            className="mt-6 w-full"
          />
        </Rise>

        <Rise className={`${styles.panel} ${styles.leetcode}`}>
          <h2 className={styles.heading}>LeetCode</h2>
          {leetcode ? (
            <>
              <div className="my-6 flex flex-wrap gap-10">
                {leetcode.levels.map((level) => (
                  <Stat key={level.name} label={level.name} value={level.count} />
                ))}
                <Stat label="Current streak" value={practice?.current ?? null} />
                <Stat label="Longest streak" value={practice?.longest ?? null} />
              </div>
              <Heatmap days={leetcode.days} colour="#fbbf24" label="LeetCode submissions" />
            </>
          ) : (
            <p className="mt-4">LeetCode is unavailable right now.</p>
          )}
        </Rise>

        <Rise className={`${styles.panel} ${styles.hackerrank}`}>
          <h2 className={styles.heading}>HackerRank badges</h2>
          {badges?.length ? (
            <ul className="mt-6 flex flex-wrap gap-4">
              {badges.map((badge) => (
                <Lift key={badge.name} className={styles.badge}>
                  <p className="font-semibold">{badge.name}</p>
                  <p className={styles.stars} aria-label={`${badge.stars} stars`}>
                    {"★".repeat(Math.min(badge.stars, 6)) || "–"}
                  </p>
                </Lift>
              ))}
            </ul>
          ) : (
            <p className="mt-4">No badges to show right now.</p>
          )}
        </Rise>

        <Rise className={styles.panel}>
          <h2 className={styles.heading}>Unlocked</h2>
          <ul className="mt-6 flex flex-wrap gap-4">
            {goals.map((goal) => (
              <Lift key={goal.name} className={`${styles.badge} ${goal.done ? "" : styles.locked}`}>
                <p className="text-2xl" aria-hidden="true">
                  {goal.done ? "🏆" : "🔒"}
                </p>
                <p className="font-semibold">{goal.name}</p>
                <p className="text-sm opacity-75">{goal.detail}</p>
                <span className="sr-only">{goal.done ? "Unlocked" : "Locked"}</span>
              </Lift>
            ))}
          </ul>
        </Rise>
      </PageContainer>
    </main>
  );
}
