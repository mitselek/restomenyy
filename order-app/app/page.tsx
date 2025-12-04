'use client'

import { useState, useEffect } from 'react'
import { menuData, getMenuItemById, type MenuItem } from '@/data/menu'

interface OrderItem {
  itemId: string
  quantity: number
}

interface OrderData {
  name: string
  email: string
  items: OrderItem[]
}

export default function Home() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [selectedItems, setSelectedItems] = useState<OrderItem[]>([])
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle')
  const [statusMessage, setStatusMessage] = useState('')
  const [isEditing, setIsEditing] = useState(false)

  // Load existing order from localStorage on mount
  useEffect(() => {
    const savedOrder = localStorage.getItem('restaurantOrder')
    if (savedOrder) {
      try {
        const orderData: OrderData = JSON.parse(savedOrder)
        setName(orderData.name)
        setEmail(orderData.email)
        setSelectedItems(orderData.items)
        setIsEditing(true)
      } catch (error) {
        console.error('Error loading saved order:', error)
      }
    }
  }, [])

  // Save to localStorage whenever order changes
  useEffect(() => {
    if (name || email || selectedItems.length > 0) {
      const orderData: OrderData = { name, email, items: selectedItems }
      localStorage.setItem('restaurantOrder', JSON.stringify(orderData))
    }
  }, [name, email, selectedItems])

  // Update item quantity
  const updateQuantity = (itemId: string, quantity: number) => {
    if (quantity === 0) {
      setSelectedItems(prev => prev.filter(item => item.itemId !== itemId))
    } else {
      setSelectedItems(prev => {
        const existing = prev.find(item => item.itemId === itemId)
        if (existing) {
          return prev.map(item =>
            item.itemId === itemId ? { ...item, quantity } : item
          )
        } else {
          return [...prev, { itemId, quantity }]
        }
      })
    }
  }

  // Get current quantity for an item
  const getQuantity = (itemId: string): number => {
    const item = selectedItems.find(i => i.itemId === itemId)
    return item ? item.quantity : 0
  }

  // Calculate total price in real-time
  const calculateTotal = (): number => {
    return selectedItems.reduce((total, orderItem) => {
      const menuItem = getMenuItemById(orderItem.itemId)
      return total + (menuItem ? menuItem.price * orderItem.quantity : 0)
    }, 0)
  }

  // Handle form submission
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!name.trim() || !email.trim()) {
      setStatusMessage('Please enter your name and email')
      setSubmitStatus('error')
      return
    }

    if (selectedItems.length === 0) {
      setStatusMessage('Please select at least one item')
      setSubmitStatus('error')
      return
    }

    setIsSubmitting(true)
    setSubmitStatus('idle')

    try {
      const response = await fetch('/api/submit-order', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name,
          email,
          items: selectedItems,
          isEdit: isEditing,
        }),
      })

      const data = await response.json()

      if (response.ok) {
        setSubmitStatus('success')
        setStatusMessage(
          isEditing
            ? 'Your order has been updated successfully!'
            : 'Your order has been submitted successfully!'
        )
        setIsEditing(true)
      } else {
        setSubmitStatus('error')
        setStatusMessage(data.error || 'Failed to submit order. Please try again.')
      }
    } catch (error) {
      setSubmitStatus('error')
      setStatusMessage('Network error. Please check your connection and try again.')
      console.error('Submit error:', error)
    } finally {
      setIsSubmitting(false)
    }
  }

  // Clear order
  const handleClear = () => {
    if (confirm('Are you sure you want to clear your order?')) {
      setName('')
      setEmail('')
      setSelectedItems([])
      setIsEditing(false)
      setSubmitStatus('idle')
      setStatusMessage('')
      localStorage.removeItem('restaurantOrder')
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-orange-100 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Odessa Resto - Group Order
          </h1>
          <p className="text-gray-600">
            {isEditing ? 'Edit your order below' : 'Select your items and submit your order'}
          </p>
        </div>

        {/* Order Form */}
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Personal Information */}
          <div className="bg-white rounded-lg shadow-lg p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">
              Your Information
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
                  Full Name *
                </label>
                <input
                  type="text"
                  id="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                  placeholder="John Doe"
                  required
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                  Email Address *
                </label>
                <input
                  type="email"
                  id="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                  placeholder="john@example.com"
                  required
                  disabled={isEditing}
                />
                {isEditing && (
                  <p className="text-xs text-gray-500 mt-1">
                    Email cannot be changed. Clear order to start fresh.
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* Menu Items */}
          <div className="bg-white rounded-lg shadow-lg p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">
              Menu Selection
            </h2>
            <div className="space-y-6">
              {menuData.map((category) => (
                <div key={category.name}>
                  <h3 className="text-lg font-semibold text-orange-600 mb-3 border-b pb-2">
                    {category.name}
                  </h3>
                  <div className="space-y-3">
                    {category.items.map((item) => {
                      const quantity = getQuantity(item.id)
                      return (
                        <div
                          key={item.id}
                          className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-md transition-colors"
                        >
                          <div className="flex-1">
                            <div className="font-medium text-gray-900">{item.name}</div>
                            {item.description && (
                              <div className="text-sm text-gray-500">{item.description}</div>
                            )}
                            <div className="text-sm font-semibold text-orange-600">
                              €{item.price.toFixed(2)}
                            </div>
                          </div>
                          <div className="flex items-center space-x-2">
                            <button
                              type="button"
                              onClick={() => updateQuantity(item.id, Math.max(0, quantity - 1))}
                              className="w-8 h-8 rounded-full bg-gray-200 hover:bg-gray-300 text-gray-700 font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
                              disabled={quantity === 0}
                            >
                              −
                            </button>
                            <span className="w-8 text-center font-semibold">
                              {quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => updateQuantity(item.id, quantity + 1)}
                              className="w-8 h-8 rounded-full bg-orange-500 hover:bg-orange-600 text-white font-semibold"
                            >
                              +
                            </button>
                          </div>
                        </div>
                      )
                    })}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Order Summary */}
          <div className="bg-white rounded-lg shadow-lg p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">
              Order Summary
            </h2>
            {selectedItems.length === 0 ? (
              <p className="text-gray-500 italic">No items selected</p>
            ) : (
              <div className="space-y-2">
                {selectedItems.map((orderItem) => {
                  const menuItem = getMenuItemById(orderItem.itemId)
                  if (!menuItem) return null
                  const itemTotal = menuItem.price * orderItem.quantity
                  return (
                    <div key={orderItem.itemId} className="flex justify-between text-gray-700">
                      <span>
                        {orderItem.quantity}x {menuItem.name}
                      </span>
                      <span className="font-medium">
                        €{itemTotal.toFixed(2)}
                      </span>
                    </div>
                  )
                })}
                <div className="border-t pt-2 mt-2">
                  <div className="flex justify-between text-lg font-bold text-gray-900">
                    <span>Total</span>
                    <span className="text-orange-600">
                      €{calculateTotal().toFixed(2)}
                    </span>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Status Message */}
          {submitStatus !== 'idle' && (
            <div
              className={`rounded-lg p-4 ${
                submitStatus === 'success'
                  ? 'bg-green-50 text-green-800 border border-green-200'
                  : 'bg-red-50 text-red-800 border border-red-200'
              }`}
            >
              {statusMessage}
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-3">
            <button
              type="submit"
              disabled={isSubmitting || selectedItems.length === 0}
              className="flex-1 bg-orange-500 hover:bg-orange-600 text-white font-semibold py-3 px-6 rounded-lg shadow-md disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              {isSubmitting ? 'Submitting...' : isEditing ? 'Update Order' : 'Submit Order'}
            </button>
            <button
              type="button"
              onClick={handleClear}
              className="sm:w-auto bg-gray-300 hover:bg-gray-400 text-gray-700 font-semibold py-3 px-6 rounded-lg shadow-md transition-colors"
            >
              Clear Order
            </button>
          </div>
        </form>

        {/* Footer */}
        <div className="mt-8 text-center text-gray-600 text-sm">
          <p>
            Questions? Contact the organizer • Your order is saved automatically
          </p>
        </div>
      </div>
    </div>
  )
}
