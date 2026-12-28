"use client";

import { useState } from "react";

import { RotateCcw, SlidersHorizontal } from "lucide-react";

import {
  IMAGE_SIZE,
  MAX_RANK,
  originalImage,
  reconstructImage,
  getSvdMetrics,
  type PixelMatrix,
} from "@/lib/lab/svd";

type PixelImageProps = {
  matrix: PixelMatrix;
  label: string;
};

function PixelImage({ matrix, label }: PixelImageProps) {
  return (
    <svg
      viewBox={`0 0 ${IMAGE_SIZE} ${IMAGE_SIZE}`}
      role="img"
      aria-label={label}
      shapeRendering="crispEdges"
      className="aspect-square w-full rounded-lg border"
    >
      {matrix.map((row, rowIndex) =>
        row.map((pixel, columnIndex) => (
          <rect
            key={`${rowIndex}-${columnIndex}`}
            x={columnIndex}
            y={rowIndex}
            width={1}
            height={1}
            fill={`rgb(${pixel}, ${pixel}, ${pixel})`}
          />
        )),
      )}
    </svg>
  );
}

const DEFAULT_RANK = 3;

export function SvdExperiment() {
  const [rank, setRank] = useState(DEFAULT_RANK);

  const reconstructedImage = reconstructImage(rank);

  const metrics = getSvdMetrics(rank);

  const maxParameters = Math.max(metrics.originalParameters, MAX_RANK * (2 * IMAGE_SIZE + 1));

  return (
    <div className="min-w-0 space-y-8 rounded-2xl border bg-card p-5 sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="space-y-2">
          <p className="portfolio-label">Interactive demonstration</p>

          <h2 className="text-2xl font-semibold">Low-rank image reconstruction</h2>
        </div>

        <button
          type="button"
          onClick={() => setRank(DEFAULT_RANK)}
          className="inline-flex min-h-11 items-center gap-2 rounded-lg border px-4 py-2 text-sm font-medium hover:bg-muted"
        >
          <RotateCcw className="size-4" aria-hidden="true" />
          Reset
        </button>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <figure className="space-y-3">
          <figcaption className="text-sm font-medium">Original image</figcaption>

          <PixelImage
            matrix={originalImage}
            label="Original eight by eight grayscale matrix, with rank five"
          />

          <p className="text-xs text-muted-foreground">8 × 8 pixels · Rank {MAX_RANK}</p>
        </figure>

        <figure className="space-y-3">
          <figcaption className="text-sm font-medium">Reconstructed image</figcaption>

          <PixelImage
            matrix={reconstructedImage}
            label={`Grayscale matrix reconstructed at rank ${rank}`}
          />

          <p className="text-xs text-muted-foreground">8 × 8 pixels · Rank {rank}</p>
        </figure>
      </div>

      <div className="space-y-4 border-t pt-6">
        <div className="flex items-center justify-between gap-4">
          <label htmlFor="svd-rank" className="inline-flex items-center gap-2 text-sm font-medium">
            <SlidersHorizontal className="size-4 text-brand" aria-hidden="true" />
            Retained singular values
          </label>

          <output htmlFor="svd-rank" className="font-mono text-2xl font-semibold text-brand">
            {rank}
          </output>
        </div>

        <input
          id="svd-rank"
          type="range"
          min={1}
          max={MAX_RANK}
          step={1}
          value={rank}
          onChange={(event) => setRank(Number(event.target.value))}
          aria-valuetext={`Rank ${rank}`}
          aria-describedby="svd-rank-description"
          className="h-11 w-full cursor-pointer accent-[var(--brand)]"
        />

        <div
          aria-hidden="true"
          className="flex justify-between font-mono text-xs text-muted-foreground"
        >
          {Array.from({ length: MAX_RANK }, (_, index) => (
            <span key={index}>{index + 1}</span>
          ))}
        </div>

        <p id="svd-rank-description" className="text-sm leading-relaxed text-muted-foreground">
          Increase the rank to retain more singular components and reduce reconstruction error.
        </p>
      </div>

      <dl className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2 rounded-xl border bg-muted/40 p-4">
          <dt className="text-xs text-muted-foreground">Retained matrix energy</dt>

          <dd className="font-mono text-2xl font-semibold">
            {metrics.retainedEnergyPercentage.toFixed(2)}%
          </dd>
        </div>

        <div className="space-y-2 rounded-xl border bg-muted/40 p-4">
          <dt className="text-xs text-muted-foreground">Reconstruction RMSE</dt>

          <dd className="font-mono text-2xl font-semibold">{metrics.rmse.toFixed(2)}</dd>
        </div>

        <div className="space-y-2 rounded-xl border bg-muted/40 p-4">
          <dt className="text-xs text-muted-foreground">Original parameters</dt>

          <dd className="font-mono text-2xl font-semibold">{metrics.originalParameters}</dd>
        </div>

        <div className="space-y-2 rounded-xl border bg-muted/40 p-4">
          <dt className="text-xs text-muted-foreground">Approximation parameters</dt>

          <dd className="font-mono text-2xl font-semibold">{metrics.compressedParameters}</dd>
        </div>
      </dl>

      <div className="space-y-5 border-t pt-6">
        <h3 className="text-lg font-semibold">Parameter comparison</h3>

        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span>Original matrix</span>

            <span className="font-mono">{metrics.originalParameters}</span>
          </div>

          <div aria-hidden="true" className="h-3 overflow-hidden rounded-full bg-muted">
            <div
              className="h-full rounded-full bg-muted-foreground"
              style={{
                width: `${(metrics.originalParameters / maxParameters) * 100}%`,
              }}
            />
          </div>
        </div>

        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span>Rank-{rank} approximation</span>

            <span className="font-mono">{metrics.compressedParameters}</span>
          </div>

          <div aria-hidden="true" className="h-3 overflow-hidden rounded-full bg-muted">
            <div
              className="h-full rounded-full bg-brand"
              style={{
                width: `${(metrics.compressedParameters / maxParameters) * 100}%`,
              }}
            />
          </div>
        </div>

        <p className="font-mono text-sm">
          Parameter reduction: {metrics.parameterReduction.toFixed(2)}%
        </p>
      </div>

      <div className="space-y-2 rounded-xl border bg-muted/30 p-5">
        <p className="font-medium">
          {metrics.exactReconstruction ? "Exact reconstruction" : "Approximate reconstruction"}
        </p>

        <p className="text-sm leading-relaxed text-muted-foreground">
          {metrics.exactReconstruction
            ? "All nonzero singular components have been retained. The reconstructed matrix matches the original."
            : "Some singular components have been discarded. Increasing the rank reduces the reconstruction error."}
        </p>

        {metrics.parameterReduction <= 0 && (
          <p className="text-sm leading-relaxed text-muted-foreground">
            At this rank, the decomposition requires at least as many scalar parameters as the
            original matrix.
          </p>
        )}
      </div>

      <p className="text-xs leading-relaxed text-muted-foreground">
        This experiment uses a synthetic grayscale matrix with known singular vectors. Parameter
        counts are theoretical and do not represent actual compressed image file sizes.
      </p>
    </div>
  );
}
