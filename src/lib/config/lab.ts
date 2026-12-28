export type Experiment = {
  id: string;
  title: string;
  description: string;
  category: string;
  technologies: readonly string[];
  status: "interactive" | "planned";
  href: string | null;
};

export const experiments: readonly Experiment[] = [
  {
    id: "particle-field",
    title: "Atmospheric Particle Field",
    description:
      "An interactive canvas-based particle simulation featuring dynamic connections, pointer interaction, parallax and device orientation.",
    category: "Creative Coding",
    technologies: ["Canvas API", "React", "TypeScript"],
    status: "interactive",
    href: "/",
  },

  {
    id: "svd-image-compression",
    title: "Image Compression using SVD",
    description:
      "An interactive mathematical demonstration exploring how low-rank matrix approximation can reconstruct grayscale images using fewer parameters.",
    category: "Computational Mathematics",
    technologies: ["Linear Algebra", "React", "TypeScript"],
    status: "interactive",
    href: "/lab/svd-image-compression",
  },

  {
    id: "iot-simulator",
    title: "IoT Monitoring Simulator",
    description:
      "A proposed simulation environment for exploring sensor readings, connected devices and automated alert systems.",
    category: "Embedded Systems",
    technologies: ["IoT", "ESP32", "Simulation"],
    status: "planned",
    href: null,
  },

  {
    id: "ai-playground",
    title: "AI Playground",
    description:
      "A future collection of small experiments exploring machine learning, classification and intelligent software systems.",
    category: "Artificial Intelligence",
    technologies: ["Machine Learning", "Python", "AI"],
    status: "planned",
    href: null,
  },
];
