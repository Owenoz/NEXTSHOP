'use client'

import { useState } from 'react'
import { Package, ShoppingBag, Users, Settings } from 'lucide-react'
import { formatUGX } from '@/lib/utils'

type Tab = 'products' | 'orders' | 'settings'

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState<Tab>('products')

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">Admin Dashboard</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 mb-1">Total Products</p>
              <p className="text-3xl font-bold">248</p>
            </div>
            <Package className="w-12 h-12 text-primary-600" />
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 mb-1">Total Orders</p>
              <p className="text-3xl font-bold">1,432</p>
            </div>
            <ShoppingBag className="w-12 h-12 text-green-600" />
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 mb-1">Total Customers</p>
              <p className="text-3xl font-bold">892</p>
            </div>
            <Users className="w-12 h-12 text-blue-600" />
          </div>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-md">
        <div className="border-b">
          <div className="flex">
            <button
              onClick={() => setActiveTab('products')}
              className={`px-6 py-4 font-semibold ${
                activeTab === 'products'
                  ? 'border-b-2 border-primary-600 text-primary-600'
                  : 'text-gray-600'
              }`}
            >
              Products
            </button>
            <button
              onClick={() => setActiveTab('orders')}
              className={`px-6 py-4 font-semibold ${
                activeTab === 'orders'
                  ? 'border-b-2 border-primary-600 text-primary-600'
                  : 'text-gray-600'
              }`}
            >
              Orders
            </button>
            <button
              onClick={() => setActiveTab('settings')}
              className={`px-6 py-4 font-semibold ${
                activeTab === 'settings'
                  ? 'border-b-2 border-primary-600 text-primary-600'
                  : 'text-gray-600'
              }`}
            >
              Settings
            </button>
          </div>
        </div>

        <div className="p-6">
          {activeTab === 'products' && <ProductsTab />}
          {activeTab === 'orders' && <OrdersTab />}
          {activeTab === 'settings' && <SettingsTab />}
        </div>
      </div>
    </div>
  )
}

function ProductsTab() {
  const products = [
    { id: '1', name: 'Samsung Galaxy A54', stock: 15, price: 1200000 },
    { id: '2', name: 'HP Laptop 15.6"', stock: 8, price: 2500000 },
    { id: '3', name: 'Sony Headphones', stock: 0, price: 450000 },
  ]

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-bold">Product Inventory</h2>
        <button className="btn-primary">Add New Product</button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-4 py-3 text-left">Product Name</th>
              <th className="px-4 py-3 text-left">Price</th>
              <th className="px-4 py-3 text-left">Stock</th>
              <th className="px-4 py-3 text-left">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {products.map((product) => (
              <tr key={product.id}>
                <td className="px-4 py-3">{product.name}</td>
                <td className="px-4 py-3">{formatUGX(product.price)}</td>
                <td className="px-4 py-3">
                  <span className={`px-2 py-1 rounded text-sm ${
                    product.stock === 0 ? 'bg-red-100 text-red-700' : 'bg-green-100 text-green-700'
                  }`}>
                    {product.stock} units
                  </span>
                </td>
                <td className="px-4 py-3">
                  <button className="text-primary-600 hover:underline mr-4">Edit</button>
                  <button className="text-red-600 hover:underline">Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

function OrdersTab() {
  const orders = [
    { id: 'ORD-001', customer: 'John Doe', total: 1200000, status: 'Pending', region: 'Kampala Central' },
    { id: 'ORD-002', customer: 'Jane Smith', total: 2500000, status: 'Delivered', region: 'Wakiso' },
    { id: 'ORD-003', customer: 'Bob Johnson', total: 450000, status: 'Processing', region: 'Entebbe' },
  ]

  return (
    <div>
      <h2 className="text-xl font-bold mb-6">Recent Orders</h2>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-4 py-3 text-left">Order ID</th>
              <th className="px-4 py-3 text-left">Customer</th>
              <th className="px-4 py-3 text-left">Region</th>
              <th className="px-4 py-3 text-left">Total</th>
              <th className="px-4 py-3 text-left">Status</th>
              <th className="px-4 py-3 text-left">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {orders.map((order) => (
              <tr key={order.id}>
                <td className="px-4 py-3 font-mono">{order.id}</td>
                <td className="px-4 py-3">{order.customer}</td>
                <td className="px-4 py-3">{order.region}</td>
                <td className="px-4 py-3">{formatUGX(order.total)}</td>
                <td className="px-4 py-3">
                  <span className={`px-2 py-1 rounded text-sm ${
                    order.status === 'Delivered' ? 'bg-green-100 text-green-700' :
                    order.status === 'Processing' ? 'bg-blue-100 text-blue-700' :
                    'bg-yellow-100 text-yellow-700'
                  }`}>
                    {order.status}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <button className="text-primary-600 hover:underline">View Details</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

function SettingsTab() {
  return (
    <div>
      <h2 className="text-xl font-bold mb-6">WhatsApp Settings</h2>

      <div className="max-w-2xl space-y-6">
        <div>
          <label className="block text-sm font-semibold mb-2">Business WhatsApp Number</label>
          <input
            type="text"
            placeholder="+256 700 000 000"
            className="input-field"
          />
          <p className="text-sm text-gray-600 mt-1">
            This number will be used for WhatsApp order notifications
          </p>
        </div>

        <div>
          <label className="block text-sm font-semibold mb-2">Default Message Template</label>
          <textarea
            rows={4}
            className="input-field"
            defaultValue="Hello, I am interested in [Product Name] - Price: [Price] UGX. Is it available?"
          />
        </div>

        <button className="btn-primary">Save Settings</button>
      </div>
    </div>
  )
}
