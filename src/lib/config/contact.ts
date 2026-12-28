import { siteConfig } from "@/lib/config/site";

export type ContactChannel = {
  id: string;
  title: string;
  description: string;
  action: string;
  href: string;
};

type ContactContent = {
  introduction: string;
  email: string | null;
  channels: readonly ContactChannel[];
  interests: readonly string[];
  closingNote: string;
};

export const contactContent: ContactContent = {
  introduction:
    "Good ideas often begin with a conversation. I enjoy connecting with fellow learners, developers and people who are curious about building meaningful technology.",

  email: null,

  channels: [
    {
      id: "github",

      title: "GitHub",

      description: "Explore my public repositories, engineering projects and development activity.",

      action: "View GitHub profile",

      href: siteConfig.socials.github,
    },

    {
      id: "linkedin",

      title: "LinkedIn",

      description:
        "Connect professionally, follow my learning journey and discuss opportunities for collaboration.",

      action: "Connect on LinkedIn",

      href: siteConfig.socials.linkedin,
    },
  ],

  interests: [
    "Software engineering",
    "Full-stack development",
    "Artificial intelligence",
    "Cloud computing",
    "Open-source collaboration",
    "Hackathons and technical events",
    "Student-led engineering projects",
    "Learning and knowledge sharing",
  ],

  closingNote:
    "Whether you have an idea, a question or simply want to exchange perspectives on technology, feel free to reach out through one of the channels above.",
};
