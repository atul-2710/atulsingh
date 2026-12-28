import "server-only";

import type { Metadata } from "next";

import { siteConfig } from "@/lib/config/site";

export const siteUrl = siteConfig.url;

export const siteTitle = "Atul Singh | Personal Portfolio";

export const siteDescription =
  "Computer Science undergraduate exploring engineering, technology and continuous learning.";

export const seoPages = {
  "/": {
    title: "Home",
    description: siteDescription,
  },
  "/about": {
    title: "About",
    description: "Discover Atul Singh's education, experience, interests and engineering journey.",
  },
  "/work": {
    title: "Work",
    description:
      "Explore selected software projects, engineering prototypes and technical case studies.",
  },
  "/insights": {
    title: "Insights",
    description: "Technical articles, ideas, reflections and lessons from my engineering journey.",
  },
  "/now": {
    title: "Now",
    description: "A snapshot of what I am currently learning, building and exploring.",
  },
  "/lab": {
    title: "Lab",
    description: "Experimental projects, prototypes and creative technical explorations.",
  },
  "/lab/svd-image-compression": {
    title: "Image Compression using SVD",
    description:
      "An interactive exploration of singular value decomposition, matrix rank and grayscale image reconstruction.",
  },
  "/uses": {
    title: "Uses",
    description: "The hardware, software and development tools behind my work.",
  },
  "/contact": {
    title: "Contact",
    description: "Connect with Atul Singh through professional and developer networks.",
  },
} as const;

export type PagePath = keyof typeof seoPages;

// Add other routes only after their content is ready.
export const indexablePaths: readonly PagePath[] = [
  "/",
  "/about",
  "/work",
  "/insights",
  "/now",
  "/lab",
  "/lab/svd-image-compression",
  "/uses",
  "/contact",
];

export function isIndexingEnabled(): boolean {
  return (
    process.env.NODE_ENV === "production" &&
    process.env.SITE_INDEXING_ENABLED === "true" &&
    (!process.env.VERCEL_ENV || process.env.VERCEL_ENV === "production")
  );
}

function getSocialImageUrl(): string {
  const origin = isIndexingEnabled()
    ? siteUrl
    : process.env.VERCEL_URL
      ? `https://${process.env.VERCEL_URL}`
      : "http://localhost:3001";

  return new URL("/opengraph-image", origin).href;
}

export function getPageMetadata(path: PagePath): Metadata {
  const page = seoPages[path];

  const url = new URL(path, siteUrl).href;

  const title = path === "/" ? siteTitle : `${page.title} | Atul Singh`;

  const indexable = isIndexingEnabled() && indexablePaths.includes(path);

  const image = getSocialImageUrl();

  return {
    title: path === "/" ? { absolute: siteTitle } : page.title,

    description: page.description,

    alternates: {
      canonical: url,
    },

    robots: {
      index: indexable,
      follow: indexable,
    },

    openGraph: {
      type: "website",
      locale: "en_IN",
      siteName: "Atul Singh",
      title,
      description: page.description,
      url,
      images: [
        {
          url: image,
          width: 1200,
          height: 630,
          alt: "Atul Singh - Personal Portfolio",
        },
      ],
    },

    twitter: {
      card: "summary_large_image",
      title,
      description: page.description,
      images: [image],
    },
  };
}
