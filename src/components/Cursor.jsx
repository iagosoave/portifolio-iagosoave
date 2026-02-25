import { useEffect, useState } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'

export default function Cursor() {
  const [visible, setVisible] = useState(false)
  const [hovering, setHovering] = useState(false)

  const x = useMotionValue(-100)
  const y = useMotionValue(-100)

  // Dot: very snappy
  const dotX = useSpring(x, { stiffness: 1200, damping: 40, mass: 0.3 })
  const dotY = useSpring(y, { stiffness: 1200, damping: 40, mass: 0.3 })

  // Ring: a bit behind, but not sluggish
  const ringX = useSpring(x, { stiffness: 400, damping: 30, mass: 0.4 })
  const ringY = useSpring(y, { stiffness: 400, damping: 30, mass: 0.4 })

  useEffect(() => {
    if (window.matchMedia('(hover: none)').matches) return
    setVisible(true)
    const move = (e) => { x.set(e.clientX); y.set(e.clientY) }
    const over = (e) => { if (e.target.closest('a,button,[data-hover]')) setHovering(true) }
    const out = (e) => { if (e.target.closest('a,button,[data-hover]')) setHovering(false) }
    window.addEventListener('mousemove', move)
    document.addEventListener('mouseover', over)
    document.addEventListener('mouseout', out)
    return () => {
      window.removeEventListener('mousemove', move)
      document.removeEventListener('mouseover', over)
      document.removeEventListener('mouseout', out)
    }
  }, [])

  if (!visible) return null

  return (
    <>
      <motion.div
        className="fixed pointer-events-none z-[9999] rounded-full bg-[#a8ff3e]"
        style={{ x: dotX, y: dotY, translateX: '-50%', translateY: '-50%', width: 8, height: 8 }}
        animate={{ scale: hovering ? 0.6 : 1, opacity: hovering ? 0.7 : 1 }}
        transition={{ duration: 0.12 }}
      />
      <motion.div
        className="fixed pointer-events-none z-[9998] rounded-full border border-[#a8ff3e]"
        style={{ x: ringX, y: ringY, translateX: '-50%', translateY: '-50%' }}
        animate={{ width: hovering ? 36 : 26, height: hovering ? 36 : 26, opacity: hovering ? 0.5 : 0.2 }}
        transition={{ duration: 0.2 }}
      />
    </>
  )
}
