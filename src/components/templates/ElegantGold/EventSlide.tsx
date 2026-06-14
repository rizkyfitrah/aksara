'use client'
import { motion } from 'framer-motion'

export default function EventSlide({ data }: { data: any }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
      className="min-h-screen flex flex-col items-center justify-center px-6 text-center"
      style={{ background: '#FAF9F7' }}
    >
      <h2 className="font-serif text-4xl text-gray-900 mb-6"
        style={{ fontFamily: 'Cormorant Garamond, serif' }}>
        Acara
      </h2>
      <div className="space-y-4 text-lg text-gray-700">
        <p>📅 {data?.eventDate || 'Tanggal Acara'}</p>
        <p>📍 {data?.venue || 'Lokasi Acara'}</p>
        <p>⏰ {data?.time || 'Waktu Acara'}</p>
      </div>
    </motion.div>
  )
}