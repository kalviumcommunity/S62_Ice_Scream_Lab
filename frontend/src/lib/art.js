import { BASES, PANTRY } from '../data/flavors'
import { blendTaste } from './archive'

const find = (list, name) => list.find((item) => item.name === name)

// Works out what to draw. Starting batches carry their own art, mixes are built from their ingredients.
export function artFor(flavor) {
  if (flavor.art) return flavor.art
  const [base, ...rest] = flavor.ingredients
  const items = rest.map((name) => find(PANTRY, name)).filter(Boolean)
  const sauces = items.filter((item) => item.kind === 'sauce')
  return {
    base: find(BASES, base)?.color ?? BASES[0].color,
    vessel: flavor.vessel ?? 'bowl',
    backdrop: '#f3e3cf',
    sauce: sauces[0]?.color,
    ripple: sauces[1]?.color,
    toppings: [...items.filter((item) => item.kind !== 'sauce'), ...sauces.slice(2).map((item) => ({ ...item, kind: 'ball' }))],
  }
}

export function tasteFor(flavor) {
  if (flavor.taste) return flavor.taste
  const [base, ...rest] = flavor.ingredients
  return blendTaste([find(BASES, base), ...rest.map((name) => find(PANTRY, name))].filter(Boolean).map((item) => item.taste))
}
