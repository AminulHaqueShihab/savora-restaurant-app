import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/db';
import { Restaurant } from '@/lib/models/Restaurant';

export async function PATCH(request: NextRequest) {
  try {
    await connectDB();
    const data = await request.json();

    // Get restaurant ID from request body
    const restaurantId = data.restaurantId;

    if (!restaurantId) {
      return NextResponse.json({ error: 'Restaurant ID is required' }, { status: 400 });
    }

    // Remove restaurantId from update data
    const { restaurantId: _, ...updateData } = data;

    const restaurant = await Restaurant.findByIdAndUpdate(restaurantId, updateData, {
      new: true,
      runValidators: true,
    });

    if (!restaurant) {
      return NextResponse.json({ error: 'Restaurant not found' }, { status: 404 });
    }

    return NextResponse.json(restaurant);
  } catch (error) {
    console.error('Error updating restaurant:', error);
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

    const restaurant = await Restaurant.findById(restaurantId).lean();

    if (!restaurant) {
      return NextResponse.json({ error: 'Restaurant not found' }, { status: 404 });
    }

    return NextResponse.json(restaurant);
  } catch (error) {
    console.error('Error fetching restaurant:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

