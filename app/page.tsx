import HeroSlider from '@/components/HeroSlider'
import CategoryMenu from '@/components/CategoryMenu'
import ProductGrid from '@/components/ProductGrid'
import FlashSales from '@/components/FlashSales'

export default function Home() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-4 md:py-6">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-6">
        <aside className="hidden md:block md:col-span-3">
          <CategoryMenu />
        </aside>
        
        <div className="md:col-span-9">
          <HeroSlider />
        </div>
      </div>

      <section className="mt-4 md:mt-8">
        <FlashSales />
      </section>

      <section className="mt-6 md:mt-8">
        <h2 className="text-xl md:text-2xl font-bold mb-3 md:mb-4">Recommended For You</h2>
        <ProductGrid />
      </section>
    </div>
  )
}
