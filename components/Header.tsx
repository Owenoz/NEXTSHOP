'use client'

import { Search, ShoppingCart, User, X } from 'lucide-react'
import Link from 'next/link'
import { useCartStore } from '@/lib/store'
import { useState } from 'react'

export default function Header() {
  const totalItems = useCartStore((state) => state.getTotalItems())
  const [searchQuery, setSearchQuery] = useState('')
  const [showMobileSearch, setShowMobileSearch] = useState(false)

  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      {/* Top Banner - Hidden on mobile */}
      <div className="hidden md:block bg-primary-600 text-white py-2 px-4 text-sm">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <span>Free delivery on orders above 100,000 UGX</span>
          <span>Call us: +256 700 000 000</span>
        </div>
      </div>
      
      {/* Main Header */}
      <div className="max-w-7xl mx-auto px-4 py-3 md:py-4">
        <div className="flex items-center justify-between gap-3">
          {/* Logo */}
          <Link href="/" className="text-xl md:text-2xl font-bold text-primary-600 whitespace-nowrap">
            Next Shop
          </Link>
          
          {/* Desktop Search */}
          <div className="hidden md:flex flex-1 max-w-2xl">
            <div className="relative w-full">
              <input
                type="text"
                placeholder="Search products, brands and categories..."
                className="w-full pl-4 pr-12 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <button 
                type="button"
                aria-label="Search"
                className="absolute right-0 top-0 h-full px-6 bg-primary-600 text-white rounded-r-lg hover:bg-primary-700 transition-colors"
              >
                <Search className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Mobile Search Toggle & Cart */}
          <div className="flex md:hidden items-center gap-3">
            <button
              type="button"
              onClick={() => setShowMobileSearch(!showMobileSearch)}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              aria-label={showMobileSearch ? 'Close search' : 'Open search'}
            >
              {showMobileSearch ? <X className="w-5 h-5" /> : <Search className="w-5 h-5" />}
            </button>
            
            <Link href="/cart" className="relative p-2 hover:bg-gray-100 rounded-lg transition-colors">
              <ShoppingCart className="w-5 h-5" />
              {totalItems > 0 && (
                <span className="absolute top-0 right-0 bg-primary-600 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                  {totalItems}
                </span>
              )}
            </Link>
          </div>
          
          {/* Desktop Account & Cart */}
          <div className="hidden md:flex items-center gap-6">
            <Link href="/account" className="flex items-center gap-2 hover:text-primary-600 transition-colors">
              <User className="w-5 h-5" />
              <span>Account</span>
            </Link>
            
            <Link href="/cart" className="relative flex items-center gap-2 hover:text-primary-600 transition-colors">
              <ShoppingCart className="w-5 h-5" />
              <span>Cart</span>
              {totalItems > 0 && (
                <span className="absolute -top-2 -right-2 bg-primary-600 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                  {totalItems}
                </span>
              )}
            </Link>
          </div>
        </div>

        {/* Mobile Search Bar */}
        {showMobileSearch && (
          <div className="mt-3 md:hidden">
            <div className="relative">
              <input
                type="text"
                placeholder="Search products..."
                className="w-full pl-4 pr-12 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                autoFocus
              />
              <button 
                type="button"
                aria-label="Search"
                className="absolute right-0 top-0 h-full px-4 bg-primary-600 text-white rounded-r-lg"
              >
                <Search className="w-5 h-5" />
              </button>
            </div>
          </div>
        )}
      </div>
    </header>
  )
}
