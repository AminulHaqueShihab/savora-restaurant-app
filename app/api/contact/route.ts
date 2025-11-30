import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/db';
import { ContactMessage } from '@/lib/models/ContactMessage';

export async function POST(request: NextRequest) {
  try {
    await connectDB();
    const data = await request.json();

    const message = await ContactMessage.create({
      restaurantId: data.restaurantId,
      name: data.name,
      email: data.email,
      phone: data.phone,
      message: data.message,
    });

    return NextResponse.json(message, { status: 201 });
  } catch (error) {
    console.error('Error creating contact message:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

