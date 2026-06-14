import { NextResponse } from 'next/server'

export async function POST(request: Request) {
  const { coupleName, tone = 'romantis' } = await request.json()
  
  const prompt = tone === 'romantis'
    ? `Buatkan kutipan cinta romantis singkat dalam bahasa Indonesia untuk pasangan bernama ${coupleName}.`
    : `Buatkan teks pembuka undangan pernikahan formal dalam bahasa Indonesia untuk ${coupleName}.`

  try {
    const res = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${process.env.OPENAI_API_KEY}`
      },
      body: JSON.stringify({
        model: 'gpt-3.5-turbo',
        messages: [{ role: 'user', content: prompt }],
        max_tokens: 100
      })
    })
    const data = await res.json()
    return NextResponse.json({ text: data.choices[0].message.content })
  } catch {
    return NextResponse.json({ text: 'Cinta adalah anugerah terindah yang kami syukuri.' })
  }
}