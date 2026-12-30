import * as M from 'motion/react-m'
import { chaosOf, TASTES } from '../lib/archive'

const point = (axis, value) => {
  const angle = (axis / TASTES.length) * Math.PI * 2 - Math.PI / 2
  const radius = (value / 5) * 62
  return [100 + Math.cos(angle) * radius, 88 + Math.sin(angle) * radius]
}
const ring = (values) => `M${values.map((value, axis) => point(axis, value).map((n) => n.toFixed(1)).join(' ')).join('L')}Z`
const same = (value) => ring(TASTES.map(() => value))

// Five tastes as a star chart, plus how alarming the whole thing is.
const TasteChart = ({ taste, className = '' }) => {
  const chaos = chaosOf(taste)
  // Keeps a visible point in the middle when a taste is missing.
  const shape = ring(taste.map((value) => Math.max(value, 0.35)))

  return (
    <div className={className}>
      <svg viewBox="0 0 200 172" className="mx-auto w-full max-w-[15rem]" role="img" aria-label={TASTES.map((name, axis) => `${name} ${taste[axis]} of 5`).join(', ')}>
        {[1, 2, 3, 4, 5].map((value) => <path key={value} d={same(value)} fill={value === 5 ? '#f9f4ec' : 'none'} stroke="#e6d0c8" />).reverse()}
        {TASTES.map((name, axis) => {
          const [x, y] = point(axis, 5)
          const [labelX, labelY] = point(axis, 6.2)
          return (
            <g key={name}>
              <line x1="100" y1="88" x2={x} y2={y} stroke="#e6d0c8" />
              <text x={labelX} y={labelY + 3} textAnchor="middle" className="fill-cocoa font-mono text-[9px]">{name}</text>
            </g>
          )
        })}
        <M.path
          initial={{ d: same(0.35) }}
          animate={{ d: shape }}
          transition={{ type: 'spring', stiffness: 120, damping: 14 }}
          fill="#8f2409"
          fillOpacity=".2"
          stroke="#8f2409"
          strokeWidth="2"
          strokeLinejoin="round"
        />
      </svg>
      <div className="mt-3">
        <p className="flex justify-between gap-3 text-sm">
          <span className="font-semibold">Chaos level</span>
          <span className="text-rust">{chaos.label}</span>
        </p>
        <div className="mt-1.5 h-2.5 overflow-hidden rounded-full bg-shell" role="meter" aria-label="Chaos level" aria-valuemin={0} aria-valuemax={100} aria-valuenow={chaos.percent} aria-valuetext={chaos.label}>
          <M.div className="h-full origin-left rounded-full bg-rust" initial={{ scaleX: 0 }} animate={{ scaleX: chaos.percent / 100 }} transition={{ type: 'spring', stiffness: 90, damping: 16 }} />
        </div>
      </div>
    </div>
  )
}

export default TasteChart
