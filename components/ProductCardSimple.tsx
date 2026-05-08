'use client'

import Link from 'next/link'
import { ShoppingCart } from 'lucide-react'
import { formatUGX } from '@/lib/utils'
import { useCartStore } from '@/lib/store'

type ProductCardProps = {
  id: string
  name: string
  price: number
  image_url: string
  stock: number
  discount?: number
}

export default function ProductCardSimple({ id, name, price, image_url, stock, discount }: ProductCardProps) {
  const addItem = useCartStore((state) => state.addItem)
  const isOutOfStock = stock === 0

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault()
    if (!isOutOfStock) {
      addItem({
        id,
        name,
        price,
        image_url,
        quantity: 1,
      })
    }
  }

  const discountedPrice = discount ? price - (price * discount / 100) : price

  return (
    <Link href={`/product/${id}`} className="group">
      <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow">
        <div className="relative aspect-square bg-gray-100">
          <img
            src={image_url}
            alt={name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform"
            loading="lazy"
          />
          {discount && (
            <div className="absolute top-2 left-2 bg-red-500 text-white px-2 py-1 rounded text-xs md:text-sm font-bold">
              -{discount}%
            </div>
          )}
          {isOutOfStock && (
            <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
              <span className="bg-white px-3 py-1.5 md:px-4 md:py-2 rounded text-sm md:text-base font-semibold">Out of Stock</span>
            </div>
          )}
        </div>
        
        <div className="p-3 md:p-4">
          <h3 className="font-semibold text-sm md:text-base text-gray-900 mb-2 line-clamp-2 group-hover:text-primary-600 transition-colors min-h-[2.5rem] md:min-h-[3rem]">
            {name}
          </h3>
          
          <div className="flex items-center gap-1.5 md:gap-2 mb-2 md:mb-3">
            <span className="text-base md:text-xl font-bold text-primary-600">
              {formatUGX(discountedPrice)}
            </span>
            {discount && (
              <span className="text-xs md:text-sm text-gray-500 line-through">
                {formatUGX(price)}
              </span>
            )}
          </div>
          
          <button
            onClick={handleAddToCart}
            disabled={isOutOfStock}
            className={`w-full flex items-center justify-center gap-1.5 md:gap-2 py-2 rounded-lg text-sm md:text-base font-medium transition-colors ${
              isOutOfStock
                ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                : 'bg-primary-600 text-white hover:bg-primary-700'
            }`}
          >
            <ShoppingCart className="w-3.5 h-3.5 md:w-4 md:h-4" />
            <span className="hidden sm:inline">{isOutOfStock ? 'Out of Stock' : 'Add to Cart'}</span>
            <span className="sm:hidden">{isOutOfStock ? 'Out' : 'Add'}</span>
          </button>
        </div>
      </div>
    </Link>
  )
}
