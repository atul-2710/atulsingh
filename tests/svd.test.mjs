import assert from "node:assert/strict";
import test from "node:test";

import {
  IMAGE_SIZE,
  MAX_RANK,
  originalImage,
  reconstructImage,
  getSvdMetrics,
} from "../src/lib/lab/svd.ts";

test("reconstructed matrix has correct dimensions", () => {
  const matrix = reconstructImage(3);

  assert.equal(matrix.length, IMAGE_SIZE);

  for (const row of matrix) {
    assert.equal(row.length, IMAGE_SIZE);
  }
});

test("pixel values remain within grayscale range", () => {
  for (let rank = 1; rank <= MAX_RANK; rank++) {
    const matrix = reconstructImage(rank);

    for (const row of matrix) {
      for (const pixel of row) {
        assert.ok(pixel >= 0 && pixel <= 255);
      }
    }
  }
});

test("full rank reconstructs the original image", () => {
  assert.deepEqual(reconstructImage(MAX_RANK), originalImage);
});

test("full rank has zero reconstruction error", () => {
  const metrics = getSvdMetrics(MAX_RANK);

  assert.equal(metrics.rmse, 0);

  assert.equal(metrics.retainedEnergyPercentage, 100);

  assert.equal(metrics.exactReconstruction, true);
});

test("reconstruction error decreases with rank", () => {
  for (let rank = 1; rank < MAX_RANK; rank++) {
    assert.ok(getSvdMetrics(rank + 1).rmse < getSvdMetrics(rank).rmse);
  }
});

test("reported error matches actual pixel error", () => {
  for (let rank = 1; rank <= MAX_RANK; rank++) {
    const matrix = reconstructImage(rank);

    let squaredError = 0;

    for (let row = 0; row < IMAGE_SIZE; row++) {
      for (let column = 0; column < IMAGE_SIZE; column++) {
        squaredError += (originalImage[row][column] - matrix[row][column]) ** 2;
      }
    }

    const actualRmse = Math.sqrt(squaredError / (IMAGE_SIZE * IMAGE_SIZE));

    assert.ok(Math.abs(actualRmse - getSvdMetrics(rank).rmse) < 1e-10);
  }
});

test("parameter calculation is correct", () => {
  assert.equal(getSvdMetrics(1).compressedParameters, 17);

  assert.equal(getSvdMetrics(3).compressedParameters, 51);

  assert.equal(getSvdMetrics(5).compressedParameters, 85);
});

test("invalid rank values are normalized", () => {
  assert.equal(getSvdMetrics(-10).rank, 1);

  assert.equal(getSvdMetrics(100).rank, MAX_RANK);

  assert.equal(getSvdMetrics(NaN).rank, 1);

  assert.equal(getSvdMetrics(2.8).rank, 2);
});
