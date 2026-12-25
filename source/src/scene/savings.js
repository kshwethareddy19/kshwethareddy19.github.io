// Maya is made up, and so are her numbers. The height of the hill is the money she has at each age.
export const firstAge = 22
export const lastAge = 85
export const monthlyIncome = 4500

const startsWork = 25
const canSaveExtra = 50
const stopsWork = 65

// Yearly growth in percent while she works. Good and bad years take turns, so the hill has bumps.
const growth = [
  9, 4, 12, -3, 7, 10, 2, 6, -8, 14, 9, 5, 3, 11, -2, 8, 6, 4, 10, -10, 13, 7, 5, 9, 1, 8, -4, 12, 6, 5, 9, 3, 7, -6, 11, 8,
  4, 10, 5, 6,
]

const byYear = [0]
for (let age = startsWork; age < 100; age++) {
  const before = byYear.at(-1)
  if (age < stopsWork) {
    const saved = 48000 * 1.03 ** (age - startsWork) * 0.08 + (age >= canSaveExtra ? 5000 : 0)
    byYear.push(before * (1 + growth[age - startsWork] / 100) + saved)
  } else {
    byYear.push(before * 1.04 - monthlyIncome * 12)
  }
}

// A smooth line through the yearly numbers
export function savedAt(age) {
  const t = age - startsWork
  if (t <= 0) return 0
  const i = Math.min(Math.floor(t), byYear.length - 2)
  const f = t - i
  const [a, b, c, d] = [byYear[Math.max(0, i - 1)], byYear[i], byYear[i + 1], byYear[Math.min(byYear.length - 1, i + 2)]]
  const curve = b + 0.5 * f * (c - a + f * (2 * a - 5 * b + 4 * c - d + f * (3 * (b - c) + d - a)))
  return Math.max(0, curve)
}

export const mostSaved = savedAt(stopsWork)

const dollars = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 })
export const money = (n) => dollars.format(n)
// 214387 becomes $214,000, because the drawing is not that exact
export const roundMoney = (n) => money(n < 10000 ? Math.round(n / 100) * 100 : Math.round(n / 1000) * 1000)
