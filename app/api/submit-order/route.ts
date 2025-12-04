import { NextRequest, NextResponse } from 'next/server'
import { Resend } from 'resend'
import { getMenuItemById } from '@/data/menu'

// Initialize Resend with API key
const resend = new Resend(process.env.RESEND_API_KEY)

interface OrderItem {
  itemId: string
  quantity: number
}

interface OrderRequest {
  name: string
  email: string
  items: OrderItem[]
  isEdit: boolean
}

// In-memory storage for submitted orders (email-based duplicate prevention)
// In production, you'd use a database like Supabase, PostgreSQL, etc.
const submittedOrders = new Map<string, OrderRequest>()

export async function POST(request: NextRequest) {
  try {
    const body: OrderRequest = await request.json()
    const { name, email, items, isEdit } = body

    // Validation
    if (!name || !email || !items || items.length === 0) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      )
    }

    // Check for duplicate submission (if not editing)
    if (!isEdit && submittedOrders.has(email.toLowerCase())) {
      return NextResponse.json(
        { error: 'You have already submitted an order. Please edit your existing order instead.' },
        { status: 409 }
      )
    }

    // Store the order
    submittedOrders.set(email.toLowerCase(), body)

    // Calculate total
    let total = 0
    const orderDetails = items.map(orderItem => {
      const menuItem = getMenuItemById(orderItem.itemId)
      if (!menuItem) return null
      const itemTotal = menuItem.price * orderItem.quantity
      total += itemTotal
      return {
        name: menuItem.name,
        quantity: orderItem.quantity,
        price: menuItem.price,
        total: itemTotal,
      }
    }).filter(Boolean)

    // Send email notification
    try {
      await sendOrderEmail({
        name,
        email,
        orderDetails,
        total,
        isEdit,
      })
    } catch (emailError) {
      console.error('Email sending failed:', emailError)
      // Don't fail the request if email fails - order is still recorded
    }

    return NextResponse.json({
      success: true,
      message: isEdit ? 'Order updated successfully' : 'Order submitted successfully',
      orderId: email,
    })
  } catch (error) {
    console.error('Order submission error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

// Email sending function
async function sendOrderEmail({
  name,
  email,
  orderDetails,
  total,
  isEdit,
}: {
  name: string
  email: string
  orderDetails: any[]
  total: number
  isEdit: boolean
}) {
  const adminEmail = process.env.ADMIN_EMAIL
  if (!adminEmail) {
    console.warn('ADMIN_EMAIL not configured, skipping email')
    return
  }

  // Create email HTML
  const orderItemsHtml = orderDetails
    .map(
      (item) => `
        <tr>
          <td style="padding: 8px; border-bottom: 1px solid #e5e7eb;">${item.quantity}x ${item.name}</td>
          <td style="padding: 8px; border-bottom: 1px solid #e5e7eb; text-align: right;">€${item.price.toFixed(2)}</td>
          <td style="padding: 8px; border-bottom: 1px solid #e5e7eb; text-align: right; font-weight: 600;">€${item.total.toFixed(2)}</td>
        </tr>
      `
    )
    .join('')

  const emailHtml = `
    <!DOCTYPE html>
    <html>
      <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
      </head>
      <body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; padding: 20px;">
        <div style="background-color: #f97316; color: white; padding: 20px; border-radius: 8px 8px 0 0;">
          <h1 style="margin: 0; font-size: 24px;">
            ${isEdit ? '🔄 Order Updated' : '✅ New Order Received'}
          </h1>
        </div>

        <div style="background-color: #ffffff; padding: 20px; border: 1px solid #e5e7eb; border-top: none; border-radius: 0 0 8px 8px;">
          <h2 style="color: #f97316; margin-top: 0;">Order Details</h2>

          <div style="margin-bottom: 20px;">
            <p style="margin: 5px 0;"><strong>Name:</strong> ${name}</p>
            <p style="margin: 5px 0;"><strong>Email:</strong> ${email}</p>
            <p style="margin: 5px 0;"><strong>Status:</strong> <span style="color: ${isEdit ? '#f59e0b' : '#10b981'};">${isEdit ? 'UPDATED' : 'NEW'}</span></p>
          </div>

          <h3 style="color: #f97316;">Items Ordered</h3>
          <table style="width: 100%; border-collapse: collapse; margin-bottom: 20px;">
            <thead>
              <tr style="background-color: #fef3c7;">
                <th style="padding: 8px; text-align: left; border-bottom: 2px solid #f97316;">Item</th>
                <th style="padding: 8px; text-align: right; border-bottom: 2px solid #f97316;">Price</th>
                <th style="padding: 8px; text-align: right; border-bottom: 2px solid #f97316;">Total</th>
              </tr>
            </thead>
            <tbody>
              ${orderItemsHtml}
            </tbody>
            <tfoot>
              <tr>
                <td colspan="2" style="padding: 12px 8px; text-align: right; font-weight: bold; font-size: 18px;">Total:</td>
                <td style="padding: 12px 8px; text-align: right; font-weight: bold; font-size: 18px; color: #f97316;">€${total.toFixed(2)}</td>
              </tr>
            </tfoot>
          </table>

          <div style="background-color: #fef3c7; padding: 15px; border-radius: 6px; margin-top: 20px;">
            <p style="margin: 0; font-size: 14px; color: #92400e;">
              <strong>Note:</strong> This order was ${isEdit ? 'updated' : 'submitted'} via the online ordering system.
            </p>
          </div>
        </div>

        <div style="margin-top: 20px; text-align: center; color: #6b7280; font-size: 12px;">
          <p>Odessa Resto Group Order System</p>
        </div>
      </body>
    </html>
  `

  // Send email using Resend
  await resend.emails.send({
    from: 'Restaurant Orders <onboarding@resend.dev>', // Use your verified domain in production
    to: adminEmail,
    subject: `${isEdit ? '[UPDATED]' : '[NEW]'} Order from ${name} - €${total.toFixed(2)}`,
    html: emailHtml,
  })
}
