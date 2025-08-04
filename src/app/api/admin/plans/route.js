import { NextResponse } from 'next/server';
import dbConnect from '../../../../lib/db.js';
import Plan from '../../../../models/Plan.js';

export async function GET() {
  try {
    await dbConnect();
    const plans = await Plan.find().sort('sortOrder');
    
    return NextResponse.json(plans);
  } catch (error) {
    console.error('Error fetching plans:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    const body = await request.json();
    await dbConnect();
    
    const plan = new Plan(body);
    await plan.save();
    
    return NextResponse.json(plan, { status: 201 });
  } catch (error) {
    console.error('Error creating plan:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
} 