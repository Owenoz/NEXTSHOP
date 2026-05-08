'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'
import { Trash2, Plus, Minus, ShoppingBag } from 'lucide-react'
import { useCartStore } from '@/lib/store'
import { formatUGX, ugandanRegions } from '@/lib/utils'

export default function CartPage() {
  const router = useRouter()
  const { items, removeItem, updateQuantity, getTotalPrice } = useCartStore()
  const [selectedRegion, setSelectedRegion] = useState(ugandanRegions[0])

  const subtotal = getTotalPrice() || 0
  const deliveryFee = selectedRegion?.fee || 0
  const total = subtotal + deliveryFee

  if (items.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-12 md:py-16 text-center">
        <ShoppingBag className="w-16 h-16 md:w-24 md:h-24 mx-auto mb-4 md:mb-6 text-gray-300" />
        <h2 className="text-xl md:text-2xl font-bold mb-3 md:mb-4">Your cart is empty</h2>
        <p className="text-sm md:text-base text-gray-600 mb-6 md:mb-8">Add some products to get started!</p>
        <Link href="/" className="btn-primary inline-block">
          Continue Shopping
        </Link>
      </div>
    )
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-4 md:py-8">
      <h1 className="text-2xl md:text-3xl font-bold mb-4 md:mb-8">Shopping Cart ({items.length})</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 md:gap-8">
        {/* Cart Items */}
        <div className="lg:col-span-2 space-y-3 md:space-y-4">
          {items.map((item) => (
            <div key={`${item.id}-${item.selectedColor}-${item.selectedSize}`} className="bg-white rounded-lg shadow-md p-3 md:p-4">
              <div className="flex gap-3 md:gap-4">
                <div className="relative w-20 h-20 md:w-24 md:h-24 flex-shrink-0">
                  <Image
                    src={item.image_url}
                    alt={item.name}
                    fill
                    className="object-cover rounded"
                  />
                </div>

                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-sm md:text-base mb-1 md:mb-2 line-clamp-2">{item.name}</h3>
                  {item.selectedColor && (
                    <p className="text-xs md:text-sm text-gray-600">Color: {item.selectedColor}</p>
                  )}
                  {item.selectedSize && (
                    <p className="text-xs md:text-sm text-gray-600">Size: {item.selectedSize}</p>
                  )}
                  <p className="text-base md:text-lg font-bold text-primary-600 mt-1 md:mt-2">
                    {formatUGX(item.price)}
                  </p>
                </div>

                <div className="flex flex-col items-end justify-between">
                  <button
                    onClick={() => removeItem(item.id)}
                    className="text-red-600 hover:text-red-700 p-1"
                  >
                    <Trash2 className="w-4 h-4 md:w-5 md:h-5" />
                  </button>

                  <div className="flex items-center gap-1.5 md:gap-2">
                    <button
                      onClick={() => updateQuantity(item.id, Math.max(1, item.quantity - 1))}
                      className="w-7 h-7 md:w-8 md:h-8 rounded border border-gray-300 hover:bg-gray-50 flex items-center justify-center"
                    >
                      <Minus className="w-3 h-3 md:w-4 md:h-4" />
                    </button>
                    <span className="w-6 md:w-8 text-center text-sm md:text-base font-semibold">{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      className="w-7 h-7 md:w-8 md:h-8 rounded border border-gray-300 hover:bg-gray-50 flex items-center justify-center"
                    >
                      <Plus className="w-3 h-3 md:w-4 md:h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-lg shadow-md p-6 sticky top-24">
            <h2 className="text-xl font-bold mb-4">Order Summary</h2>

            <div className="space-y-3 mb-6">
              <div className="flex justify-between">
                <span className="text-gray-600">Subtotal</span>
                <span className="font-semibold">{formatUGX(subtotal)}</span>
              </div>

              <div className="border-t pt-3">
                <label className="block text-sm font-semibold mb-2">Delivery Region</label>
                <select
                  value={selectedRegion.name}
                  onChange={(e) => {
                    const region = ugandanRegions.find(r => r.name === e.target.value)
                    if (region) setSelectedRegion(region)
                  }}
                  className="input-field"
                >
                  {ugandanRegions.map((region) => (
                    <option key={region.name} value={region.name}>
                      {region.name} - {formatUGX(region.fee)}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex justify-between">
                <span className="text-gray-600">Delivery Fee</span>
                <span className="font-semibold">{formatUGX(deliveryFee)}</span>
              </div>

              <div className="border-t pt-3 flex justify-between text-lg font-bold">
                <span>Total</span>
                <span className="text-primary-600">{formatUGX(total)}</span>
              </div>
            </div>

            <button 
              onClick={() => router.push('/checkout')}
              className="w-full btn-primary py-4 text-lg mb-3"
            >
              Proceed to Checkout
            </button>

            <Link href="/" className="block text-center text-primary-600 hover:underline">
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
