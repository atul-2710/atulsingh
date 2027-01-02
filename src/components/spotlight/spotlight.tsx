import Link from "next/link";
import { Unbounded } from "next/font/google";
import { Suspense } from "react";

import { getSpotlight, type SpotlightPage } from "@/components/spotlight/content";

import styles from "./spotlight.module.css";

const heavy = Unbounded({ subsets: ["latin"], weight: ["700", "900"], display: "swap" });

const PAGES = ["Work", "Insights", "Now", "Lab", "Uses", "About", "Contact"];

export function hasSpotlight(title: string): title is SpotlightPage {
  return PAGES.includes(title);
}

async function Card({ page, description }: { page: SpotlightPage; description?: string }) {
  const card = await getSpotlight(page);
  const Title = page === "Home" ? "h2" : "h1";

  return (
    <header className={`${styles.card} ${styles[card.tone]}`}>
      <div className={styles.top}>
        <div>
          <p className={styles.tag}>{card.tag}</p>
          <Title className={`${styles.title} ${heavy.className}`}>{card.title}</Title>
        </div>
        <div>
          <p className={styles.lead}>{card.lead}</p>
          <p className={styles.text}>{description ?? card.text}</p>
          <Link href={card.action.href} className={styles.button}>
            {card.action.label}
          </Link>
        </div>
      </div>
      <dl className={styles.columns}>
        {card.columns.map((column) => (
          <div key={column.title}>
            <dt>{column.title}</dt>
            <dd>{column.text}</dd>
          </div>
        ))}
      </dl>
    </header>
  );
}

export function Spotlight(props: { page: SpotlightPage; description?: string }) {
  return (
    <Suspense fallback={<div className={`${styles.card} ${styles.loading}`} />}>
      <Card {...props} />
    </Suspense>
  );
}
