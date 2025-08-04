import { NextResponse } from 'next/server';
import dbConnect from '../../../../lib/db.js';
import Ticket from '../../../../models/Ticket.js';

export async function GET() {
  try {
    await dbConnect();
    const tickets = await Ticket.find()
      .populate('userId', 'telegramId username firstName lastName')
      .sort('-createdAt');
    
    return NextResponse.json(tickets);
  } catch (error) {
    console.error('Error fetching tickets:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

export async function PATCH(request) {
  try {
    const { id, status, assignedTo } = await request.json();
    await dbConnect();
    
    const updateData = {};
    if (status) updateData.status = status;
    if (assignedTo) updateData.assignedTo = assignedTo;
    
    const ticket = await Ticket.findByIdAndUpdate(
      id,
      updateData,
      { new: true }
    ).populate('userId');
    
    if (!ticket) {
      return NextResponse.json({ error: 'Ticket not found' }, { status: 404 });
    }
    
    return NextResponse.json(ticket);
  } catch (error) {
    console.error('Error updating ticket:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    const { ticketId, message, sender } = await request.json();
    await dbConnect();
    
    const ticket = await Ticket.findById(ticketId);
    if (!ticket) {
      return NextResponse.json({ error: 'Ticket not found' }, { status: 404 });
    }
    
    ticket.messages.push({
      sender,
      message,
      timestamp: new Date(),
    });
    
    await ticket.save();
    
    return NextResponse.json(ticket);
  } catch (error) {
    console.error('Error adding message to ticket:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
} 