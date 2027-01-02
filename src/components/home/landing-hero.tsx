import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { DreamCanvas } from "@/components/effects/dream-canvas";
import { Magnetic } from "@/components/effects/magnetic";
import { LandingInfo } from "@/components/home/landing-info";
import { publicProfile } from "@/lib/config/profile";

import styles from "./landing.module.css";

export function LandingHero() {
  return (
    <div className={styles.scene}>
      <div className={styles.mist} aria-hidden="true" />
      <DreamCanvas className={styles.canvas} />
      <svg
        className={styles.serpent}
        viewBox="0 0 1200 500"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          d="M-40 380 C 160 140, 330 520, 560 300 S 900 40, 1010 220 S 1150 330, 1260 120"
          pathLength={1}
        />
      </svg>

      <LandingInfo />

      <section aria-labelledby="hero-heading" className={styles.content}>
        <p className={styles.meta}>{publicProfile.headline}</p>

        <h1 id="hero-heading" className={styles.heading}>
          <span>{publicProfile.name}</span>
        </h1>

        <p className={styles.lede}>{publicProfile.tagline}</p>

        <div className={styles.actions}>
          <Magnetic>
            <Link href="/work" className={styles.primaryAction}>
              Explore my work
              <ArrowUpRight size={18} aria-hidden="true" />
            </Link>
          </Magnetic>
          <Magnetic>
            <Link href="/about" className={styles.secondaryAction}>
              About me
            </Link>
          </Magnetic>
        </div>
      </section>
    </div>
  );
}
