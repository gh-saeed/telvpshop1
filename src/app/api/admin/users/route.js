import { NextResponse } from 'next/server';
import dbConnect from '../../../../lib/db.js';
import User from '../../../../models/User.js';

export async function GET() {
  try {
    await dbConnect();
    const users = await User.find().populate('subscription.planId').sort('-createdAt');
    
    return NextResponse.json(users);
  } catch (error) {
    console.error('Error fetching users:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    const body = await request.json();
    await dbConnect();
    
    const user = new User(body);
    await user.save();
    
    return NextResponse.json(user, { status: 201 });
  } catch (error) {
    console.error('Error creating user:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
} 