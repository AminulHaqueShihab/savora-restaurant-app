import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/db';
import { Restaurant } from '@/lib/models/Restaurant';

export async function PATCH(request: NextRequest) {
  try {
    await connectDB();
    const { restaurantId, featureFlags } = await request.json();

    if (!restaurantId || !featureFlags) {
      return NextResponse.json(
        { error: 'Restaurant ID and feature flags are required' },
        { status: 400 }
      );
    }

    const restaurant = await Restaurant.findByIdAndUpdate(
      restaurantId,
      { featureFlags },
      { new: true, runValidators: true }
    );

    if (!restaurant) {
      return NextResponse.json({ error: 'Restaurant not found' }, { status: 404 });
    }

    return NextResponse.json(restaurant);
  } catch (error) {
    console.error('Error updating feature flags:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

