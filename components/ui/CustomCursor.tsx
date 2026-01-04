'use client'

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'

const CustomCursor = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const [isPointer, setIsPointer] = useState(false)

  useEffect(() => {
    const updateMousePosition = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY })

      const target = e.target as HTMLElement
      setIsPointer(
        window.getComputedStyle(target).cursor === 'pointer' ||
        target.tagName === 'A' ||
        target.tagName === 'BUTTON' ||
        target.closest('a') !== null ||
        target.closest('button') !== null
      )
    }

    window.addEventListener('mousemove', updateMousePosition, { passive: true })

    return () => {
      window.removeEventListener('mousemove', updateMousePosition)
    }
  }, [])

  return (
    <motion.div
      className="fixed w-2 h-2 bg-white rounded-full pointer-events-none z-[9999] hidden md:block shadow-[0_0_10px_rgba(255,255,255,0.5)]"
      style={{
        x: mousePosition.x - 4,
        y: mousePosition.y - 4,
      }}
      animate={{
        scale: isPointer ? 1.5 : 1,
      }}
      transition={{
        scale: { type: 'spring', stiffness: 400, damping: 25 },
      }}
    />
  )
}

export default CustomCursor
