'use client'
import { motion } from 'framer-motion'

export default function GallerySlide({ data }: { data: any }) {
  const photos: string[] = data?.photos || []
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
      className="min-h-screen flex flex-col items-center justify-center px-4 py-12"
      style={{ background: '#FAF9F7' }}
    >
      <h2 className="font-serif text-4xl text-gray-900 mb-8" style={{ fontFamily: 'Cormorant Garamond, serif' }}>
        Galeri
      </h2>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 max-w-4xl">
        {photos.length > 0 ? photos.map((url, i) => (
          <img key={i} src={url} alt={`Foto ${i+1}`} className="w-full h-48 object-cover rounded-lg" />
        )) : (
          <p className="col-span-full text-gray-400 text-center">Foto akan ditampilkan di sini</p>
        )}
      </div>
    </motion.div>
  )
}