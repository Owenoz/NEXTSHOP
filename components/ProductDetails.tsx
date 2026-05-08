'use client'

import { useState } from 'react'
import Image from 'next/image'
import { ShoppingCart, Heart, Share2, Truck, Shield, MessageCircle } from 'lucide-react'
import { formatUGX, generateWhatsAppLink } from '@/lib/utils'
import { useCartStore } from '@/lib/store'
import ProductCard from './ProductCard'

// Mock data - replace with actual Supabase query
const mockProduct = {
  id: '1',
  name: 'Samsung Galaxy A54 5G Smartphone',
  description: 'Experience the power of 5G with the Samsung Galaxy A54. Features a stunning 6.4" Super AMOLED display, 50MP triple camera system, and long-lasting 5000mAh battery. Perfect for photography, gaming, and everyday use.',
  price: 1200000,
  image_url: 'https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=800&h=800&fit=crop',
  images: [
    'https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=800&h=800&fit=crop',
    'https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=800&h=800&fit=crop',
    'https://images.unsplash.com/photo-1585060544812-6b45742d762f?w=800&h=800&fit=crop',
  ],
  category: 'Electronics',
  brand: 'Samsung',
  stock: 15,
  colors: ['Awesome Black', 'Awesome White', 'Awesome Violet'],
  sizes: ['128GB', '256GB'],
}

const similarProducts = [
  {
    id: '2',
    name: 'iPhone 13 Pro',
    price: 3500000,
    image_url: 'https://images.unsplash.com/photo-1632661674596-df8be070a5c5?w=400&h=400&fit=crop',
    stock: 8,
  },
  {
    id: '3',
    name: 'Google Pixel 7 Pro',
    price: 1800000,
    image_url: 'https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=400&h=400&fit=crop',
    stock: 12,
  },
  {
    id: '4',
    name: 'OnePlus 11 5G',
    price: 2200000,
    image_url: 'https://images.unsplash.com/photo-1585060544812-6b45742d762f?w=400&h=400&fit=crop',
    stock: 6,
  },
  {
    id: '5',
    name: 'Xiaomi 13 Pro',
    price: 1950000,
    image_url: 'https://images.unsplash.com/photo-1567581935884-3349723552ca?w=400&h=400&fit=crop',
    stock: 10,
  },
]

export default function ProductDetails({ productId }: { productId: string }) {
  const [selectedImage, setSelectedImage] = useState(0)
  const [selectedColor, setSelectedColor] = useState(mockProduct.colors?.[0])
  const [selectedSize, setSelectedSize] = useState(mockProduct.sizes?.[0])
  const [quantity, setQuantity] = useState(1)
  const addItem = useCartStore((state) => state.addItem)

  const handleAddToCart = () => {
    addItem({
      id: mockProduct.id,
      name: mockProduct.name,
      price: mockProduct.price,
      image_url: mockProduct.image_url,
      quantity,
      selectedColor,
      selectedSize,
    })
  }

  const whatsappLink = generateWhatsAppLink(mockProduct.name, mockProduct.price)

  return (
    <div className="max-w-7xl mx-auto px-4 py-4 md:py-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-8 mb-8 md:mb-12">
        {/* Image Gallery */}
        <div>
          <div className="relative aspect-square rounded-lg overflow-hidden mb-3 md:mb-4 bg-gray-100">
            <Image
              src={mockProduct.images[selectedImage]}
              alt={mockProduct.name}
              fill
              className="object-cover"
            />
          </div>
          <div className="grid grid-cols-3 gap-2">
            {mockProduct.images.map((img, idx) => (
              <button
                key={idx}
                onClick={() => setSelectedImage(idx)}
                className={`relative aspect-square rounded-lg overflow-hidden border-2 ${
                  selectedImage === idx ? 'border-primary-600' : 'border-gray-200'
                }`}
              >
                <Image src={img} alt={`View ${idx + 1}`} fill className="object-cover" />
              </button>
            ))}
          </div>
        </div>

        {/* Product Info */}
        <div>
          <h1 className="text-2xl md:text-3xl font-bold mb-3 md:mb-4">{mockProduct.name}</h1>
          <div className="flex items-center gap-3 md:gap-4 mb-3 md:mb-4 text-xs md:text-sm">
            <span className="text-gray-600">Brand: {mockProduct.brand}</span>
            <span className="text-gray-600">|</span>
            <span className="text-gray-600">In Stock: {mockProduct.stock} units</span>
          </div>

          <div className="bg-gray-50 p-4 md:p-6 rounded-lg mb-4 md:mb-6">
            <div className="text-2xl md:text-3xl font-bold text-primary-600 mb-2">
              {formatUGX(mockProduct.price)}
            </div>
            <p className="text-sm text-gray-600">VAT included</p>
          </div>

          {/* Color Selection */}
          {mockProduct.colors && (
            <div className="mb-6">
              <label className="block text-sm font-semibold mb-2">Color</label>
              <div className="flex gap-2">
                {mockProduct.colors.map((color) => (
                  <button
                    key={color}
                    onClick={() => setSelectedColor(color)}
                    className={`px-4 py-2 rounded-lg border-2 transition-colors ${
                      selectedColor === color
                        ? 'border-primary-600 bg-primary-50'
                        : 'border-gray-300 hover:border-gray-400'
                    }`}
                  >
                    {color}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Size Selection */}
          {mockProduct.sizes && (
            <div className="mb-6">
              <label className="block text-sm font-semibold mb-2">Storage</label>
              <div className="flex gap-2">
                {mockProduct.sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`px-4 py-2 rounded-lg border-2 transition-colors ${
                      selectedSize === size
                        ? 'border-primary-600 bg-primary-50'
                        : 'border-gray-300 hover:border-gray-400'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Quantity */}
          <div className="mb-6">
            <label className="block text-sm font-semibold mb-2">Quantity</label>
            <div className="flex items-center gap-4">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="w-10 h-10 rounded-lg border border-gray-300 hover:bg-gray-50"
              >
                -
              </button>
              <span className="text-xl font-semibold w-12 text-center">{quantity}</span>
              <button
                onClick={() => setQuantity(Math.min(mockProduct.stock, quantity + 1))}
                className="w-10 h-10 rounded-lg border border-gray-300 hover:bg-gray-50"
              >
                +
              </button>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="space-y-3 mb-6">
            <button
              onClick={handleAddToCart}
              className="w-full btn-primary flex items-center justify-center gap-2 py-4 text-lg"
            >
              <ShoppingCart className="w-5 h-5" />
              Add to Cart
            </button>
            
            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full bg-green-600 hover:bg-green-700 text-white font-medium py-4 rounded-lg flex items-center justify-center gap-2 transition-colors"
            >
              <MessageCircle className="w-5 h-5" />
              Order via WhatsApp
            </a>

            <div className="flex gap-3">
              <button className="flex-1 btn-secondary flex items-center justify-center gap-2">
                <Heart className="w-5 h-5" />
                Save
              </button>
              <button className="flex-1 btn-secondary flex items-center justify-center gap-2">
                <Share2 className="w-5 h-5" />
                Share
              </button>
            </div>
          </div>

          {/* Features */}
          <div className="grid grid-cols-3 gap-4 py-6 border-t border-b">
            <div className="text-center">
              <Truck className="w-8 h-8 mx-auto mb-2 text-primary-600" />
              <p className="text-sm font-semibold">Fast Delivery</p>
              <p className="text-xs text-gray-600">2-5 days</p>
            </div>
            <div className="text-center">
              <Shield className="w-8 h-8 mx-auto mb-2 text-primary-600" />
              <p className="text-sm font-semibold">Warranty</p>
              <p className="text-xs text-gray-600">1 Year</p>
            </div>
            <div className="text-center">
              <MessageCircle className="w-8 h-8 mx-auto mb-2 text-primary-600" />
              <p className="text-sm font-semibold">Support</p>
              <p className="text-xs text-gray-600">24/7</p>
            </div>
          </div>
        </div>
      </div>

      {/* Description */}
      <div className="bg-white rounded-lg shadow-md p-6 mb-8">
        <h2 className="text-2xl font-bold mb-4">Product Description</h2>
        <p className="text-gray-700 leading-relaxed">{mockProduct.description}</p>
      </div>

      {/* Similar Products */}
      <div>
        <h2 className="text-2xl font-bold mb-6">Similar Products</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {similarProducts.map((product) => (
            <ProductCard key={product.id} {...product} />
          ))}
        </div>
      </div>
    </div>
  )
}
