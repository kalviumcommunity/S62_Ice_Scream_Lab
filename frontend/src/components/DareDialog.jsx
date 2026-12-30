import { useEffect, useRef, useState } from 'react'
import { useReducedMotion } from 'motion/react'
import * as M from 'motion/react-m'
import { Dices, X } from 'lucide-react'
import { Link } from 'react-router-dom'
import FlavorImage from './FlavorImage'

const ROW = 56
const STEPS = 18

const spinReel = (flavors) => Array.from({ length: STEPS }, () => flavors[Math.floor(Math.random() * flavors.length)])

// A one-armed bandit that picks your next bad decision.
const DareDialog = ({ flavors, onClose }) => {
  const dialog = useRef(null)
  const still = useReducedMotion()
  const [reel, setReel] = useState(() => spinReel(flavors))
  const [spin, setSpin] = useState(0)
  const [done, setDone] = useState(false)
  const winner = reel[STEPS - 2] // the last row only fills the window below it

  useEffect(() => {
    const element = dialog.current
    if (!element.open) element.showModal()
    return () => element.close()
  }, [])

  const again = () => {
    setDone(false)
    setReel(spinReel(flavors))
    setSpin(spin + 1)
  }

  return (
    <dialog
      ref={dialog}
      aria-labelledby="dare-title"
      onCancel={(event) => {
        event.preventDefault()
        onClose()
      }}
      onClick={(event) => event.target === event.currentTarget && onClose()}
      className="m-auto w-[min(26rem,calc(100vw-2rem))] rounded-2xl border border-line bg-cream p-0 text-ink backdrop:bg-ink/50"
    >
      <M.div className="p-6" initial={{ scale: 0.94, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ type: 'spring', stiffness: 320, damping: 24 }}>
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 id="dare-title" className="display text-2xl">Dare machine</h2>
            <p className="mt-1 text-cocoa">Whatever it lands on, you have to try.</p>
          </div>
          <button type="button" onClick={onClose} aria-label="Close" className="-mr-2 -mt-1 rounded-full p-2 hover:bg-blush hover:text-rust"><X className="h-5 w-5" aria-hidden="true" /></button>
        </div>

        <div aria-hidden="true" className="relative mt-5 overflow-hidden rounded-xl border-4 border-rust bg-white" style={{ height: ROW * 3 }}>
          <M.div
            key={spin}
            initial={{ y: ROW }}
            animate={{ y: -ROW * (STEPS - 3) }}
            transition={{ duration: still ? 0 : 2.4, ease: [0.12, 0.7, 0.2, 1] }}
            onAnimationComplete={() => setDone(true)}
          >
            {reel.map((flavor, index) => (
              <div key={index} className="flex items-center justify-center px-4 text-center font-semibold leading-tight" style={{ height: ROW }}>{flavor.shortName || flavor.name}</div>
            ))}
          </M.div>
          <div className="pointer-events-none absolute inset-x-0 border-y-2 border-rust bg-blush/40 mix-blend-multiply" style={{ top: ROW, height: ROW }} />
        </div>

        <div aria-live="polite" className="mt-4 min-h-[5.5rem]">
          {done && (
            <M.div className="flex items-center gap-4" initial={{ y: 12, opacity: 0 }} animate={{ y: 0, opacity: 1 }}>
              <FlavorImage flavor={winner} className="h-20 w-28 shrink-0 rounded-xl" />
              <p><span className="block font-semibold">{winner.name}</span><span className="text-sm text-cocoa">{winner.sideEffect ? `Side effect: ${winner.sideEffect.toLowerCase()}` : 'Side effects unknown'}</span></p>
            </M.div>
          )}
        </div>
        <div className="mt-4 flex gap-2">
          <button type="button" disabled={!done} onClick={again} className="btn btn-secondary flex-1"><Dices className="h-4 w-4" aria-hidden="true" /> Spin again</button>
          {done ? <Link to={`/flavor/${winner.id}`} className="btn btn-primary flex-1">Accept the dare</Link> : <span className="btn btn-primary flex-1 opacity-50">Spinning</span>}
        </div>
      </M.div>
    </dialog>
  )
}

export default DareDialog
