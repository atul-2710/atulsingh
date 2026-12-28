import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { LandingAtmosphere } from "@/components/effects/landing-atmosphere";
import { LandingInfo } from "@/components/home/landing-info";
import { publicProfile } from "@/lib/config/profile";

import styles from "./landing.module.css";

export function LandingHero() {
  return (
    <LandingAtmosphere>
      <LandingInfo />

      <section aria-labelledby="hero-heading" className={styles.content}>
        <h1 id="hero-heading" className={styles.heading}>
          {publicProfile.name}
        </h1>

        <p className={styles.lede}>{publicProfile.tagline}</p>

        <p className={styles.meta}>{publicProfile.headline}</p>

        <div className={styles.actions}>
          <Link href="/work" className={styles.primaryAction}>
            Explore my work
            <ArrowUpRight size={18} aria-hidden="true" />
          </Link>

          <Link href="/about" className={styles.secondaryAction}>
            About me
          </Link>
        </div>
      </section>
    </LandingAtmosphere>
  );
}
