import { NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase'

export async function POST(request: Request) {
  const { user_id, template_id, data } = await request.json()
  const slug = `undangan-${Date.now()}-${Math.random().toString(36).substring(2, 8)}`
  
  const { data: invitation, error } = await supabase
    .from('invitations')
    .insert({ user_id, template_id, slug, data, status: 'draft' })
    .select()
    .single()
  
  if (error) return NextResponse.json({ error: error.message }, { status: 500 })
  return NextResponse.json({ invitation })
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const slug = searchParams.get('slug')
  
  const query = supabase.from('invitations').select('*')
  if (slug) query.eq('slug', slug)
  const { data, error } = await query
  
  if (error) return NextResponse.json({ error: error.message }, { status: 500 })
  return NextResponse.json({ invitations: data })
}