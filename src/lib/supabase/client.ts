import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://jpadenttpysaxjppaffh.supabase.co'
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'sb_publishable_YJ4VgAqjBfZ2C6hEjxcf9g_ZKFZNvbN'

// Pastikan ada kata "export" di depan konstanta supabase ini
export const supabase = createClient(supabaseUrl, supabaseAnonKey)
