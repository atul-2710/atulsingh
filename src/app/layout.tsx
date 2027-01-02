import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Space_Grotesk, Instrument_Serif, JetBrains_Mono } from "next/font/google";
import { siteUrl, siteTitle, siteDescription } from "@/lib/config/seo";

import { ThemeProvider } from "@/components/providers/theme-provider";

import { MotionProvider } from "@/components/effects/motion-provider";

import "lenis/dist/lenis.css";
import "./globals.css";

const body = Space_Grotesk({
  variable: "--font-body",
  subsets: ["latin"],
  display: "swap",
});

const serif = Instrument_Serif({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  display: "swap",
});

const mono = JetBrains_Mono({
  variable: "--font-portfolio-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),

  title: {
    default: siteTitle,
    template: "%s | Atul Singh",
  },

  description: siteDescription,

  applicationName: "Atul Singh",

  authors: [
    {
      name: "Atul Singh",
      url: siteUrl,
    },
  ],

  creator: "Atul Singh",
  publisher: "Atul Singh",

  robots: {
    index: false,
    follow: false,
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${body.variable} ${serif.variable} ${mono.variable}`}
    >
      <body className="min-h-screen font-sans antialiased">
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
          storageKey="atul-portfolio-theme"
        >
          <MotionProvider>{children}</MotionProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
