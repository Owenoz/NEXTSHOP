import { Metadata } from 'next'
import ProductDetails from '@/components/ProductDetails'

type Props = {
  params: { id: string }
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  // In production, fetch actual product data
  return {
    title: 'Product Name - Next Shop Ltd',
    description: 'Buy this amazing product with fast delivery across Uganda',
  }
}

export default function ProductPage({ params }: Props) {
  return <ProductDetails productId={params.id} />
}
