'use client'
import { useState } from 'react'
import { supabase } from '@/lib/supabase'
import WizardStep from '@/components/editor/WizardStep'

export default function EditorPage({ params }: { params: { id: string } }) {
  const [step, setStep] = useState(1)
  const [formData, setFormData] = useState({
    coupleName: '',
    quote: '',
    eventDate: '',
    venue: '',
    time: '',
    photos: [] as string[]
  })

  const handleNext = () => setStep(prev => prev + 1)
  const handleBack = () => setStep(prev => prev - 1)

  const handleSave = async () => {
    const { error } = await supabase
      .from('invitations')
      .update({ data: formData, status: 'active' })
      .eq('id', params.id)
    
    if (!error) alert('Undangan berhasil disimpan!')
    else alert('Gagal menyimpan: ' + error.message)
  }

  return (
    <div className="min-h-screen bg-[#FAF9F7] py-12 px-4">
      <div className="max-w-2xl mx-auto">
        {/* Progress bar */}
        <div className="flex gap-2 mb-8">
          {[1,2,3].map(s => (
            <div key={s} className={`h-1 flex-1 rounded ${s <= step ? 'bg-[#C5A67D]' : 'bg-gray-200'}`} />
          ))}
        </div>

        {step === 1 && (
          <WizardStep>
            <h2 className="font-serif text-3xl text-gray-900 mb-6">Siapa nama pasangan?</h2>
            <input
              className="w-full p-4 border border-gray-200 rounded-lg mb-4"
              placeholder="Nama Pasangan (contoh: Dira & Raka)"
              value={formData.coupleName}
              onChange={e => setFormData({...formData, coupleName: e.target.value})}
            />
            <textarea
              className="w-full p-4 border border-gray-200 rounded-lg"
              placeholder="Kutipan romantis..."
              value={formData.quote}
              onChange={e => setFormData({...formData, quote: e.target.value})}
            />
            <button onClick={handleNext} className="mt-6 bg-[#C5A67D] text-white px-8 py-3 rounded-full">
              Lanjut
            </button>
          </WizardStep>
        )}

        {step === 2 && (
          <WizardStep>
            <h2 className="font-serif text-3xl text-gray-900 mb-6">Detail acara</h2>
            <input
              className="w-full p-4 border border-gray-200 rounded-lg mb-4"
              type="date"
              value={formData.eventDate}
              onChange={e => setFormData({...formData, eventDate: e.target.value})}
            />
            <input
              className="w-full p-4 border border-gray-200 rounded-lg mb-4"
              placeholder="Lokasi (contoh: Gedung Kartika, Jakarta)"
              value={formData.venue}
              onChange={e => setFormData({...formData, venue: e.target.value})}
            />
            <input
              className="w-full p-4 border border-gray-200 rounded-lg mb-4"
              type="time"
              value={formData.time}
              onChange={e => setFormData({...formData, time: e.target.value})}
            />
            <div className="flex gap-4">
              <button onClick={handleBack} className="mt-6 border border-gray-300 text-gray-700 px-8 py-3 rounded-full">
                Kembali
              </button>
              <button onClick={handleNext} className="mt-6 bg-[#C5A67D] text-white px-8 py-3 rounded-full">
                Lanjut
              </button>
            </div>
          </WizardStep>
        )}

        {step === 3 && (
          <WizardStep>
            <h2 className="font-serif text-3xl text-gray-900 mb-6">Upload foto</h2>
            <input
              type="file"
              accept="image/*"
              multiple
              className="w-full p-4 border border-gray-200 rounded-lg mb-4"
              onChange={async (e) => {
                const files = e.target.files
                if (!files) return
                const urls: string[] = []
                for (const file of Array.from(files)) {
                  const { data } = await supabase.storage.from('photos').upload(`${Date.now()}-${file.name}`, file)
                  if (data) urls.push(data.path)
                }
                setFormData({...formData, photos: urls})
              }}
            />
            <div className="flex gap-4">
              <button onClick={handleBack} className="mt-6 border border-gray-300 text-gray-700 px-8 py-3 rounded-full">
                Kembali
              </button>
              <button onClick={handleSave} className="mt-6 bg-[#C5A67D] text-white px-8 py-3 rounded-full">
                Simpan Undangan
              </button>
            </div>
          </WizardStep>
        )}
      </div>
    </div>
  )
}