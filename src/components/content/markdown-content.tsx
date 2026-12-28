import "server-only";

import Markdown from "react-markdown";
import remarkGfm from "remark-gfm";

import styles from "./markdown.module.css";

export function MarkdownContent({ content }: { content: string }) {
  return (
    <div className={styles.content}>
      <Markdown
        remarkPlugins={[remarkGfm]}
        skipHtml
        disallowedElements={["img"]}
        components={{
          h1: ({ children }) => <h2>{children}</h2>,

          table: ({ children }) => (
            <div
              className={styles.tableWrapper}
              role="region"
              aria-label="Scrollable data table"
              tabIndex={0}
            >
              <table>{children}</table>
            </div>
          ),
        }}
      >
        {content}
      </Markdown>
    </div>
  );
}
