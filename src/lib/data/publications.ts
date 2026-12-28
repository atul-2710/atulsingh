import "server-only";

import { createPublicClient } from "@/lib/supabase/public-client";

import type {
  Publication,
  PublicationKind,
  PublicationResult,
  PublicationDetailResult,
  ArticleCardResult,
  ProjectCardResult,
} from "@/types/publication";

// Preserve compatibility with existing components.
export type {
  Publication,
  PublicationKind,
  PublicationResult,
  PublicationDetail,
  PublicationDetailResult,
  ProjectCardResult,
} from "@/types/publication";

const SUMMARY_FIELDS = "id, slug, title, summary, published_at";

const DETAIL_FIELDS =
  "id, kind, slug, title, summary, published_at, body_markdown, tags, tech_stack, repository_url, demo_url, is_featured";

const REQUEST_TIMEOUT = 5000;

// Retrieve lightweight publication summaries.

export async function getPublications(kind: PublicationKind): Promise<PublicationResult> {
  try {
    const supabase = createPublicClient();

    const { data, error } = await supabase
      .from("portfolio_publications")
      .select(SUMMARY_FIELDS)
      .eq("kind", kind)
      .eq("is_published", true)
      .order("published_at", {
        ascending: false,
      })
      .limit(20)
      .abortSignal(AbortSignal.timeout(REQUEST_TIMEOUT));

    if (error) {
      console.warn("[portfolio] Publication retrieval failed.");

      return {
        status: "unavailable",
        items: [],
      };
    }

    const items: Publication[] = data ?? [];

    return {
      status: "success",
      items,
    };
  } catch {
    console.warn("[portfolio] Public data service unavailable.");

    return {
      status: "unavailable",
      items: [],
    };
  }
}

// Retrieve one complete publication.

export async function getPublicationBySlug(
  kind: PublicationKind,
  slug: string,
): Promise<PublicationDetailResult> {
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug)) {
    return {
      status: "not-found",
    };
  }

  try {
    const supabase = createPublicClient();

    const { data, error } = await supabase
      .from("portfolio_publications")
      .select(DETAIL_FIELDS)
      .eq("kind", kind)
      .eq("slug", slug)
      .eq("is_published", true)
      .abortSignal(AbortSignal.timeout(REQUEST_TIMEOUT))
      .maybeSingle();

    if (error) {
      console.warn("[portfolio] Publication detail retrieval failed.");

      return {
        status: "unavailable",
      };
    }

    if (!data || typeof data.body_markdown !== "string" || !data.body_markdown.trim()) {
      return {
        status: "not-found",
      };
    }

    return {
      status: "success",
      item: {
        id: data.id,
        kind,
        slug: data.slug,
        title: data.title,
        summary: data.summary,
        published_at: data.published_at,
        body_markdown: data.body_markdown,
        tags: data.tags,
        tech_stack: data.tech_stack,
        repository_url: data.repository_url,
        demo_url: data.demo_url,
        is_featured: data.is_featured,
      },
    };
  } catch {
    console.warn("[portfolio] Publication detail service unavailable.");

    return {
      status: "unavailable",
    };
  }
}

// Retrieve explicitly featured project summaries.

export async function getFeaturedProjects(limit = 3): Promise<PublicationResult> {
  try {
    const supabase = createPublicClient();

    const safeLimit = Number.isFinite(limit) ? Math.max(1, Math.min(6, Math.floor(limit))) : 3;

    const { data, error } = await supabase
      .from("portfolio_publications")
      .select(SUMMARY_FIELDS)
      .eq("kind", "project")
      .eq("is_published", true)
      .eq("is_featured", true)
      .order("published_at", {
        ascending: false,
      })
      .limit(safeLimit)
      .abortSignal(AbortSignal.timeout(REQUEST_TIMEOUT));

    if (error) {
      console.warn("[portfolio] Featured project retrieval failed.");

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
    console.warn("[portfolio] Featured project service unavailable.");

    return {
      status: "unavailable",
      items: [],
    };
  }
}
export async function getProjectCards({
  featuredOnly = false,
  limit = 20,
}: {
  featuredOnly?: boolean;
  limit?: number;
} = {}): Promise<ProjectCardResult> {
  try {
    const supabase = createPublicClient();

    const safeLimit = Number.isFinite(limit) ? Math.max(1, Math.min(20, Math.floor(limit))) : 20;

    let query = supabase
      .from("portfolio_publications")
      .select("id, slug, title, summary, published_at, tags, tech_stack, is_featured")
      .eq("kind", "project")
      .eq("is_published", true)
      .not("body_markdown", "is", null);

    if (featuredOnly) {
      query = query.eq("is_featured", true);
    }

    const { data, error } = await query
      .order("is_featured", { ascending: false })
      .order("published_at", { ascending: false })
      .order("id", { ascending: true })
      .limit(safeLimit)
      .abortSignal(AbortSignal.timeout(REQUEST_TIMEOUT));

    if (error) {
      console.warn("[portfolio] Project retrieval failed.");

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
    console.warn("[portfolio] Project service unavailable.");

    return {
      status: "unavailable",
      items: [],
    };
  }
}
export async function getArticleCards(limit = 20): Promise<ArticleCardResult> {
  try {
    const supabase = createPublicClient();

    const safeLimit = Number.isFinite(limit) ? Math.max(1, Math.min(50, Math.floor(limit))) : 20;

    const { data, error } = await supabase
      .from("portfolio_publications")
      .select("id, slug, title, summary, published_at, tags")
      .eq("kind", "article")
      .eq("is_published", true)
      .not("body_markdown", "is", null)
      .order("published_at", { ascending: false })
      .order("id", { ascending: true })
      .limit(safeLimit)
      .abortSignal(AbortSignal.timeout(REQUEST_TIMEOUT));

    if (error) {
      console.warn("[portfolio] Article retrieval failed.");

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
    console.warn("[portfolio] Article service unavailable.");

    return {
      status: "unavailable",
      items: [],
    };
  }
}
