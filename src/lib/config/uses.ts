export type Tool = {
  name: string;
  description: string;
};

export type ToolCategory = {
  id: string;
  title: string;
  description: string;
  tools: readonly Tool[];
};

export const usesContent = {
  updatedAt: "2026-12-28",

  introduction:
    "A collection of the tools, technologies and development environments I use to learn, experiment and build software.",

  closingNote:
    "My toolkit is not permanent. It evolves as I discover better approaches, learn new technologies and take on different engineering challenges.",
};

export const toolCategories: readonly ToolCategory[] = [
  {
    id: "environment",
    title: "Development Environment",
    description: "The foundation of my everyday development workflow.",

    tools: [
      {
        name: "macOS",
        description: "My primary operating system for development and everyday computing.",
      },
      {
        name: "Visual Studio Code",
        description: "Code editing, debugging and project development.",
      },
      {
        name: "Zsh",
        description: "Command-line development and terminal workflows.",
      },
      {
        name: "Node Version Manager",
        description: "Managing Node.js versions across JavaScript and TypeScript projects.",
      },
    ],
  },

  {
    id: "languages",
    title: "Programming Languages",
    description: "Languages I use or continue to develop proficiency in.",

    tools: [
      {
        name: "TypeScript",
        description: "Type-safe frontend and full-stack application development.",
      },
      {
        name: "JavaScript",
        description: "Interactive web experiences and browser-based applications.",
      },
      {
        name: "Python",
        description: "Machine learning, data analysis and rapid prototyping.",
      },
      {
        name: "Java",
        description: "Object-oriented programming and problem-solving.",
      },
      {
        name: "C and C++",
        description: "Programming fundamentals, algorithms and systems-oriented learning.",
      },
    ],
  },

  {
    id: "web",
    title: "Web Development",
    description: "The technologies behind my modern web applications.",

    tools: [
      {
        name: "Next.js",
        description: "Full-stack React applications with server-side rendering and routing.",
      },
      {
        name: "React",
        description: "Reusable components and interactive user interfaces.",
      },
      {
        name: "Tailwind CSS",
        description: "Utility-first styling and responsive interface development.",
      },
      {
        name: "shadcn/ui",
        description: "Accessible and customizable interface components.",
      },
      {
        name: "Motion",
        description: "Animations and interactive interface experiences.",
      },
      {
        name: "Lucide",
        description: "Consistent iconography across application interfaces.",
      },
    ],
  },

  {
    id: "infrastructure",
    title: "Cloud and Infrastructure",
    description: "Services supporting my application architecture and deployment workflow.",

    tools: [
      {
        name: "Supabase",
        description: "PostgreSQL infrastructure, authentication and database authorization.",
      },
      {
        name: "Vercel",
        description: "Web application hosting and preview deployments.",
      },
      {
        name: "GitHub Actions",
        description: "Continuous integration and automated quality checks.",
      },
    ],
  },

  {
    id: "engineering",
    title: "Engineering Workflow",
    description: "Tools that help maintain organized and reliable software projects.",

    tools: [
      {
        name: "Git",
        description: "Version control and structured development history.",
      },
      {
        name: "GitHub",
        description: "Repository management, collaboration and project tracking.",
      },
      {
        name: "GitHub CLI",
        description: "Managing branches, issues and pull requests from the terminal.",
      },
      {
        name: "npm",
        description: "Dependency management and development scripts.",
      },
      {
        name: "ESLint and Prettier",
        description: "Code quality, consistent formatting and maintainability.",
      },
      {
        name: "Lighthouse",
        description: "Web performance, accessibility and SEO auditing.",
      },
    ],
  },

  {
    id: "experimentation",
    title: "Machine Learning and Experimentation",
    description: "Tools used for academic projects and technical explorations.",

    tools: [
      {
        name: "Scikit-learn",
        description: "Machine learning models and classification experiments.",
      },
      {
        name: "Pandas",
        description: "Data preparation, exploration and analysis.",
      },
      {
        name: "Streamlit",
        description: "Interactive interfaces for Python-based applications.",
      },
      {
        name: "ESP32",
        description: "Connected device prototypes and embedded systems experiments.",
      },
      {
        name: "MQTT",
        description: "Messaging and communication between connected devices.",
      },
    ],
  },
];
