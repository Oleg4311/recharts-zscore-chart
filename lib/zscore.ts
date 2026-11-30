export function mean(arr: number[]) {
  return arr.reduce((a, b) => a + b, 0) / arr.length
}

// Population standard deviation (divides by n).
export function stdDev(arr: number[]) {
  const m = mean(arr)
  return Math.sqrt(arr.reduce((acc, v) => acc + Math.pow(v - m, 2), 0) / arr.length)
}

export function addZScore<K extends string, T extends Record<K, number>>(
  data: T[],
  key: K,
): (T & Partial<Record<`${K}Z`, number>>)[] {
  const values = data.map((d) => d[key])
  const m = mean(values)
  const sd = stdDev(values)
  return data.map((d) => ({
    ...d,
    // A constant series has no deviation, so every z-score is 0.
    [`${key}Z`]: sd === 0 ? 0 : (d[key] - m) / sd,
  })) as (T & Partial<Record<`${K}Z`, number>>)[]
}

export function isOutlier(z: number | undefined) {
  return Math.abs(z ?? 0) > 1
}
