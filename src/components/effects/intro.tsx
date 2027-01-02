"use client";

import { useEffect } from "react";

import styles from "./intro.module.css";

const KEY = "atul-intro-seen";
const SKIP = `try{if(sessionStorage.getItem("${KEY}"))document.documentElement.dataset.introSeen="1"}catch(e){}`;

// Plays once per visit. It is pure CSS, so it can never get stuck.
export function Intro() {
  useEffect(() => {
    const timer = window.setTimeout(() => {
      document.documentElement.dataset.introSeen = "1";
      try {
        window.sessionStorage.setItem(KEY, "1");
      } catch {
        // Without storage the intro simply plays again next time.
      }
    }, 2200);

    return () => window.clearTimeout(timer);
  }, []);

  return (
    <>
      {/* Runs on a full page load only; React ignores it during client navigation. */}
      <script
        type={typeof window === "undefined" ? "text/javascript" : "text/plain"}
        suppressHydrationWarning
        dangerouslySetInnerHTML={{ __html: SKIP }}
      />
      <div className={styles.intro} aria-hidden="true">
        <div className={styles.top} />
        <div className={styles.bottom} />
        <div className={styles.centre}>
          <svg viewBox="0 0 240 60" className={styles.stroke}>
            <path d="M8 40 C 50 2, 90 62, 128 30 S 200 6, 232 26" pathLength={1} />
          </svg>
          <span className={styles.count} />
        </div>
      </div>
    </>
  );
}
