import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/db';
import { Restaurant } from '@/lib/models/Restaurant';
import { User } from '@/lib/models/User';
import { Order } from '@/lib/models/Order';

export async function GET(request: NextRequest) {
  try {
    await connectDB();

    const [restaurantsCount, usersCount, ordersCount] = await Promise.all([
      Restaurant.countDocuments(),
      User.countDocuments(),
      Order.countDocuments(),
    ]);

    return NextResponse.json({
      restaurantsCount,
      usersCount,
      ordersCount,
    });
  } catch (error) {
    console.error('Error fetching admin stats:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

