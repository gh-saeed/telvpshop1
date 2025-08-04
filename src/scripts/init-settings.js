import dbConnect from '../lib/db.js';
import Setting from '../models/Setting.js';

const defaultSettings = [
  {
    key: 'bot.token',
    value: '',
    description: 'توکن ربات تلگرام'
  },
  {
    key: 'bot.username',
    value: '',
    description: 'Username ربات تلگرام'
  },
  {
    key: 'bot.webhookUrl',
    value: '',
    description: 'آدرس webhook ربات'
  },
  {
    key: 'bot.isActive',
    value: true,
    description: 'وضعیت فعال بودن ربات'
  },
  {
    key: 'messages.welcome',
    value: '🎉 به ربات فروش VPN خوش آمدید!\n\nاز منوی زیر گزینه مورد نظر خود را انتخاب کنید:',
    description: 'پیام خوش‌آمدگویی ربات'
  },
  {
    key: 'messages.help',
    value: 'ℹ️ راهنمای استفاده:\n\n🛒 خرید اشتراک: انتخاب و خرید پلن VPN\n📊 وضعیت اشتراک: مشاهده اطلاعات اشتراک فعلی\n📥 دانلود کانفیگ: دریافت فایل‌های کانفیگ VPN\n🆘 پشتیبانی: ارتباط با تیم پشتیبانی\n💰 کد تخفیف: استفاده از کدهای تخفیف',
    description: 'پیام راهنمای ربات'
  },
  {
    key: 'messages.paymentSuccess',
    value: '✅ پرداخت شما با موفقیت انجام شد!\n\nاطلاعات اکانت VPN برای شما ارسال خواهد شد.',
    description: 'پیام موفقیت پرداخت'
  },
  {
    key: 'messages.paymentPending',
    value: '⏳ پرداخت شما در انتظار تأیید است.\n\nپس از تأیید، اطلاعات اکانت VPN برای شما ارسال خواهد شد.',
    description: 'پیام در انتظار پرداخت'
  },
  {
    key: 'messages.subscriptionExpired',
    value: '⚠️ اشتراک شما منقضی شده است.\n\nبرای تمدید روی "🛒 خرید اشتراک" کلیک کنید.',
    description: 'پیام انقضای اشتراک'
  },
  {
    key: 'notifications.expiryWarning',
    value: 3,
    description: 'تعداد روز قبل از انقضا برای هشدار'
  },
  {
    key: 'notifications.autoRenewal',
    value: false,
    description: 'تمدید خودکار اشتراک'
  },
  {
    key: 'notifications.lowTrafficWarning',
    value: 80,
    description: 'درصد هشدار ترافیک کم'
  },
  {
    key: 'notifications.sendToTelegram',
    value: true,
    description: 'ارسال نوتیفیکیشن به تلگرام'
  },
  {
    key: 'notifications.sendToEmail',
    value: false,
    description: 'ارسال نوتیفیکیشن به ایمیل'
  },
  {
    key: 'system.maintenanceMode',
    value: false,
    description: 'حالت نگهداری سیستم'
  },
  {
    key: 'system.maxRetries',
    value: 3,
    description: 'حداکثر تعداد تلاش'
  },
  {
    key: 'system.sessionTimeout',
    value: 30,
    description: 'مدت زمان نشست (دقیقه)'
  },
  {
    key: 'system.backupEnabled',
    value: true,
    description: 'فعال بودن پشتیبان‌گیری خودکار'
  },
  {
    key: 'system.backupFrequency',
    value: 'daily',
    description: 'فرکانس پشتیبان‌گیری'
  }
];

async function initializeSettings() {
  try {
    await dbConnect();
    console.log('Connected to database');

    for (const setting of defaultSettings) {
      await Setting.findOneAndUpdate(
        { key: setting.key },
        {
          value: setting.value,
          description: setting.description,
          updatedAt: new Date()
        },
        { upsert: true, new: true }
      );
      console.log(`✓ Initialized setting: ${setting.key}`);
    }

    console.log('✅ All settings initialized successfully!');
    process.exit(0);
  } catch (error) {
    console.error('❌ Error initializing settings:', error);
    process.exit(1);
  }
}

// Run the initialization
initializeSettings(); 