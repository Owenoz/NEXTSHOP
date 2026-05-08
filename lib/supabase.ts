import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://placeholder.supabase.co'
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'placeholder-key'

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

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
