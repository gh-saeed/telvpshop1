import { NextResponse } from 'next/server';

export async function POST(request) {
  try {
    const { token, webhookUrl } = await request.json();

    if (!token || !webhookUrl) {
      return NextResponse.json({ error: 'توکن ربات و آدرس webhook الزامی است' }, { status: 400 });
    }

    // Validate webhook URL format
    try {
      new URL(webhookUrl);
    } catch (error) {
      return NextResponse.json({ error: 'آدرس webhook نامعتبر است' }, { status: 400 });
    }

    // Call Telegram API to set webhook
    const telegramResponse = await fetch(`https://api.telegram.org/bot${token}/setWebhook`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        url: webhookUrl,
        allowed_updates: ['message', 'callback_query']
      }),
    });

    const telegramData = await telegramResponse.json();

    if (!telegramResponse.ok) {
      console.error('Telegram API error:', telegramData);
      return NextResponse.json({ 
        error: `خطا در تنظیم webhook: ${telegramData.description || 'خطای نامشخص'}` 
      }, { status: 400 });
    }

    if (!telegramData.ok) {
      return NextResponse.json({ 
        error: `خطا در تنظیم webhook: ${telegramData.description || 'خطای نامشخص'}` 
      }, { status: 400 });
    }

    // Get webhook info to verify
    const infoResponse = await fetch(`https://api.telegram.org/bot${token}/getWebhookInfo`);
    const infoData = await infoResponse.json();

    return NextResponse.json({
      success: true,
      message: 'Webhook با موفقیت تنظیم شد',
      webhookInfo: infoData.result
    });

  } catch (error) {
    console.error('Error syncing webhook:', error);
    return NextResponse.json({ 
      error: 'خطا در همگام‌سازی webhook' 
    }, { status: 500 });
  }
} 