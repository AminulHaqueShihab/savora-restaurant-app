import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/db';
import { Order } from '@/lib/models/Order';

export async function POST(request: NextRequest) {
  try {
    await connectDB();
    const data = await request.json();

    const order = await Order.create({
      restaurantId: data.restaurantId,
      items: data.items,
      subtotal: data.subtotal,
      tax: data.tax,
      fees: data.fees,
      total: data.total,
      type: data.type,
      customer: data.customer,
      status: 'new',
    });

    return NextResponse.json(order, { status: 201 });
  } catch (error) {
    console.error('Error creating order:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

export async function GET(request: NextRequest) {
  try {
    await connectDB();
    const { searchParams } = new URL(request.url);
    const restaurantId = searchParams.get('restaurantId');

    if (!restaurantId) {
      return NextResponse.json({ error: 'Restaurant ID is required' }, { status: 400 });
    }

    const orders = await Order.find({ restaurantId })
      .sort({ createdAt: -1 })
      .lean();

    return NextResponse.json(orders);
  } catch (error) {
    console.error('Error fetching orders:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

