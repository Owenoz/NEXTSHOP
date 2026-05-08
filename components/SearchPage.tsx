'use client'

import { useState } from 'react'
import { Search, SlidersHorizontal } from 'lucide-react'
import ProductCardSimple from './ProductCardSimple'

const categories = ['All', 'Electronics', 'Fashion', 'Home & Garden', 'Health & Beauty']
const priceRanges = [
  { label: 'All Prices', min: 0, max: Infinity },
  { label: 'Under 100,000 UGX', min: 0, max: 100000 },
  { label: '100,000 - 500,000 UGX', min: 100000, max: 500000 },
  { label: '500,000 - 1,000,000 UGX', min: 500000, max: 1000000 },
  { label: 'Above 1,000,000 UGX', min: 1000000, max: Infinity },
]

const mockProducts = [
  { id: '1', name: 'Samsung Galaxy A54', price: 1200000, image_url: 'https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=400&h=400&fit=crop', stock: 15, category: 'Electronics' },
  { id: '2', name: 'HP Laptop 15.6"', price: 2500000, image_url: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400&h=400&fit=crop', stock: 8, category: 'Electronics', discount: 15 },
  { id: '3', name: 'Nike Air Max Shoes', price: 280000, image_url: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=400&fit=crop', stock: 25, category: 'Fashion' },
  { id: '4', name: 'Sony Headphones', price: 450000, image_url: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop', stock: 18, category: 'Electronics' },
  { id: '5', name: 'Smart Watch', price: 180000, image_url: 'https://images.unsplash.com/photo-1579586337278-3befd40fd17a?w=400&h=400&fit=crop', stock: 30, category: 'Electronics', discount: 20 },
  { id: '6', name: 'Adidas Backpack', price: 85000, image_url: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&h=400&fit=crop', stock: 40, category: 'Fashion' },
  { id: '7', name: 'Canon Camera', price: 3200000, image_url: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=400&h=400&fit=crop', stock: 5, category: 'Electronics' },
  { id: '8', name: 'Gaming Mouse', price: 95000, image_url: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400&h=400&fit=crop', stock: 35, category: 'Electronics', discount: 25 },
]

export default function SearchPage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [selectedPriceRange, setSelectedPriceRange] = useState(priceRanges[0])
  const [showFilters, setShowFilters] = useState(false)

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="mb-6">
        <div className="flex gap-4">
          <div className="flex-1 relative">
            <input
              type="text"
              placeholder="Search products..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="input-field pl-12"
            />
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          </div>
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="btn-secondary flex items-center gap-2 md:hidden"
          >
            <SlidersHorizontal className="w-5 h-5" />
            Filters
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <aside className={`${showFilters ? 'block' : 'hidden'} md:block`}>
          <div className="bg-white rounded-lg shadow-md p-6 space-y-6">
            <div>
              <h3 className="font-semibold mb-3">Category</h3>
              <div className="space-y-2">
                {categories.map((cat) => (
                  <label key={cat} className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="category"
                      checked={selectedCategory === cat}
                      onChange={() => setSelectedCategory(cat)}
                      className="text-primary-600"
                    />
                    <span>{cat}</span>
                  </label>
                ))}
              </div>
            </div>

            <div>
              <h3 className="font-semibold mb-3">Price Range</h3>
              <div className="space-y-2">
                {priceRanges.map((range) => (
                  <label key={range.label} className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="price"
                      checked={selectedPriceRange.label === range.label}
                      onChange={() => setSelectedPriceRange(range)}
                      className="text-primary-600"
                    />
                    <span className="text-sm">{range.label}</span>
                  </label>
                ))}
              </div>
            </div>
          </div>
        </aside>

        <div className="md:col-span-3">
          <div className="mb-4">
            <p className="text-gray-600">Showing {mockProducts.length} results</p>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
            {mockProducts.map((product) => (
              <ProductCardSimple key={product.id} {...product} />
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
