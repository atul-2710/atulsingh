export type PublicationKind = "project" | "article";

export type Publication = {
  id: string;
  slug: string;
  title: string;
  summary: string;
  published_at: string;
};

export type PublicationDetail = Publication & {
  kind: PublicationKind;
  body_markdown: string;
  tags: string[];
  tech_stack: string[];
  repository_url: string | null;
  demo_url: string | null;
  is_featured: boolean;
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

export type PublicationDetailResult =
  | {
      status: "success";
      item: PublicationDetail;
    }
  | {
      status: "not-found";
    }
  | {
      status: "unavailable";
    };
export type ProjectCard = Publication & {
  tags: string[];
  tech_stack: string[];
  is_featured: boolean;
};

export type ProjectCardResult =
  | {
      status: "success";
      items: ProjectCard[];
    }
  | {
      status: "unavailable";
      items: [];
    };
export type ArticleCard = Publication & {
  tags: string[];
};

export type ArticleCardResult =
  | {
      status: "success";
      items: ArticleCard[];
    }
  | {
      status: "unavailable";
      items: [];
    };
