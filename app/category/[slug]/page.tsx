import CategoryPage from '@/components/CategoryPage'

export const metadata = {
  title: 'Category - Next Shop Ltd',
  description: 'Browse products by category',
}

export default function Category({ params }: { params: { slug: string } }) {
  return <CategoryPage slug={params.slug} />
}
