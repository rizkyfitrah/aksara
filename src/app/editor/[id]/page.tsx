'use client'
import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { supabase } from '@/lib/supabase'
import WizardStep from '@/components/editor/WizardStep'
import OrganicRippleButton from '@/components/motion/OrganicRippleButton'

export default function EditorPage({ params }: { params: { id: string } }) {
  const router = useRouter()
  const [step, setStep] = useState(1)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [generatingAI, setGeneratingAI] = useState(false)
  const [uploadingPhotos, setUploadingPhotos] = useState(false)
  
  const [formData, setFormData] = useState({
    coupleName: '',
    quote: '',
    eventDate: '',
    venue: '',
    time: '',
    photos: [] as string[]
  })

  // Load data undangan yang sudah ada
  useEffect(() => {
    const loadInvitation = async () => {
      const { data, error } = await supabase
        .from('invitations')
        .select('data')
        .eq('id', params.id)
        .single()
      
      if (data) {
        setFormData(data.data)
      }
      setLoading(false)
    }
    loadInvitation()
  }, [params.id])

  const handleNext = () => setStep(prev => prev + 1)
  const handleBack = () => setStep(prev => prev - 1)

  // Panggil AI untuk generate teks
  const handleGenerateAI = async (type: 'quote' | 'formal') => {
    setGeneratingAI(true)
    const res = await fetch('/api/ai/magic-text', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        coupleName: formData.coupleName || 'Pasangan',
        tone: type === 'quote' ? 'romantis' : 'formal'
      })
    })
    const { text } = await res.json()
    setFormData(prev => ({ ...prev, quote: text }))
    setGeneratingAI(false)
  }

  // Upload foto ke Supabase Storage
  const handlePhotoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files
    if (!files || files.length === 0) return
    
    setUploadingPhotos(true)
    const urls: string[] = []
    
    for (const file of Array.from(files)) {
      const fileName = `${Date.now()}-${Math.random().toString(36).substring(7)}-${file.name}`
      const { data, error } = await supabase.storage
        .from('photos')
        .upload(fileName, file)
      
      if (data) {
        const { data: publicUrl } = supabase.storage
          .from('photos')
          .getPublicUrl(fileName)
        urls.push(publicUrl.publicUrl)
      }
    }
    
    setFormData(prev => ({ ...prev, photos: [...prev.photos, ...urls] }))
    setUploadingPhotos(false)
  }

  // Simpan undangan
  const handleSave = async () => {
    setSaving(true)
    const { error } = await supabase
      .from('invitations')
      .update({ data: formData, status: 'active' })
      .eq('id', params.id)
    
    if (!error) {
      alert('Undangan berhasil disimpan!')
      router.push('/')
    } else {
      alert('Gagal: ' + error.message)
    }
    setSaving(false)
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-[#FAF9F7] flex items-center justify-center">
        <div className="animate-spin h-8 w-8 border-2 border-[#C5A67D] border-t-transparent rounded-full" />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-[#FAF9F7] py-12 px-4">
      <div className="max-w-2xl mx-auto">
        {/* Progress bar */}
        <div className="flex gap-2 mb-8">
          {[1, 2, 3].map(s => (
            <div
              key={s}
              className={`h-1 flex-1 rounded transition-colors duration-500 ${
                s <= step ? 'bg-[#C5A67D]' : 'bg-gray-200'
              }`}
            />
          ))}
        </div>

        {/* Step 1: Nama & Quote */}
        {step === 1 && (
          <WizardStep>
            <h2 className="font-serif text-3xl text-gray-900 mb-6" style={{ fontFamily: 'Cormorant Garamond, serif' }}>
              Siapa nama pasangan?
            </h2>
            <input
              className="w-full p-4 border border-gray-200 rounded-lg mb-4 focus:border-[#C5A67D] focus:outline-none"
              placeholder="Nama Pasangan (contoh: Dira & Raka)"
              value={formData.coupleName}
              onChange={e => setFormData({ ...formData, coupleName: e.target.value })}
            />
            
            <div className="space-y-2 mb-4">
              <label className="text-sm text-gray-500">Kutipan romantis</label>
              <textarea
                className="w-full p-4 border border-gray-200 rounded-lg focus:border-[#C5A67D] focus:outline-none"
                rows={3}
                placeholder="Kutipan untuk undangan..."
                value={formData.quote}
                onChange={e => setFormData({ ...formData, quote: e.target.value })}
              />
              <button
                onClick={() => handleGenerateAI('quote')}
                disabled={generatingAI || !formData.coupleName}
                className="text-sm text-[#C5A67D] hover:underline disabled:opacity-50"
              >
                {generatingAI ? '✨ Menghasilkan...' : '✨ Generate dengan AI'}
              </button>
            </div>
            
            <OrganicRippleButton onClick={handleNext}>
              Lanjut
            </OrganicRippleButton>
          </WizardStep>
        )}

        {/* Step 2: Detail Acara */}
        {step === 2 && (
          <WizardStep>
            <h2 className="font-serif text-3xl text-gray-900 mb-6" style={{ fontFamily: 'Cormorant Garamond, serif' }}>
              Detail acara
            </h2>
            <input
              className="w-full p-4 border border-gray-200 rounded-lg mb-4 focus:border-[#C5A67D] focus:outline-none"
              type="date"
              value={formData.eventDate}
              onChange={e => setFormData({ ...formData, eventDate: e.target.value })}
            />
            <input
              className="w-full p-4 border border-gray-200 rounded-lg mb-4 focus:border-[#C5A67D] focus:outline-none"
              placeholder="Lokasi (contoh: Gedung Kartika, Jakarta)"
              value={formData.venue}
              onChange={e => setFormData({ ...formData, venue: e.target.value })}
            />
            <input
              className="w-full p-4 border border-gray-200 rounded-lg mb-4 focus:border-[#C5A67D] focus:outline-none"
              type="time"
              value={formData.time}
              onChange={e => setFormData({ ...formData, time: e.target.value })}
            />
            <div className="flex gap-4">
              <button
                onClick={handleBack}
                className="flex-1 border border-gray-300 text-gray-700 py-3 rounded-full hover:bg-gray-50"
              >
                Kembali
              </button>
              <div className="flex-1">
                <OrganicRippleButton onClick={handleNext}>
                  Lanjut
                </OrganicRippleButton>
              </div>
            </div>
          </WizardStep>
        )}

        {/* Step 3: Upload Foto */}
        {step === 3 && (
          <WizardStep>
            <h2 className="font-serif text-3xl text-gray-900 mb-6" style={{ fontFamily: 'Cormorant Garamond, serif' }}>
              Upload foto
            </h2>
            <input
              type="file"
              accept="image/*"
              multiple
              onChange={handlePhotoUpload}
              className="w-full p-4 border border-gray-200 rounded-lg mb-4 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:bg-[#C5A67D] file:text-white"
            />
            
            {uploadingPhotos && (
              <p className="text-sm text-gray-500 mb-4">Mengupload foto...</p>
            )}
            
            {formData.photos.length > 0 && (
              <div className="grid grid-cols-2 gap-4 mb-4">
                {formData.photos.map((url, i) => (
                  <img key={i} src={url} alt={`Foto ${i + 1}`} className="w-full h-32 object-cover rounded-lg" />
                ))}
              </div>
            )}
            
            <div className="flex gap-4">
              <button
                onClick={handleBack}
                className="flex-1 border border-gray-300 text-gray-700 py-3 rounded-full hover:bg-gray-50"
              >
                Kembali
              </button>
              <div className="flex-1">
                <OrganicRippleButton onClick={handleSave}>
                  {saving ? 'Menyimpan...' : 'Simpan Undangan'}
                </OrganicRippleButton>
              </div>
            </div>
          </WizardStep>
        )}
      </div>
    </div>
  )
}