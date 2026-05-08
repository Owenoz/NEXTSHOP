export type Product = {
  id: string
  name: string
  description: string
  price: number
  image_url: string
  images?: string[]
  category: string
  brand: string
  stock: number
  colors?: string[]
  sizes?: string[]
  discount?: number
  created_at?: string
}

export type CartItem = {
  id: string
  name: string
  price: number
  image_url: string
  quantity: number
  selectedColor?: string
  selectedSize?: string
}

export type Order = {
  id: string
  user_id: string
  user_email: string
  products: CartItem[]
  subtotal: number
  delivery_fee: number
  total: number
  region: string
  status: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled'
  created_at: string
}

export type User = {
  id: string
  email: string
  role: 'user' | 'admin'
  created_at: string
}
