import { createClient } from '@supabase/supabase-js'

// .env faylida: VITE_SUPABASE_URL va VITE_SUPABASE_ANON_KEY
const url = import.meta.env.VITE_SUPABASE_URL
const key = import.meta.env.VITE_SUPABASE_ANON_KEY

export const supabaseReady = Boolean(url && key)
export const supabase = supabaseReady ? createClient(url, key) : null

export const STATUSES = ['yangi', 'bog‘lanildi', 'testga yozildi', 'o‘qishga yozildi', 'rad etdi']
