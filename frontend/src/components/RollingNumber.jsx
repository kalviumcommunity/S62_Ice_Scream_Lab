import { AnimatePresence } from 'motion/react'
import * as M from 'motion/react-m'

// The old value slides out as the new one slides in. It stays still on first load.
const RollingNumber = ({ value }) => (
  <span className="relative inline-flex overflow-hidden">
    <AnimatePresence mode="popLayout" initial={false}>
      <M.span key={value} initial={{ y: '-100%', opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: '100%', opacity: 0 }} transition={{ duration: 0.25 }}>
        {value}
      </M.span>
    </AnimatePresence>
  </span>
)

export default RollingNumber
