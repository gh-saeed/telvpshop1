import { NextResponse } from 'next/server';
import dbConnect from '../../../../lib/db.js';
import Server from '../../../../models/Server.js';

export async function GET() {
  try {
    await dbConnect();
    const servers = await Server.find().sort('name');
    
    return NextResponse.json(servers);
  } catch (error) {
    console.error('Error fetching servers:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    const body = await request.json();
    await dbConnect();
    
    const server = new Server(body);
    await server.save();
    
    return NextResponse.json(server, { status: 201 });
  } catch (error) {
    console.error('Error creating server:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
} 