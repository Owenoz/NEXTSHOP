'use client'

import ProductCardSimple from './ProductCardSimple'

// Mock data - replace with actual Supabase query
const products = [
  {
    id: '1',
    name: 'Samsung Galaxy A54 5G Smartphone',
    price: 1200000,
    image_url: 'https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=400&h=400&fit=crop',
    stock: 15,
  },
  {
    id: '2',
    name: 'HP Laptop 15.6" Intel Core i5',
    price: 2500000,
    image_url: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400&h=400&fit=crop',
    stock: 8,
    discount: 15,
  },
  {
    id: '3',
    name: 'Sony Wireless Headphones WH-1000XM4',
    price: 450000,
    image_url: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop',
    stock: 0,
  },
  {
    id: '4',
    name: 'Nike Air Max Running Shoes',
    price: 280000,
    image_url: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=400&fit=crop',
    stock: 25,
  },
  {
    id: '5',
    name: 'LG 43" Smart TV Full HD',
    price: 1800000,
    image_url: 'https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=400&h=400&fit=crop',
    stock: 5,
    discount: 20,
  },
  {
    id: '6',
    name: 'Canon EOS M50 Camera',
    price: 3200000,
    image_url: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=400&h=400&fit=crop',
    stock: 3,
  },
  {
    id: '7',
    name: 'Adidas Sports Backpack',
    price: 85000,
    image_url: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&h=400&fit=crop',
    stock: 40,
  },
  {
    id: '8',
    name: 'Apple Watch Series 8',
    price: 1500000,
    image_url: 'https://images.unsplash.com/photo-1434494878577-86c23bcb06b9?w=400&h=400&fit=crop',
    stock: 12,
    discount: 10,
  },
  {
    id: '9',
    name: 'Wireless Gaming Mouse RGB',
    price: 95000,
    image_url: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400&h=400&fit=crop',
    stock: 30,
    discount: 25,
  },
  {
    id: '10',
    name: 'Mechanical Keyboard RGB Backlit',
    price: 180000,
    image_url: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=400&h=400&fit=crop',
    stock: 18,
  },
  {
    id: '11',
    name: 'Portable Bluetooth Speaker',
    price: 120000,
    image_url: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=400&h=400&fit=crop',
    stock: 45,
    discount: 30,
  },
  {
    id: '12',
    name: 'USB-C Hub 7-in-1 Adapter',
    price: 65000,
    image_url: 'https://images.unsplash.com/photo-1625948515291-69613efd103f?w=400&h=400&fit=crop',
    stock: 60,
  },
  {
    id: '13',
    name: 'Wireless Earbuds Pro',
    price: 250000,
    image_url: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=400&h=400&fit=crop',
    stock: 22,
    discount: 20,
  },
  {
    id: '14',
    name: 'Smart Fitness Band',
    price: 85000,
    image_url: 'https://images.unsplash.com/photo-1575311373937-040b8e1fd5b6?w=400&h=400&fit=crop',
    stock: 35,
  },
  {
    id: '15',
    name: 'HD Webcam 1080p',
    price: 150000,
    image_url: 'https://images.unsplash.com/photo-1614624532983-4ce03382d63d?w=400&h=400&fit=crop',
    stock: 28,
    discount: 15,
  },
  {
    id: '16',
    name: 'External SSD 1TB',
    price: 320000,
    image_url: 'https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?w=400&h=400&fit=crop',
    stock: 15,
  },
  {
    id: '17',
    name: 'Phone Stand Adjustable',
    price: 35000,
    image_url: 'https://images.unsplash.com/photo-1601784551446-20c9e07cdbdb?w=400&h=400&fit=crop',
    stock: 80,
  },
  {
    id: '18',
    name: 'LED Desk Lamp Smart',
    price: 75000,
    image_url: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=400&h=400&fit=crop',
    stock: 42,
    discount: 10,
  },
  {
    id: '19',
    name: 'Power Bank 30000mAh',
    price: 135000,
    image_url: 'https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?w=400&h=400&fit=crop',
    stock: 50,
  },
  {
    id: '20',
    name: 'Laptop Cooling Pad RGB',
    price: 95000,
    image_url: 'https://images.unsplash.com/photo-1625948515291-69613efd103f?w=400&h=400&fit=crop',
    stock: 25,
    discount: 20,
  },
]

export default function ProductGrid() {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
      {products.map((product) => (
        <ProductCardSimple key={product.id} {...product} />
      ))}
    </div>
  )
}
