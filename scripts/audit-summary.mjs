import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const label = process.argv[2] ?? "latest";
const directory = `reports/lighthouse/${label}`;

const files = readdirSync(directory)
  .filter((file) => file.endsWith(".report.json"))
  .sort();

const rows = files.map((file) => {
  const report = JSON.parse(readFileSync(join(directory, file), "utf8"));

  const score = (category) => {
    const value = report.categories?.[category]?.score;
    return typeof value === "number" ? Math.round(value * 100) : "N/A";
  };

  return {
    Page: file.replace(".report.json", ""),
    Performance: score("performance"),
    Accessibility: score("accessibility"),
    "Best Practices": score("best-practices"),
    SEO: score("seo"),
    LCP: report.audits?.["largest-contentful-paint"]?.displayValue,
    CLS: report.audits?.["cumulative-layout-shift"]?.displayValue,
    TBT: report.audits?.["total-blocking-time"]?.displayValue,
  };
});

console.table(rows);
