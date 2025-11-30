import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/db';
import { Restaurant } from '@/lib/models/Restaurant';

export async function PATCH(request: NextRequest) {
  try {
    await connectDB();
    const { restaurantId, theme } = await request.json();

    if (!restaurantId || !theme) {
      return NextResponse.json(
        { error: 'Restaurant ID and theme are required' },
        { status: 400 }
      );
    }

    const restaurant = await Restaurant.findByIdAndUpdate(
      restaurantId,
      { theme },
      { new: true, runValidators: true }
    );

    if (!restaurant) {
      return NextResponse.json({ error: 'Restaurant not found' }, { status: 404 });
    }

    return NextResponse.json(restaurant);
  } catch (error) {
    console.error('Error updating theme:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

