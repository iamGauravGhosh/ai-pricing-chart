/**
 * Compute Q1, Q2 (median) and Q3 for a numeric array.
 * Always returns numbers (never null).
 *
 * Behavior:
 * - [] => {0,0,0} (adjustable)
 * - [x] => {x,x,x}
 * - [a,b] => {min, mean, max}
 * - Uses Tukey method for splitting halves.
 */
export function quartiles(values: number[]): {
  q1: number
  q2: number
  q3: number
} {
  // Helper: median of a sorted array (assumes length > 0)
  const median = (arr: number[]): number => {
    const n = arr.length
    const mid = Math.floor(n / 2)
    return n % 2 === 1 ? arr[mid] : (arr[mid - 1] + arr[mid]) / 2
  }

  // Filter non-finite values and sort ascending
  const data = values.filter(Number.isFinite).slice().sort((a, b) => a - b)

  if (data.length === 0) {
    // choose a safe numeric default for empty input; change if you prefer NaN or throw
    return { q1: 0, q2: 0, q3: 0 }
  }

  if (data.length === 1) {
    const v = data[0]
    return { q1: v, q2: v, q3: v }
  }

  if (data.length === 2) {
    const a = data[0], b = data[1]
    const q2 = (a + b) / 2
    return { q1: a, q2, q3: b }
  }

  const n = data.length
  const q2 = median(data)

  // Split into lower and upper halves using Tukey's method:
  // - if n is odd, exclude the median element
  // - if n is even, lower is first n/2, upper is last n/2
  let lower: number[]
  let upper: number[]

  if (n % 2 === 0) {
    lower = data.slice(0, n / 2)
    upper = data.slice(n / 2)
  } else {
    const mid = Math.floor(n / 2)
    lower = data.slice(0, mid)     // excludes median
    upper = data.slice(mid + 1)    // excludes median
  }

  // If for any reason a half is empty (shouldn't happen for n>=3), fallback to q2
  const q1 = lower.length > 0 ? median(lower) : q2
  const q3 = upper.length > 0 ? median(upper) : q2

  return { q1, q2, q3 }
}
