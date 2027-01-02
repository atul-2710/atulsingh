import type { Day } from "@/lib/data/achievements";

import styles from "./achievements.module.css";

const LEVELS = ["rgb(255 255 255 / 0.08)", "0.3", "0.5", "0.75", "1"];

export function Heatmap({ days, colour, label }: { days: Day[]; colour: string; label: string }) {
  const max = Math.max(1, ...days.map((day) => day.count));
  const offset = days[0] ? new Date(`${days[0].date}T00:00:00Z`).getUTCDay() : 0;

  return (
    <div className={styles.scroll} role="img" aria-label={label} tabIndex={0}>
      <div className={styles.grid}>
        {Array.from({ length: offset }, (_, index) => (
          <span key={`empty-${index}`} />
        ))}
        {days.map((day, index) => {
          const level = day.count === 0 ? 0 : Math.ceil((day.count / max) * 4);
          return (
            <span
              key={day.date}
              title={`${day.date}: ${day.count}`}
              className={styles.cell}
              style={{
                background: level === 0 ? LEVELS[0] : colour,
                ["--level" as string]: level === 0 ? 1 : LEVELS[level],
                animationDelay: `${Math.floor(index / 7) * 18}ms`,
              }}
            />
          );
        })}
      </div>
    </div>
  );
}
