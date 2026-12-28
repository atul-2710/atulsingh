import "server-only";

import { createPublicClient } from "@/lib/supabase/public-client";

export type PublicationKind = "project" | "article";

export type Publication = {
  id: string;
  slug: string;
  title: string;
  summary: string;
  published_at: string;
};

export type PublicationResult =
  | {
      status: "success";
      items: Publication[];
    }
  | {
      status: "unavailable";
      items: [];
    };

export async function getPublications(kind: PublicationKind): Promise<PublicationResult> {
  try {
    const supabase = createPublicClient();

    const { data, error } = await supabase
      .from("portfolio_publications")
      .select("id, slug, title, summary, published_at")
      .eq("kind", kind)
      .eq("is_published", true)
      .order("published_at", {
        ascending: false,
      })
      .limit(20)
      .abortSignal(AbortSignal.timeout(5000));

    if (error) {
      console.warn("[portfolio] Publication retrieval failed.");

      return {
        status: "unavailable",
        items: [],
      };
    }

    return {
      status: "success",
      items: data ?? [],
    };
  } catch {
    console.warn("[portfolio] Public data service unavailable.");

    return {
      status: "unavailable",
      items: [],
    };
  }
}
