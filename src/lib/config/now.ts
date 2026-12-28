export type NowActivity = {
  title: string;
  description: string;
};

export type NowSection = {
  id: string;
  title: string;
  description: string;
  activities: readonly NowActivity[];
};

type NowContent = {
  updatedAt: string;
  introduction: string;
  focus: {
    title: string;
    description: string;
  };
  sections: readonly NowSection[];
  horizon: readonly string[];
  closingNote: string;
};

export const nowContent: NowContent = {
  updatedAt: "2026-12-28",

  introduction:
    "An evolving snapshot of what I am working on, learning, exploring and looking forward to. This page reflects my current chapter rather than my entire journey.",

  focus: {
    title: "From learning to building.",

    description:
      "My current focus is turning computer science fundamentals into practical engineering experience through independent development, experimentation and consistent learning.",
  },

  sections: [
    {
      id: "building",

      title: "Building",

      description: "The projects and systems receiving my development attention.",

      activities: [
        {
          title: "ATUL Ecosystem",

          description:
            "Building a connected personal digital ecosystem consisting of a public portfolio and ATUL/OS, a private digital workspace.",
        },
        {
          title: "Public Identity",

          description:
            "Developing the next milestone of my portfolio, including project case studies, technical writing and personal content.",
        },
      ],
    },

    {
      id: "learning",

      title: "Learning",

      description: "Developing a stronger foundation as a computer science undergraduate.",

      activities: [
        {
          title: "Computer Science Fundamentals",

          description:
            "Strengthening my understanding of programming, problem-solving and foundational computer science concepts.",
        },
        {
          title: "Full-stack Software Development",

          description:
            "Exploring component architecture, TypeScript, database integration, authentication and deployment through practical projects.",
        },
      ],
    },

    {
      id: "exploring",

      title: "Exploring",

      description: "Areas of technology that continue to spark my curiosity.",

      activities: [
        {
          title: "Artificial Intelligence",

          description:
            "Exploring practical applications of machine learning and intelligent software systems.",
        },
        {
          title: "Cloud and Connected Systems",

          description:
            "Developing an understanding of cloud infrastructure, connected devices and secure application architectures.",
        },
      ],
    },

    {
      id: "writing",

      title: "Writing",

      description: "Documenting what I learn along the way.",

      activities: [
        {
          title: "Engineering Journal",

          description:
            "Writing about technical concepts, development experiences and architectural decisions through Insights.",
        },
        {
          title: "Project Documentation",

          description:
            "Turning engineering projects into structured case studies covering implementation, challenges and lessons learned.",
        },
      ],
    },
  ],

  horizon: [
    "Complete the public identity milestone of the ATUL Ecosystem.",
    "Develop functional personal workspace modules within ATUL/OS.",
    "Gain practical experience through hackathons and collaborative projects.",
    "Explore meaningful open-source contributions.",
    "Continue strengthening software engineering and problem-solving skills.",
  ],

  closingNote:
    "This page is manually maintained and changes as my interests, priorities and projects evolve.",
};
