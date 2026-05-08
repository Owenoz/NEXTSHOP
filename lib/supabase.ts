import { createClient } from '@supabase/supabase-js'

// Use placeholder values if environment variables are not set
// This allows the app to run without Supabase for development/demo purposes
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://placeholder.supabase.co'
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InBsYWNlaG9sZGVyIiwicm9sZSI6ImFub24iLCJpYXQiOjE2NDUxOTI4MDAsImV4cCI6MTk2MDc2ODgwMH0.placeholder'

// Create Supabase client (will use mock data if credentials are placeholders)
export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    persistSession: false,
    autoRefreshToken: false,
  },
})

// Check if using real Supabase or placeholder
export const isSupabaseConfigured = () => {
  return supabaseUrl !== 'https://placeholder.supabase.co' && 
         !supabaseAnonKey.includes('placeholder')
}

export type Product = {
  id: string
  name: string
  description: string
  price: number
  image_url: string
  category: string
  brand: string
  stock: number
  colors?: string[]
  sizes?: string[]
  created_at: string
}

export type Order = {
  id: string
  user_id: string
  products: any[]
  total: number
  region: string
  delivery_fee: number
  status: string
  created_at: string
}
