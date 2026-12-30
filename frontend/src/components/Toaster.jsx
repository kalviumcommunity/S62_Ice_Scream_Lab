import { useEffect, useState } from 'react'
import { AnimatePresence } from 'motion/react'
import * as M from 'motion/react-m'
import { onToast } from '../lib/toast'

const Toaster = () => {
  const [message, setMessage] = useState(null)

  useEffect(() => onToast((text) => setMessage({ id: Date.now(), text })), [])

  useEffect(() => {
    if (!message) return
    const timer = setTimeout(() => setMessage(null), 3500)
    return () => clearTimeout(timer)
  }, [message])

  return (
    <div role="status" className="pointer-events-none fixed inset-x-4 bottom-5 z-50 flex justify-center">
      <AnimatePresence mode="wait">
        {message && (
          <M.p
            key={message.id}
            className="rounded-full bg-ink px-5 py-2.5 text-sm font-semibold text-cream shadow-lg"
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 20, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 380, damping: 28 }}
          >
            {message.text}
          </M.p>
        )}
      </AnimatePresence>
    </div>
  )
}

export default Toaster
