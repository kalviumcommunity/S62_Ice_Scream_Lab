import { AnimatePresence } from 'motion/react'
import * as M from 'motion/react-m'
import FlavorCard from './FlavorCard'

// Cards glide to their new places when the list is filtered or sorted.
const FlavorGrid = ({ flavors, className = 'sm:grid-cols-2' }) => (
  <ul className={`relative grid gap-5 ${className}`}>
    <AnimatePresence mode="popLayout">
      {flavors.map((flavor, index) => (
        <M.li
          key={flavor.id}
          layout="position"
          className="min-w-0"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0, transition: { duration: 0.35, delay: (index % 8) * 0.04 } }}
          exit={{ opacity: 0, scale: 0.94, transition: { duration: 0.15 } }}
          transition={{ layout: { type: 'spring', stiffness: 260, damping: 28 } }}
        >
          <FlavorCard flavor={flavor} />
        </M.li>
      ))}
    </AnimatePresence>
  </ul>
)

export default FlavorGrid
