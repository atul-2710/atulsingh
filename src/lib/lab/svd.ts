export const IMAGE_SIZE = 8;

export const SINGULAR_VALUES = [1024, 384, 192, 96, 48] as const;

export const MAX_RANK = SINGULAR_VALUES.length;

export type PixelMatrix = number[][];

function basis(index: number, component: number) {
  let value = index & component;
  let parity = 0;

  while (value > 0) {
    parity ^= value & 1;
    value >>= 1;
  }

  return parity === 0 ? 1 : -1;
}

function normalizeRank(rank: number): number {
  if (!Number.isFinite(rank)) {
    return 1;
  }

  return Math.max(1, Math.min(MAX_RANK, Math.floor(rank)));
}

export function reconstructImage(rank: number): PixelMatrix {
  const safeRank = normalizeRank(rank);

  return Array.from({ length: IMAGE_SIZE }, (_, row) =>
    Array.from({ length: IMAGE_SIZE }, (_, column) => {
      let pixel = 0;

      for (let component = 0; component < safeRank; component++) {
        pixel +=
          (SINGULAR_VALUES[component] * basis(row, component) * basis(column, component)) /
          IMAGE_SIZE;
      }

      return pixel;
    }),
  );
}

export const originalImage = reconstructImage(MAX_RANK);

export function getSvdMetrics(rank: number) {
  const safeRank = normalizeRank(rank);

  const totalEnergy = SINGULAR_VALUES.reduce((sum, value) => sum + value ** 2, 0);

  const retainedEnergy = SINGULAR_VALUES.slice(0, safeRank).reduce(
    (sum, value) => sum + value ** 2,
    0,
  );

  const discardedEnergy = SINGULAR_VALUES.slice(safeRank).reduce(
    (sum, value) => sum + value ** 2,
    0,
  );

  const originalParameters = IMAGE_SIZE * IMAGE_SIZE;

  const compressedParameters = safeRank * (2 * IMAGE_SIZE + 1);

  const parameterReduction = (1 - compressedParameters / originalParameters) * 100;

  const rmse = Math.sqrt(discardedEnergy / originalParameters);

  return {
    rank: safeRank,

    originalParameters,

    compressedParameters,

    parameterReduction,

    retainedEnergyPercentage: (retainedEnergy / totalEnergy) * 100,

    rmse,

    exactReconstruction: safeRank === MAX_RANK,
  };
}
