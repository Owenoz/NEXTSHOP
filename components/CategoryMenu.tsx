'use client'

import { ChevronRight } from 'lucide-react'
import Link from 'next/link'

const categories = [
  { name: 'Electronics', slug: 'electronics' },
  { name: 'Fashion', slug: 'fashion' },
  { name: 'Home & Garden', slug: 'home-garden' },
  { name: 'Health & Beauty', slug: 'health-beauty' },
  { name: 'Sports & Outdoors', slug: 'sports-outdoors' },
  { name: 'Phones & Tablets', slug: 'phones-tablets' },
  { name: 'Computing', slug: 'computing' },
  { name: 'Appliances', slug: 'appliances' },
  { name: 'Baby Products', slug: 'baby-products' },
  { name: 'Gaming', slug: 'gaming' },
]

export default function CategoryMenu() {
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden">
      <div className="bg-primary-600 text-white px-4 py-3 font-semibold">
        Categories
      </div>
      <ul className="divide-y divide-gray-200">
        {categories.map((category) => (
          <li key={category.slug}>
            <Link
              href={`/category/${category.slug}`}
              className="flex items-center justify-between px-4 py-3 hover:bg-gray-50 transition-colors"
            >
              <span>{category.name}</span>
              <ChevronRight className="w-4 h-4 text-gray-400" />
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}
