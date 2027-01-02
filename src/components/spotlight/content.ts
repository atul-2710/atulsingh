import "server-only";

import { contactContent } from "@/lib/config/contact";
import { experiments } from "@/lib/config/lab";
import { publicProfile } from "@/lib/config/profile";
import { toolCategories, usesContent } from "@/lib/config/uses";
import { formatPublicationDate } from "@/lib/content/reading";
import { getBadges, getGitHubDays, getLeetCode, streaks } from "@/lib/data/achievements";
import { getCurrentBook, getLastPlayed } from "@/lib/data/activity";
import { getNowContent } from "@/lib/data/now";
import { getArticleCards, getProjectCards } from "@/lib/data/publications";

export type SpotlightPage =
  "Home" | "Work" | "Insights" | "Now" | "Lab" | "Uses" | "About" | "Contact" | "Achievements";

type Spot = {
  tone: "mint" | "violet" | "peach" | "lilac" | "sun" | "rose" | "aqua";
  tag: string;
  title: string;
  lead: string;
  text: string;
  action: { label: string; href: string };
  columns: { title: string; text: string }[];
};

// What is happening now, taken from ATUL/OS and Spotify.
async function activity() {
  const [song, book] = await Promise.all([getLastPlayed(), getCurrentBook()]);

  return {
    song: song ? `${song.title} by ${song.artist}` : "Quiet for now",
    book: book ? `${book.title} by ${book.authors}` : "Between books",
  };
}

const builders: Record<SpotlightPage, () => Promise<Spot>> = {
  async Home() {
    const [now, { song, book }] = await Promise.all([getNowContent(), activity()]);

    return {
      tone: "mint",
      tag: "Right now",
      title: "What I am up to",
      lead: now.focus.title,
      text: now.focus.description,
      action: { label: "Read the Now page", href: "/now" },
      columns: [
        { title: "Last played", text: song },
        { title: "Reading", text: book },
        { title: "Updated", text: formatPublicationDate(now.updatedAt) },
      ],
    };
  },

  async Work() {
    const result = await getProjectCards();
    const latest = result.items[0];
    const stack = [...new Set(result.items.flatMap((item) => item.tech_stack))];

    return {
      tone: "violet",
      tag: "Work",
      title: "Ideas made real",
      lead: latest ? latest.title : "Case studies are on the way",
      text: "",
      action: latest
        ? { label: "Open case study", href: `/work/${latest.slug}` }
        : { label: "See the lab", href: "/lab" },
      columns: [
        {
          title: "Published",
          text: result.status === "success" ? `${result.items.length} case studies` : "Unavailable",
        },
        { title: "Stack", text: stack.slice(0, 5).join(", ") || "To be announced" },
        { title: "Approach", text: "Build it, ship it, write down what went wrong." },
      ],
    };
  },

  async Insights() {
    const result = await getArticleCards();
    const latest = result.items[0];

    return {
      tone: "peach",
      tag: "Insights",
      title: "Thinking out loud",
      lead: latest ? latest.title : "The first article is being written",
      text: "",
      action: latest
        ? { label: "Read the latest", href: `/insights/${latest.slug}` }
        : { label: "See my work", href: "/work" },
      columns: [
        {
          title: "Articles",
          text: result.status === "success" ? `${result.items.length} published` : "Unavailable",
        },
        {
          title: "Latest",
          text: latest ? formatPublicationDate(latest.published_at.slice(0, 10)) : "Soon",
        },
        {
          title: "Topics",
          text:
            [...new Set(result.items.flatMap((item) => item.tags))].slice(0, 5).join(", ") ||
            "Software and learning",
        },
      ],
    };
  },

  async Now() {
    const now = await getNowContent();

    return {
      tone: "mint",
      tag: "Now",
      title: "This chapter",
      lead: now.focus.title,
      text: "",
      action: { label: "See my work", href: "/work" },
      columns: [
        { title: "Updated", text: formatPublicationDate(now.updatedAt) },
        {
          title: "In motion",
          text: now.sections
            .flatMap((section) => section.activities.slice(0, 1).map((item) => item.title))
            .join(", "),
        },
        { title: "Next", text: now.horizon[0] ?? "Still deciding" },
      ],
    };
  },

  async Lab() {
    const live = experiments.filter((item) => item.status === "interactive");

    return {
      tone: "lilac",
      tag: "Lab",
      title: "Curiosity lab",
      lead: "Experiments you can play with.",
      text: "",
      action: { label: "Try SVD compression", href: "/lab/svd-image-compression" },
      columns: [
        { title: "Playable", text: `${live.length} experiments` },
        { title: "Planned", text: `${experiments.length - live.length} on the drawing board` },
        { title: "Latest", text: live.at(-1)?.title ?? "Soon" },
      ],
    };
  },

  async Uses() {
    const tools = toolCategories.flatMap((category) => category.tools);

    return {
      tone: "sun",
      tag: "Uses",
      title: "Tools of the trade",
      lead: "What I build with.",
      text: "",
      action: { label: "See what I built", href: "/work" },
      columns: [
        { title: "Toolkit", text: `${tools.length} tools` },
        { title: "Areas", text: toolCategories.map((category) => category.title).join(", ") },
        { title: "Updated", text: formatPublicationDate(usesContent.updatedAt) },
      ],
    };
  },

  async About() {
    const { song, book } = await activity();

    return {
      tone: "rose",
      tag: "About",
      title: "Hello, I am Atul",
      lead: publicProfile.tagline,
      text: "",
      action: { label: "Say hello", href: "/contact" },
      columns: [
        { title: "Studying at", text: publicProfile.education[0].institution },
        { title: "Last played", text: song },
        { title: "Reading", text: book },
      ],
    };
  },

  async Contact() {
    return {
      tone: "aqua",
      tag: "Contact",
      title: "Let us build",
      lead: "Open to learning and collaboration.",
      text: "",
      action: { label: "See what I am doing", href: "/now" },
      columns: [
        {
          title: "Find me on",
          text: contactContent.channels.map((channel) => channel.title).join(", "),
        },
        { title: "Based in", text: "Chandigarh University, India" },
        { title: "Interested in", text: publicProfile.interests.slice(0, 3).join(", ") },
      ],
    };
  },

  async Achievements() {
    const [github, leetcode, badges] = await Promise.all([
      getGitHubDays(),
      getLeetCode(),
      getBadges(),
    ]);
    const total = github?.reduce((sum, day) => sum + day.count, 0);

    return {
      tone: "mint",
      tag: "Live record",
      title: "Achievements",
      lead: github ? `${streaks(github).current} day GitHub streak.` : "Progress, day by day.",
      text: "Streaks, solved problems and badges, refreshed every hour.",
      action: { label: "See my work", href: "/work" },
      columns: [
        { title: "GitHub", text: total === undefined ? "Unavailable" : `${total} contributions` },
        {
          title: "LeetCode",
          text: leetcode ? `${leetcode.total} problems solved` : "Unavailable",
        },
        {
          title: "HackerRank",
          text: badges
            ? `${badges.reduce((sum, badge) => sum + badge.stars, 0)} stars`
            : "Unavailable",
        },
      ],
    };
  },
};

export const getSpotlight = (page: SpotlightPage) => builders[page]();
