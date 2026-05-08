'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { CheckCircle, Package, MapPin, Phone } from 'lucide-react'
import { supabase } from '@/lib/supabase'
import { formatUGX } from '@/lib/utils'

export default function OrderConfirmation({ orderId }: { orderId: string }) {
  const [order, setOrder] = useState<any>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchOrder = async () => {
      const { data, error } = await supabase
        .from('orders')
        .select('*')
        .eq('id', orderId)
        .single()

      if (!error && data) {
        setOrder(data)
      }
      setLoading(false)
    }

    fetchOrder()
  }, [orderId])

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    )
  }

  if (!order) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-16 text-center">
        <h2 className="text-2xl font-bold mb-4">Order not found</h2>
        <Link href="/" className="btn-primary">
          Go Home
        </Link>
      </div>
    )
  }

  return (
    <div className="max-w-3xl mx-auto px-4 py-16">
      <div className="text-center mb-8">
        <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <CheckCircle className="w-12 h-12 text-green-600" />
        </div>
        <h1 className="text-3xl font-bold mb-2">Order Confirmed!</h1>
        <p className="text-gray-600">Thank you for your purchase</p>
        <p className="text-sm text-gray-500 mt-2">Order ID: {order.id}</p>
      </div>

      <div className="bg-white rounded-lg shadow-md p-6 mb-6">
        <h2 className="text-xl font-bold mb-4">Order Details</h2>
        
        <div className="space-y-4">
          <div className="flex items-start gap-3">
            <Package className="w-5 h-5 text-primary-600 mt-1" />
            <div>
              <p className="font-semibold">Status</p>
              <p className="text-gray-600 capitalize">{order.status}</p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <MapPin className="w-5 h-5 text-primary-600 mt-1" />
            <div>
              <p className="font-semibold">Delivery Address</p>
              <p className="text-gray-600">{order.delivery_address}</p>
              <p className="text-gray-600">{order.region}</p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <Phone className="w-5 h-5 text-primary-600 mt-1" />
            <div>
              <p className="font-semibold">Contact</p>
              <p className="text-gray-600">{order.customer_phone}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-md p-6 mb-6">
        <h2 className="text-xl font-bold mb-4">Order Summary</h2>
        
        <div className="space-y-3">
          <div className="flex justify-between">
            <span className="text-gray-600">Subtotal</span>
            <span className="font-semibold">{formatUGX(order.subtotal)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600">Delivery Fee</span>
            <span className="font-semibold">{formatUGX(order.delivery_fee)}</span>
          </div>
          <div className="border-t pt-3 flex justify-between text-lg font-bold">
            <span>Total</span>
            <span className="text-primary-600">{formatUGX(order.total)}</span>
          </div>
        </div>
      </div>

      <div className="text-center space-y-4">
        <p className="text-gray-600">
          We'll send you updates about your order via email
        </p>
        <div className="flex gap-4 justify-center">
          <Link href="/account" className="btn-primary">
            View Orders
          </Link>
          <Link href="/" className="btn-secondary">
            Continue Shopping
          </Link>
        </div>
      </div>
    </div>
  )
}
