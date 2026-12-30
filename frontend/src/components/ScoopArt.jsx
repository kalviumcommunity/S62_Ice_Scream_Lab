import { useId } from 'react'
import { AnimatePresence } from 'motion/react'
import * as M from 'motion/react-m'

const INK = '#1d1b17'
const DOME =
  'M98 118c-10-2-9-17 1-19C100 58 126 30 160 30s60 28 61 69c10 2 11 17 1 19-6 1-10-2-14-2-5 0-8 6-15 6s-10-6-17-6-9 7-16 7-10-7-17-7-9 5-16 5-9-5-14-5-9 3-15 2Z'
const POUR =
  'M106 76C111 48 134 29 160 29s49 19 54 47c2 13-9 14-11 4-2-9-10-7-10 4 0 17-13 17-13 1 0-11-12-11-13 0-1 11-13 11-13-1 0-12-12-11-12 5 0 17-13 16-13 0 0-12-9-13-10-5-1 9-12 7-9-8Z'
const RIPPLE = 'M110 80c20-16 34 10 54-4s30-14 46-4M106 103c22-12 34 8 54-2s36-10 54-1'
const SPOTS = [
  [160, 34, 0], [133, 50, -20], [188, 52, 35], [150, 63, 10], [177, 72, -30], [121, 76, 50], [203, 82, 15], [141, 92, -40], [190, 100, 60], [163, 104, 0], [114, 104, 25], [208, 108, -15],
]
// Where the ice cream sits in each vessel.
const SEAT = {
  bowl: undefined,
  cone: 'translate(48 -9) scale(.7)',
  coupe: 'translate(45 -4) scale(.72)',
  tub: 'translate(16 2) scale(.9)',
}

const Topping = ({ kind, color }) => {
  const edge = { stroke: INK, strokeOpacity: 0.2 }
  switch (kind) {
    case 'ring':
      return (
        <>
          <circle r="5.5" fill="none" stroke={INK} strokeOpacity=".2" strokeWidth="5.6" />
          <circle r="5.5" fill="none" stroke={color} strokeWidth="4" />
        </>
      )
    case 'leaf':
      return <path d="M-9 1C-5-7 5-8 10-1 5 6-4 7-9 1Zm2 0L7-1" fill={color} {...edge} />
    case 'ball':
      return (
        <>
          <circle r="5.6" fill={color} {...edge} />
          <circle cx="-1.8" cy="-2" r="1.5" fill="#fff" opacity=".65" />
        </>
      )
    case 'strip':
      return (
        <>
          <path d="M-12 1c4-6 8 4 12-1s8 3 12-1" fill="none" stroke={INK} strokeOpacity=".2" strokeWidth="7.5" strokeLinecap="round" />
          <path d="M-12 1c4-6 8 4 12-1s8 3 12-1" fill="none" stroke={color} strokeWidth="6" strokeLinecap="round" />
          <path d="M-11 0c4-6 8 4 12-1s7 3 10-1" fill="none" stroke="#fff" strokeOpacity=".4" strokeWidth="1.2" strokeLinecap="round" />
        </>
      )
    case 'crumb':
      return <path d="m-5 2 2-6 6-1 3 5-4 4Z" fill={color} {...edge} />
    default:
      return <rect x="-6" y="-5" width="12" height="10" rx="2.5" fill={color} {...edge} />
  }
}

const Behind = ({ vessel }) =>
  vessel === 'coupe' ? <path d="M98 78h124c0 34-26 52-62 52S98 112 98 78Z" fill="#fff" opacity=".45" /> : null

const Front = ({ vessel, id }) => {
  if (vessel === 'cone') {
    return (
      <>
        <path d="M113 73h94l-43 91h-8Z" fill="#dfa45c" />
        <path d="M113 73h94l-43 91h-8Z" fill={`url(#${id}-waffle)`} stroke="#a86a2c" strokeOpacity=".5" />
        <path d="M108 69h104a4 4 0 0 1 4 5l-2 7a4 4 0 0 1-4 3H110a4 4 0 0 1-4-3l-2-7a4 4 0 0 1 4-5Z" fill="#eab873" stroke="#a86a2c" strokeOpacity=".5" />
        <rect x="124" y="136" width="72" height="34" rx="6" fill="#8f2409" />
        <rect x="124" y="136" width="72" height="9" rx="4.5" fill="#b4401f" />
        <circle cx="160" cy="157" r="6" fill="none" stroke="#fef8f1" strokeWidth="1.6" />
      </>
    )
  }
  if (vessel === 'coupe') {
    return (
      <>
        <path d="M98 78h124c0 34-26 52-62 52S98 112 98 78Z" fill="#fff" fillOpacity=".34" stroke={INK} strokeOpacity=".22" strokeWidth="1.5" />
        <path d="M108 86c2 16 12 28 26 33" fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" opacity=".85" />
        <path d="M157 130h6l2 32h-10Z" fill="#fff" fillOpacity=".7" stroke={INK} strokeOpacity=".18" />
        <ellipse cx="160" cy="164" rx="34" ry="5.5" fill="#fff" fillOpacity=".8" stroke={INK} strokeOpacity=".2" />
      </>
    )
  }
  if (vessel === 'tub') {
    return (
      <>
        <path d="M104 104h112l-9 62a5 5 0 0 1-5 4h-84a5 5 0 0 1-5-4Z" fill="#fffaf2" stroke={INK} strokeOpacity=".18" strokeWidth="1.5" />
        <path d="M107.5 122h105l-4.6 32h-95.800Z" fill="#8f2409" />
        <path d="M150 143l8-15v-3h4v3l8 15c1 2 0 4-2 4h-16c-2 0-3-2-2-4Z" fill="none" stroke="#fef8f1" strokeWidth="2" strokeLinejoin="round" />
        <rect x="99" y="100" width="122" height="9" rx="4.5" fill="#fffaf2" stroke={INK} strokeOpacity=".18" strokeWidth="1.5" />
      </>
    )
  }
  return (
    <>
      <path d="M84 116h152c0 32-26 50-54 50h-44c-28 0-54-18-54-50Z" fill="#faf5ec" stroke={INK} strokeOpacity=".16" strokeWidth="1.5" />
      <path d="M200 160c18-7 30-20 33-40-8 20-22 33-33 40Z" fill={INK} opacity=".07" />
      <path d="M86 126h148" stroke="#8f2409" strokeWidth="3" />
      <path d="M96 134c4 11 11 18 20 22" fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" />
    </>
  )
}

// Draws a serving from its art settings. With live on, new ingredients drop in from above.
const ScoopArt = ({ art, label, live = false, className = '' }) => {
  const id = useId().replaceAll(':', '')
  const { base, vessel = 'bowl', backdrop = '#f3e3cf', sauce, ripple, toppings = [] } = art
  const placed = toppings.length ? SPOTS.map((spot, index) => ({ spot, index, ...toppings[index % toppings.length] })) : []

  return (
    <svg viewBox="0 0 320 180" preserveAspectRatio="xMidYMid slice" className={className} role="img" aria-label={label}>
      <defs>
        <radialGradient id={`${id}-light`} cx=".34" cy=".24" r=".5">
          <stop stopColor="#fff" stopOpacity=".6" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`${id}-shade`} cx=".4" cy=".32" r=".72">
          <stop offset=".55" stopColor="#4a2417" stopOpacity="0" />
          <stop offset="1" stopColor="#4a2417" stopOpacity=".34" />
        </radialGradient>
        <linearGradient id={`${id}-table`} x2="0" y2="1">
          <stop stopColor="#e3c297" />
          <stop offset="1" stopColor="#cda06a" />
        </linearGradient>
        <pattern id={`${id}-waffle`} width="13" height="13" patternUnits="userSpaceOnUse" patternTransform="rotate(38)">
          <path d="M0 0h13M0 0v13" stroke="#a86a2c" strokeWidth="1.8" opacity=".65" />
        </pattern>
      </defs>

      <rect width="320" height="180" fill={backdrop} />
      <path d="M0 0h118L40 136H0ZM150 0h46l-78 136H72Z" fill="#fff" opacity=".3" />
      <rect y="134" width="320" height="46" fill={`url(#${id}-table)`} />
      <path d="M0 149h320M0 165h320" stroke="#b98a55" strokeOpacity=".45" />
      <ellipse cx="172" cy="169" rx="70" ry="6" fill="#7d5528" opacity=".32" />

      <Behind vessel={vessel} />
      <g transform={SEAT[vessel]}>
        <path d={DOME} fill={base} style={live ? { transition: 'fill .4s' } : undefined} />
        <g fill={INK} opacity=".07">
          <circle cx="128" cy="68" r="2" /><circle cx="146" cy="48" r="1.5" /><circle cx="196" cy="66" r="2.2" /><circle cx="170" cy="90" r="1.6" /><circle cx="132" cy="96" r="1.8" /><circle cx="184" cy="42" r="1.4" />
        </g>
        {ripple && <path d={RIPPLE} fill="none" stroke={ripple} strokeWidth="7" strokeLinecap="round" opacity=".9" />}
        <path d={DOME} fill={`url(#${id}-shade)`} />
        {sauce &&
          (live ? (
            <M.path key={sauce} d={POUR} fill={sauce} initial={{ opacity: 0, y: -16 }} animate={{ opacity: 1, y: 0 }} transition={{ type: 'spring', stiffness: 160, damping: 14 }} />
          ) : (
            <path d={POUR} fill={sauce} />
          ))}
        <path d={DOME} fill={`url(#${id}-light)`} stroke={INK} strokeOpacity=".12" strokeWidth="1.5" />
        <AnimatePresence>
          {placed.map(({ spot: [x, y, turn], index, kind, color }) => {
            const shape = (
              <g transform={`translate(${x} ${y}) rotate(${turn}) scale(${index === 0 ? 1.5 : 1})`}>
                <Topping kind={kind} color={color} />
              </g>
            )
            const key = `${index}-${kind}-${color}`
            if (!live) return <g key={key}>{shape}</g>
            return (
              <M.g
                key={key}
                initial={{ y: -90, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ opacity: 0, transition: { duration: 0.12 } }}
                transition={{ type: 'spring', stiffness: 240, damping: 15, delay: index * 0.03 }}
              >
                {shape}
              </M.g>
            )
          })}
        </AnimatePresence>
        <path d="M121 60c7-11 15-18 26-21" fill="none" stroke="#fff" strokeOpacity=".7" strokeWidth="5" strokeLinecap="round" />
      </g>
      <Front vessel={vessel} id={id} />
    </svg>
  )
}

export default ScoopArt
