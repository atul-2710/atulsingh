import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import { PortfolioPage } from "@/components/shared/portfolio-page";
import { SvdExperiment } from "@/components/lab/svd-experiment";

import { getPageMetadata } from "@/lib/config/seo";
import { siteConfig } from "@/lib/config/site";

const title = "Image Compression using SVD";

const description =
  "An interactive exploration of singular value decomposition, matrix rank and grayscale image reconstruction.";

const canonical = new URL("/lab/svd-image-compression", siteConfig.url).href;

const baseMetadata = getPageMetadata("/lab");

export const metadata: Metadata = {
  ...baseMetadata,

  title,
  description,

  alternates: {
    canonical,
  },

  robots: {
    index: false,
    follow: false,
  },

  openGraph: {
    ...baseMetadata.openGraph,
    title: `${title} | Atul Singh`,
    description,
    url: canonical,
  },

  twitter: {
    ...baseMetadata.twitter,
    title: `${title} | Atul Singh`,
    description,
  },
};

export default function SvdExperimentPage() {
  return (
    <PortfolioPage title={title} description={description}>
      <div className="min-w-0 space-y-12">
        <Link
          href="/lab"
          className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-brand hover:underline"
        >
          <ArrowLeft className="size-4" aria-hidden="true" />
          All experiments
        </Link>

        <section aria-labelledby="svd-introduction" className="max-w-3xl space-y-5">
          <p className="portfolio-label">Computational mathematics</p>

          <h2 id="svd-introduction" className="text-3xl font-semibold tracking-tight">
            When mathematics meets images.
          </h2>

          <p className="portfolio-copy">
            An image can be represented as a matrix of pixel intensity values. Singular Value
            Decomposition allows that matrix to be represented using a combination of simpler
            rank-one components.
          </p>

          <p className="portfolio-copy">
            By retaining only the most significant components, it is possible to approximate the
            original image while reducing the number of required parameters in suitable cases.
          </p>
        </section>

        <SvdExperiment />

        <section aria-labelledby="svd-explanation" className="max-w-3xl space-y-6 border-t pt-10">
          <h2 id="svd-explanation" className="portfolio-heading">
            How it works
          </h2>

          <p className="portfolio-copy">
            Singular Value Decomposition expresses a matrix as the product of two orthogonal factors
            and a diagonal matrix containing its singular values.
          </p>

          <div className="rounded-xl border bg-card p-6 text-center">
            <p className="font-mono text-xl">A = UΣVᵀ</p>
          </div>

          <p className="portfolio-copy">
            A truncated decomposition retains only the largest singular values and their associated
            vectors. This produces a lower-rank approximation of the original matrix.
          </p>

          <h3 className="text-lg font-semibold">Parameter requirements</h3>

          <div className="space-y-3 rounded-xl border bg-card p-5">
            <p className="text-sm text-muted-foreground">Original matrix:</p>

            <p className="font-mono">m × n</p>

            <p className="text-sm text-muted-foreground">Rank-k decomposition:</p>

            <p className="font-mono">k × (m + n + 1)</p>
          </div>

          <h3 className="text-lg font-semibold">Retained energy and reconstruction error</h3>

          <p className="portfolio-copy">
            Retained energy measures the proportion of squared singular values preserved in the
            approximation.
          </p>

          <p className="portfolio-copy">
            Root mean square error measures the difference between the original and reconstructed
            pixel values.
          </p>
        </section>

        <section aria-labelledby="svd-limitations" className="max-w-3xl space-y-5 border-t pt-10">
          <h2 id="svd-limitations" className="portfolio-heading">
            Limitations
          </h2>

          <ul className="list-disc space-y-3 pl-6 text-sm leading-relaxed text-muted-foreground">
            <li>The experiment uses a synthetic grayscale image with known singular vectors.</li>

            <li>Arbitrary image uploads and numerical SVD computation are not implemented.</li>

            <li>
              Scalar parameter counts do not directly correspond to compressed image file sizes.
            </li>

            <li>
              Retained matrix energy does not directly measure human perception of image quality.
            </li>
          </ul>
        </section>

        <div className="border-t pt-6">
          <Link
            href="/lab"
            className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-brand hover:underline"
          >
            <ArrowLeft className="size-4" aria-hidden="true" />
            Back to the Lab
          </Link>
        </div>
      </div>
    </PortfolioPage>
  );
}
