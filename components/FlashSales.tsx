'use client'

import { useState, useEffect } from 'react'
import ProductCardSimple from './ProductCardSimple'
import { Clock } from 'lucide-react'

const flashSaleProducts = [
  {
    id: 'fs1',
    name: 'Wireless Bluetooth Speaker',
    price: 120000,
    image_url: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=400&h=400&fit=crop',
    stock: 20,
    discount: 40,
  },
  {
    id: 'fs2',
    name: 'Smart Watch Fitness Tracker',
    price: 180000,
    image_url: 'https://images.unsplash.com/photo-1579586337278-3befd40fd17a?w=400&h=400&fit=crop',
    stock: 15,
    discount: 35,
  },
  {
    id: 'fs3',
    name: 'USB-C Fast Charging Cable 3-Pack',
    price: 25000,
    image_url: 'https://images.unsplash.com/photo-1583863788434-e58a36330cf0?w=400&h=400&fit=crop',
    stock: 50,
    discount: 50,
  },
  {
    id: 'fs4',
    name: 'Portable Power Bank 20000mAh',
    price: 95000,
    image_url: 'https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?w=400&h=400&fit=crop',
    stock: 30,
    discount: 45,
  },
  {
    id: 'fs5',
    name: 'Wireless Gaming Headset',
    price: 280000,
    image_url: 'https://images.unsplash.com/photo-1599669454699-248893623440?w=400&h=400&fit=crop',
    stock: 12,
    discount: 38,
  },
  {
    id: 'fs6',
    name: 'Smart LED Light Bulbs 4-Pack',
    price: 65000,
    image_url: 'https://images.unsplash.com/photo-1550985616-10810253b84d?w=400&h=400&fit=crop',
    stock: 40,
    discount: 42,
  },
]

export default function FlashSales() {
  const [timeLeft, setTimeLeft] = useState({
    hours: 23,
    minutes: 59,
    seconds: 59,
  })

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 }
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 }
        } else if (prev.hours > 0) {
          return { hours: prev.hours - 1, minutes: 59, seconds: 59 }
        }
        return prev
      })
    }, 1000)

    return () => clearInterval(timer)
  }, [])

  return (
    <div className="bg-gradient-to-r from-primary-600 to-primary-800 rounded-lg p-4 md:p-6 text-white">
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-4 md:mb-6 gap-3">
        <div>
          <h2 className="text-xl md:text-3xl font-bold mb-1 md:mb-2">⚡ Flash Sales</h2>
          <p className="text-sm md:text-base text-primary-100">Limited time offers!</p>
        </div>
        
        <div className="flex items-center gap-2 bg-white/20 px-3 md:px-4 py-2 rounded-lg w-fit">
          <Clock className="w-4 h-4 md:w-5 md:h-5" />
          <div className="flex gap-1 font-mono text-base md:text-lg font-bold">
            <span>{String(timeLeft.hours).padStart(2, '0')}</span>:
            <span>{String(timeLeft.minutes).padStart(2, '0')}</span>:
            <span>{String(timeLeft.seconds).padStart(2, '0')}</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {flashSaleProducts.map((product) => (
          <ProductCardSimple key={product.id} {...product} />
        ))}
      </div>
    </div>
  )
}
