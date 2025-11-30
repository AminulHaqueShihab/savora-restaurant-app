import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/db';
import { Restaurant } from '@/lib/models/Restaurant';

export async function GET(request: NextRequest) {
  try {
    await connectDB();
    const restaurants = await Restaurant.find().sort({ createdAt: -1 }).lean();
    return NextResponse.json(restaurants);
  } catch (error) {
    console.error('Error fetching restaurants:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

