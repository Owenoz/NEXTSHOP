import OrderConfirmation from '@/components/OrderConfirmation'

export const metadata = {
  title: 'Order Confirmation - Next Shop Ltd',
  description: 'Your order has been placed successfully',
}

export default function OrderPage({ params }: { params: { id: string } }) {
  return <OrderConfirmation orderId={params.id} />
}
