'use client'

import Image from 'next/image'

export default function TestImages() {
  const testImages = [
    'https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=400&h=400&fit=crop',
    'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400&h=400&fit=crop',
    'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop',
  ]

  return (
    <div className="p-8">
      <h2 className="text-2xl font-bold mb-4">Image Test</h2>
      <div className="grid grid-cols-3 gap-4">
        {testImages.map((src, idx) => (
          <div key={idx} className="relative w-full aspect-square border-2 border-gray-300">
            <Image
              src={src}
              alt={`Test ${idx + 1}`}
              fill
              className="object-cover"
              onError={(e) => {
                console.error('Image failed to load:', src)
              }}
              onLoad={() => {
                console.log('Image loaded successfully:', src)
              }}
            />
          </div>
        ))}
      </div>
      
      <div className="mt-8">
        <h3 className="font-bold mb-2">Using regular img tags:</h3>
        <div className="grid grid-cols-3 gap-4">
          {testImages.map((src, idx) => (
            <img 
              key={idx}
              src={src}
              alt={`Test ${idx + 1}`}
              className="w-full aspect-square object-cover border-2 border-blue-300"
            />
          ))}
        </div>
      </div>
    </div>
  )
}
