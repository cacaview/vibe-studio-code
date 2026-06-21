/** 从数组中随机选取一个元素 */
export function pick<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)]
}

/** 从数组中随机选取 N 个不重复元素 */
export function pickN<T>(arr: T[], n: number): T[] {
  const shuffled = [...arr].sort(() => Math.random() - 0.5)
  return shuffled.slice(0, Math.min(n, arr.length))
}

/** 加权随机：weights 与 items 等长，返回按权重选取的索引 */
export function weightedRandom(weights: number[]): number {
  const total = weights.reduce((a, b) => a + b, 0)
  let r = Math.random() * total
  for (let i = 0; i < weights.length; i++) {
    r -= weights[i]
    if (r <= 0) return i
  }
  return weights.length - 1
}

/** 生成 [min, max) 范围内的随机整数 */
export function randInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min)) + min
}

/** 生成 [min, max] 范围内的随机浮点数 */
export function randFloat(min: number, max: number): number {
  return Math.random() * (max - min) + min
}
