import "server-only";

const GITHUB_USER = "atul-2710";

export type Day = { date: string; count: number };

async function json<T>(url: string, init: RequestInit = {}): Promise<T | null> {
  try {
    const response = await fetch(url, {
      ...init,
      next: { revalidate: 3600 },
      signal: AbortSignal.timeout(8000),
    });
    return response.ok ? ((await response.json()) as T) : null;
  } catch {
    return null;
  }
}

const today = () => new Date().toISOString().slice(0, 10);

export function streaks(days: Day[]) {
  let longest = 0;
  let run = 0;

  for (const day of days) {
    run = day.count > 0 ? run + 1 : 0;
    longest = Math.max(longest, run);
  }

  // A quiet day that is still in progress does not break the streak.
  const past = days.at(-1)?.date === today() && days.at(-1)?.count === 0 ? days.slice(0, -1) : days;
  let current = 0;
  while (current < past.length && past[past.length - 1 - current].count > 0) current += 1;

  return { current, longest };
}

// Public third-party mirror of the GitHub calendar. No token needed.
export async function getGitHubDays(): Promise<Day[] | null> {
  const data = await json<{ contributions?: Day[] }>(
    `https://github-contributions-api.jogruber.de/v4/${GITHUB_USER}?y=last`,
  );

  return (
    data?.contributions
      ?.filter((day) => day.date <= today())
      .sort((a, b) => a.date.localeCompare(b.date)) ?? null
  );
}

// Unofficial endpoint: it can change without notice.
export async function getLeetCode() {
  const username = process.env.LEETCODE_USERNAME;
  if (!username) return null;

  const result = await json<{
    data?: {
      matchedUser: {
        submitStatsGlobal: { acSubmissionNum: { difficulty: string; count: number }[] };
        userCalendar: { submissionCalendar: string };
      } | null;
    };
  }>("https://leetcode.com/graphql", {
    method: "POST",
    headers: { "Content-Type": "application/json", Referer: "https://leetcode.com" },
    body: JSON.stringify({
      query: `query ($username: String!) { matchedUser(username: $username) {
        submitStatsGlobal { acSubmissionNum { difficulty count } }
        userCalendar { submissionCalendar }
      } }`,
      variables: { username },
    }),
  });

  const user = result?.data?.matchedUser;
  if (!user) return null;

  let calendar: Record<string, number> = {};
  try {
    calendar = JSON.parse(user.userCalendar.submissionCalendar) as Record<string, number>;
  } catch {
    calendar = {};
  }

  const counts = new Map(
    Object.entries(calendar).map(([seconds, count]) => [
      new Date(Number(seconds) * 1000).toISOString().slice(0, 10),
      count,
    ]),
  );
  const start = Date.now() - 364 * 86_400_000;
  const days: Day[] = Array.from({ length: 365 }, (_, index) => {
    const date = new Date(start + index * 86_400_000).toISOString().slice(0, 10);
    return { date, count: counts.get(date) ?? 0 };
  });

  const solved = (level: string) =>
    user.submitStatsGlobal.acSubmissionNum.find((item) => item.difficulty === level)?.count ?? 0;

  return {
    days,
    total: solved("All"),
    levels: ["Easy", "Medium", "Hard"].map((name) => ({ name, count: solved(name) })),
  };
}

// Unofficial endpoint: it can change without notice.
export async function getBadges() {
  const username = process.env.HACKERRANK_USERNAME;
  if (!username) return null;

  const data = await json<{ models?: { badge_name: string; stars: number }[] }>(
    `https://www.hackerrank.com/rest/hackers/${encodeURIComponent(username)}/badges`,
    { headers: { "User-Agent": "Mozilla/5.0 atulsingh.xyz" } },
  );

  return (
    data?.models?.map((badge) => ({ name: badge.badge_name, stars: Number(badge.stars) || 0 })) ??
    null
  );
}
