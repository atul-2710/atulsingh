import { LandingAtmosphere } from "@/components/effects/landing-atmosphere";
import { LandingInfo } from "@/components/home/landing-info";
import styles from "./landing.module.css";

export function LandingHero() {
  return (
    <LandingAtmosphere>
      <LandingInfo />
      <main id="main-content" tabIndex={-1} className={styles.content}>
        <h1 className={styles.heading}>Atul Singh</h1>
        <p className={styles.lede}>Building my corner of the internet.</p>
        <p className={styles.meta}>
          Portfolio coming soon. Meanwhile, find my code on{" "}
          <a href="https://github.com/atul-2710" target="_blank" rel="noopener noreferrer">
            GitHub
          </a>{" "}
          or connect on{" "}
          <a
            href="https://www.linkedin.com/in/atul-singh2710"
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn
          </a>
          .
        </p>
      </main>
    </LandingAtmosphere>
  );
}
