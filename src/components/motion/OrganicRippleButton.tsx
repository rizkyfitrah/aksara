'use client'
import { useState } from 'react'
import { motion } from 'framer-motion'

export default function OrganicRippleButton({ children, onClick }: { children: React.ReactNode, onClick?: () => void }) {
  const [ripples, setRipples] = useState<{ x: number, y: number, id: number }[]>([])

  const handleClick = (e: React.MouseEvent) => {
    const rect = e.currentTarget.getBoundingClientRect()
    setRipples([...ripples, { x: e.clientX - rect.left, y: e.clientY - rect.top, id: Date.now() }])
    onClick?.()
  }

  return (
    <motion.button
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      onClick={handleClick}
      className="relative overflow-hidden bg-[#C5A67D] text-white px-8 py-3 rounded-full font-medium"
    >
      {ripples.map(r => (
        <span
          key={r.id}
          className="absolute w-4 h-4 bg-white/30 rounded-full animate-ripple"
          style={{ left: r.x - 8, top: r.y - 8 }}
          onAnimationEnd={() => setRipples(prev => prev.filter(rip => rip.id !== r.id))}
        />
      ))}
      {children}
    </motion.button>
  )
}