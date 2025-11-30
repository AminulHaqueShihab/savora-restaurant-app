import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/db';
import { Reservation } from '@/lib/models/Reservation';

export async function POST(request: NextRequest) {
  try {
    await connectDB();
    const data = await request.json();

    const reservation = await Reservation.create({
      restaurantId: data.restaurantId,
      customerName: data.customerName,
      email: data.email,
      phone: data.phone,
      date: new Date(data.date),
      time: data.time,
      partySize: data.partySize,
      notes: data.notes,
      status: 'pending',
    });

    return NextResponse.json(reservation, { status: 201 });
  } catch (error) {
    console.error('Error creating reservation:', error);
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

    const reservations = await Reservation.find({ restaurantId })
      .sort({ date: -1, time: -1 })
      .lean();

    return NextResponse.json(reservations);
  } catch (error) {
    console.error('Error fetching reservations:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

