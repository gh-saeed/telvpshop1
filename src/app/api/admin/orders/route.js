import { NextResponse } from 'next/server';
import dbConnect from '../../../../lib/db.js';
import Order from '../../../../models/Order.js';

export async function GET() {
  try {
    await dbConnect();
    const orders = await Order.find()
      .populate('userId', 'telegramId username firstName lastName')
      .populate('planId', 'name price duration')
      .sort('-createdAt');
    
    return NextResponse.json(orders);
  } catch (error) {
    console.error('Error fetching orders:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

export async function PATCH(request) {
  try {
    const { id, status } = await request.json();
    await dbConnect();
    
    const order = await Order.findByIdAndUpdate(
      id,
      { status },
      { new: true }
    ).populate('userId planId');
    
    if (!order) {
      return NextResponse.json({ error: 'Order not found' }, { status: 404 });
    }
    
    return NextResponse.json(order);
  } catch (error) {
    console.error('Error updating order:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
} 