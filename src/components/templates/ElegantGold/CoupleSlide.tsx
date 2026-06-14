'use client'
import { motion } from 'framer-motion'

export default function CoupleSlide({ data }: { data: any }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
      className="min-h-screen flex flex-col items-center justify-center px-6 text-center"
      style={{ background: '#FAF9F7' }}
    >
      <div className="w-48 h-48 rounded-full bg-gray-200 mb-8 overflow-hidden">
        <img
          src={data?.couplePhoto || '/placeholder.jpg'}
          alt="Pasangan"
          className="w-full h-full object-cover"
        />
      </div>
      <h2 className="font-serif text-4xl text-gray-900 mb-4" style={{ fontFamily: 'Cormorant Garamond, serif' }}>
        {data?.coupleName || 'Dira & Raka'}
      </h2>
      <p className="text-lg text-gray-600">Akad: {data?.eventDate || '12 Desember 2026'}</p>
    </motion.div>
  )
}