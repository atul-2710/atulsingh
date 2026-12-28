const WORDS_PER_MINUTE = 200;

export function getReadingTime(markdown: string): number {
  const plainText = markdown
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/~~~[\s\S]*?~~~/g, " ")
    .replace(/!\[[^\]]*\]\([^)]*\)/g, " ")
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
    .replace(/https?:\/\/\S+/g, " ")
    .replace(/[#*_`>|~]/g, " ")
    .trim();

  const wordCount = plainText ? plainText.split(/\s+/).length : 0;

  return Math.max(1, Math.ceil(wordCount / WORDS_PER_MINUTE));
}

export function formatPublicationDate(value: string): string {
  return new Intl.DateTimeFormat("en-IN", {
    dateStyle: "long",
    timeZone: "Asia/Kolkata",
  }).format(new Date(value));
}
