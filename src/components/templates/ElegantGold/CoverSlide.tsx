'use client'
import { motion } from 'framer-motion'

export default function CoverSlide({ data }: { data: any }) {
  return (
    <motion.div
      initial={{ opacity: 0, filter: 'blur(4px)' }}
      animate={{ opacity: 1, filter: 'blur(0px)' }}
      transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
      className="min-h-screen flex flex-col items-center justify-center px-6 text-center"
      style={{ background: '#FAF9F7' }}
    >
      <h1 className="font-serif text-5xl md:text-7xl text-gray-900 mb-4"
        style={{ fontFamily: 'Cormorant Garamond, serif' }}>
        {data?.coupleName || 'Nama Pasangan'}
      </h1>
      <div className="w-24 h-px bg-[#C5A67D] my-6" />
      <p className="text-lg text-gray-600">We invite you to celebrate our wedding</p>
    </motion.div>
  )
}