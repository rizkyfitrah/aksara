'use client'
import { motion } from 'framer-motion'

export default function QuoteSlide({ data }: { data: any }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
      className="min-h-screen flex flex-col items-center justify-center px-8 text-center"
      style={{ background: '#FAF9F7' }}
    >
      <p className="font-serif text-3xl md:text-4xl italic text-gray-800 max-w-2xl leading-relaxed"
        style={{ fontFamily: 'Cormorant Garamond, serif' }}>
        &ldquo;{data?.quote || 'Cinta adalah anugerah terindah yang kami syukuri'}&rdquo;
      </p>
    </motion.div>
  )
}