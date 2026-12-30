import { useState } from 'react'
import { useReducedMotion } from 'motion/react'
import * as M from 'motion/react-m'

const COLORS = ['#8f2409', '#aff084', '#f3a9ab', '#e9b91e', '#d79a55']
const random = (min, max) => min + Math.random() * (max - min)

// A small pop around a button.
export const SprinklePop = () => (
  <span aria-hidden="true" className="pointer-events-none absolute left-5 top-1/2">
    {Array.from({ length: 10 }, (_, index) => {
      const angle = (index / 10) * Math.PI * 2
      return (
        <M.span
          key={index}
          className="absolute h-1 w-2.5 rounded-full"
          style={{ background: COLORS[index % COLORS.length], rotate: (angle * 180) / Math.PI }}
          initial={{ x: 0, y: 0, opacity: 1 }}
          animate={{ x: Math.cos(angle) * 34, y: Math.sin(angle) * 34, opacity: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
        />
      )
    })}
  </span>
)

// Rains over the whole page once, to celebrate a new batch.
export const SprinkleRain = () => {
  const still = useReducedMotion()
  const [pieces] = useState(() =>
    Array.from({ length: 60 }, (_, id) => ({ id, left: random(0, 100), delay: random(0, 0.7), duration: random(1.6, 2.8), turn: random(-360, 360), drift: random(-60, 60) })),
  )
  if (still) return null
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-50 overflow-hidden">
      {pieces.map(({ id, left, delay, duration, turn, drift }) => (
        <M.span
          key={id}
          className="absolute -top-4 h-1.5 w-4 rounded-full"
          style={{ left: `${left}%`, background: COLORS[id % COLORS.length] }}
          initial={{ y: 0, rotate: turn }}
          animate={{ y: '105vh', x: drift, rotate: turn * 2 }}
          transition={{ duration, delay, ease: 'easeIn' }}
        />
      ))}
    </div>
  )
}
