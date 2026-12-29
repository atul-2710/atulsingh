import "server-only";

import type { SupabaseClient } from "@supabase/supabase-js";

import { nowContent } from "@/lib/config/now";
import { createPublicClient } from "@/lib/supabase/public-client";

type NowContent = typeof nowContent;

const isText = (value: unknown): value is string => typeof value === "string";

const isEntry = (value: unknown) => {
  const entry = value as { title?: unknown; description?: unknown } | null;
  return isText(entry?.title) && isText(entry?.description);
};

function isNowContent(value: unknown): value is NowContent {
  const content = value as Partial<NowContent> | null;

  return Boolean(
    content &&
    isText(content.updatedAt) &&
    !Number.isNaN(Date.parse(content.updatedAt)) &&
    isText(content.introduction) &&
    isText(content.closingNote) &&
    isEntry(content.focus) &&
    Array.isArray(content.horizon) &&
    content.horizon.every(isText) &&
    Array.isArray(content.sections) &&
    content.sections.every(
      (section) =>
        isEntry(section) &&
        isText(section.id) &&
        Array.isArray(section.activities) &&
        section.activities.every(isEntry),
    ),
  );
}

// Falls back to the static content if the record is missing or unreadable.
export async function getNowContent(): Promise<NowContent> {
  try {
    const supabase = createPublicClient() as unknown as SupabaseClient;
    const { data, error } = await supabase
      .from("portfolio_now")
      .select("content")
      .abortSignal(AbortSignal.timeout(5000))
      .maybeSingle();

    if (error) console.warn("[portfolio] Now retrieval failed.");

    return isNowContent(data?.content) ? data.content : nowContent;
  } catch {
    console.warn("[portfolio] Public data service unavailable.");
    return nowContent;
  }
}
