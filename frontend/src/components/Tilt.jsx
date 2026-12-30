import { useMotionValue, useReducedMotion, useSpring } from 'motion/react'
import * as M from 'motion/react-m'

const SPRING = { stiffness: 220, damping: 20 }

// Leans gently towards the mouse. Touch and reduced motion leave it flat.
const Tilt = ({ children, className = '', degrees = 4 }) => {
  const still = useReducedMotion()
  const rotateX = useSpring(useMotionValue(0), SPRING)
  const rotateY = useSpring(useMotionValue(0), SPRING)

  const lean = (event) => {
    if (still || event.pointerType !== 'mouse') return
    const box = event.currentTarget.getBoundingClientRect()
    rotateY.set(((event.clientX - box.left) / box.width - 0.5) * degrees * 2)
    rotateX.set((0.5 - (event.clientY - box.top) / box.height) * degrees * 2)
  }
  const settle = () => {
    rotateX.set(0)
    rotateY.set(0)
  }

  return (
    <M.div className={className} style={{ rotateX, rotateY, transformPerspective: 900 }} onPointerMove={lean} onPointerLeave={settle}>
      {children}
    </M.div>
  )
}

export default Tilt
