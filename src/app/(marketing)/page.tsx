'use client'
import { useState } from 'react'
import { motion } from 'framer-motion'
import { supabase } from '@/lib/supabase'
import { useRouter } from 'next/navigation'
import OrganicRippleButton from '@/components/motion/OrganicRippleButton'

export default function LandingPage() {
  const [loading, setLoading] = useState(false)
  const router = useRouter()

  const handleCreateInvitation = async () => {
    setLoading(true)
    
    // Dapatkan user yang sedang login
    const { data: { user } } = await supabase.auth.getUser()
    
    if (!user) {
      // Jika belum login, arahkan ke login
      await supabase.auth.signInWithOAuth({ provider: 'google' })
      return
    }
    
    // Ambil template Elegant Gold (template pertama)
    const { data: templates } = await supabase
      .from('templates')
      .select('id')
      .eq('name', 'Elegant Gold')
      .single()
    
    if (!templates) {
      alert('Template tidak ditemukan')
      setLoading(false)
      return
    }
    
    // Buat draft undangan
    const res = await fetch('/api/invitations/create', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        user_id: user.id,
        template_id: templates.id
      })
    })
    
    const { invitation } = await res.json()
    
    // Redirect ke editor
    router.push(`/editor/${invitation.id}`)
  }

  return (
    <main className="min-h-screen bg-[#FAF9F7] flex flex-col items-center justify-center px-6 text-center"
      style={{ backgroundImage: 'url(/texture/noise.svg)', backgroundRepeat: 'repeat', backgroundSize: '200px' }}>
      
      {/* Liquid Metal Heading */}
      <motion.h1
        initial={{ opacity: 0, filter: 'blur(4px)' }}
        animate={{ opacity: 1, filter: 'blur(0px)' }}
        transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
        className="font-serif text-6xl md:text-8xl text-gray-900 mb-6"
        style={{
          fontFamily: 'Cormorant Garamond, serif',
          background: 'linear-gradient(135deg, #C5A67D 0%, #D4B896 25%, #C5A67D 50%, #B8956A 75%, #C5A67D 100%)',
          backgroundSize: '200% 200%',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          animation: 'liquidMetal 8s ease-in-out infinite'
        }}
      >
        Aksara
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.6 }}
        className="text-xl text-gray-600 mb-12 max-w-xl"
      >
        Ciptakan undangan pernikahan yang tak terlupakan. <br />
        Elegan, personal, dan bernyawa.
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6, duration: 0.6 }}
      >
        <OrganicRippleButton onClick={handleCreateInvitation}>
          {loading ? 'Menyiapkan...' : 'Buat Undangan'}
        </OrganicRippleButton>
      </motion.div>

      <style jsx>{`
        @keyframes liquidMetal {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
      `}</style>
    </main>
  )
}