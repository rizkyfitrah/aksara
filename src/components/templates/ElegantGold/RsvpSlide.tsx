'use client'
import { useState } from 'react'
import { motion } from 'framer-motion'
import { supabase } from '@/lib/supabase'

export default function RsvpSlide({ data }: { data: any }) {
  const [name, setName] = useState('')
  const [status, setStatus] = useState<'coming' | 'not_coming'>('coming')
  const [submitted, setSubmitted] = useState(false)

  const handleRsvp = async () => {
    if (!data?.invitationId) return
    await supabase.from('guests').insert({
      invitation_id: data.invitationId,
      name,
      status,
    })
    setSubmitted(true)
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      className="min-h-screen flex flex-col items-center justify-center px-6 text-center"
      style={{ background: '#FAF9F7' }}
    >
      <h2 className="font-serif text-4xl text-gray-900 mb-6" style={{ fontFamily: 'Cormorant Garamond, serif' }}>
        Konfirmasi Kehadiran
      </h2>
      {submitted ? (
        <motion.p initial={{ scale: 0 }} animate={{ scale: 1 }} className="text-2xl text-[#C5A67D]">
          Terima kasih! 🌸
        </motion.p>
      ) : (
        <div className="w-full max-w-md space-y-4">
          <input
            className="w-full p-3 border border-gray-200 rounded-lg"
            placeholder="Nama Anda"
            value={name}
            onChange={e => setName(e.target.value)}
          />
          <div className="flex gap-4 justify-center">
            <button
              className={`px-6 py-2 rounded-full ${status === 'coming' ? 'bg-[#C5A67D] text-white' : 'border'}`}
              onClick={() => setStatus('coming')}
            >
              Hadir
            </button>
            <button
              className={`px-6 py-2 rounded-full ${status === 'not_coming' ? 'bg-gray-400 text-white' : 'border'}`}
              onClick={() => setStatus('not_coming')}
            >
              Maaf, Tidak Bisa
            </button>
          </div>
          <button
            onClick={handleRsvp}
            className="w-full bg-[#C5A67D] text-white py-3 rounded-full font-medium"
          >
            Kirim
          </button>
        </div>
      )}
    </motion.div>
  )
}