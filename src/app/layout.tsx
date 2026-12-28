import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Schibsted_Grotesk, Geist_Mono } from "next/font/google";
import { siteUrl, siteTitle, siteDescription } from "@/lib/config/seo";

import { ThemeProvider } from "@/components/providers/theme-provider";

import "./globals.css";

const schibsted = Schibsted_Grotesk({
  variable: "--font-schibsted",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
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
      className={`${schibsted.variable} ${geistMono.variable}`}
    >
      <body className="min-h-screen font-sans antialiased">
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
          storageKey="atul-portfolio-theme"
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
