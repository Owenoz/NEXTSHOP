import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export type CartItem = {
  id: string
  name: string
  price: number
  image_url: string
  quantity: number
  selectedColor?: string
  selectedSize?: string
}

type CartStore = {
  items: CartItem[]
  addItem: (item: CartItem) => void
  removeItem: (id: string) => void
  updateQuantity: (id: string, quantity: number) => void
  clearCart: () => void
  getTotalItems: () => number
  getTotalPrice: () => number
}

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],
      
      addItem: (item) => set((state) => {
        // Validate item has required fields
        if (!item.id || !item.name || typeof item.price !== 'number' || !item.image_url) {
          console.error('Invalid item:', item)
          return state
        }

        const existingItem = state.items.find(i => 
          i.id === item.id && 
          i.selectedColor === item.selectedColor && 
          i.selectedSize === item.selectedSize
        )
        
        if (existingItem) {
          return {
            items: state.items.map(i =>
              i.id === item.id && 
              i.selectedColor === item.selectedColor && 
              i.selectedSize === item.selectedSize
                ? { ...i, quantity: i.quantity + item.quantity }
                : i
            ),
          }
        }
        
        return { items: [...state.items, item] }
      }),
      
      removeItem: (id) => set((state) => ({
        items: state.items.filter(item => item.id !== id),
      })),
      
      updateQuantity: (id, quantity) => set((state) => ({
        items: state.items.map(item =>
          item.id === id ? { ...item, quantity } : item
        ),
      })),
      
      clearCart: () => set({ items: [] }),
      
      getTotalItems: () => {
        return get().items.reduce((total, item) => {
          const quantity = typeof item.quantity === 'number' ? item.quantity : 0
          return total + quantity
        }, 0)
      },
      
      getTotalPrice: () => {
        return get().items.reduce((total, item) => {
          const price = typeof item.price === 'number' ? item.price : 0
          const quantity = typeof item.quantity === 'number' ? item.quantity : 0
          return total + (price * quantity)
        }, 0)
      },
    }),
    {
      name: 'cart-storage',
    }
  )
)
