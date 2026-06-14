import { NextResponse } from 'next/server'

export async function POST(request: Request) {
  const { coupleName, tone = 'romantis' } = await request.json()
  
  const prompts = {
    romantis: `Buatkan satu kutipan cinta romantis singkat (maksimal 15 kata) dalam bahasa Indonesia untuk pasangan bernama ${coupleName}. Gunakan bahasa yang puitis dan hangat.`,
    formal: `Buatkan teks pembuka undangan pernikahan formal (maksimal 20 kata) dalam bahasa Indonesia untuk pasangan ${coupleName}. Gunakan bahasa yang santun dan elegan.`
  }

  try {
    const res = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${process.env.OPENAI_API_KEY}`
      },
      body: JSON.stringify({
        model: 'gpt-3.5-turbo',
        messages: [{ role: 'user', content: prompts[tone as keyof typeof prompts] }],
        max_tokens: 80,
        temperature: 0.7
      })
    })
    
    const data = await res.json()
    const text = data.choices[0].message.content.trim()
    return NextResponse.json({ text })
  } catch (error) {
    // Fallback jika API gagal
    const fallback = tone === 'romantis'
      ? 'Cinta adalah anugerah terindah yang kami syukuri.'
      : 'Dengan penuh rasa syukur, kami mengundang Anda ke pernikahan kami.'
    return NextResponse.json({ text: fallback })
  }
}