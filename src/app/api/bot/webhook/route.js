import { NextResponse } from 'next/server';
import { initializeBot } from '../../../../lib/telegram.js';

const bot = initializeBot();

export async function POST(request) {
  try {
    const body = await request.json();
    
    // Handle webhook
    await bot.handleUpdate(body);
    
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error('Webhook error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

export async function GET() {
  return NextResponse.json({ message: 'Telegram bot webhook endpoint' });
} 