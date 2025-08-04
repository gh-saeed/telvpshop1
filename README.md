# VPN Sales Platform

یک سیستم کامل فروش VPN شامل ربات تلگرام و پنل مدیریتی تحت وب

## ویژگی‌ها

### ربات تلگرام
- خرید مرحله‌ای پلن‌های VPN
- پرداخت آنلاین (زرین‌پال) و دستی
- دانلود کانفیگ‌های مختلف (OpenVPN, V2Ray, Clash)
- بررسی وضعیت اشتراک
- سیستم تیکت پشتیبانی
- کدهای تخفیف
- نوتیفیکیشن‌های خودکار

### پنل مدیریتی
- داشبورد با آمار و نمودارها
- مدیریت کاربران و اشتراک‌ها
- مدیریت پلن‌ها و سرورها
- تأیید پرداخت‌های دستی
- مدیریت تیکت‌های پشتیبانی
- تنظیمات ربات و پیام‌ها
- همگام‌سازی خودکار webhook

## تکنولوژی‌های استفاده شده

- **Frontend**: Next.js 15, React 19, TailwindCSS
- **Backend**: Next.js API Routes
- **Database**: MongoDB with Mongoose
- **Telegram Bot**: Telegraf
- **Payment**: ZarinPal
- **Charts**: Recharts
- **UI**: Lucide React icons

## نصب و راه‌اندازی

### پیش‌نیازها
- Node.js 18+
- MongoDB
- حساب تلگرام و ربات

### 1. نصب وابستگی‌ها
```bash
npm install
```

### 2. تنظیم متغیرهای محیطی
فایل `.env.local` را ایجاد کنید:

```env
# Database
MONGODB_URI=mongodb://localhost:27017/vpnshop

# Telegram Bot
TELEGRAM_BOT_TOKEN=your_telegram_bot_token_here

# ZarinPal Payment Gateway
ZARINPAL_MERCHANT_ID=your_zarinpal_merchant_id_here
ZARINPAL_SANDBOX=true

# Webhook URL (update this with your actual domain)
WEBHOOK_URL=https://your-domain.com/api/bot/webhook
```

### 3. راه‌اندازی دیتابیس
```bash
# اطمینان از اجرای MongoDB
mongod
```

### 4. راه‌اندازی تنظیمات اولیه
```bash
# راه‌اندازی تنظیمات پیش‌فرض در دیتابیس
npm run init-settings
```

### 5. اجرای پروژه
```bash
# حالت توسعه
npm run dev

# ساخت برای تولید
npm run build

# اجرا در حالت تولید
npm start
```

## راه‌اندازی ربات تلگرام

### 1. ایجاد ربات
1. به @BotFather در تلگرام پیام دهید
2. دستور `/newbot` را اجرا کنید
3. نام و username برای ربات انتخاب کنید
4. توکن ربات را کپی کنید

### 2. تنظیم Webhook (روش خودکار)
1. به پنل مدیریت بروید: `http://localhost:3000/admin`
2. به بخش "تنظیمات" بروید
3. توکن ربات و آدرس webhook را وارد کنید
4. روی دکمه "همگام‌سازی Webhook" کلیک کنید

### 3. تنظیم Webhook (روش دستی)
```bash
curl -X POST "https://api.telegram.org/bot<YOUR_BOT_TOKEN>/setWebhook" \
     -H "Content-Type: application/json" \
     -d '{"url": "https://your-domain.com/api/bot/webhook"}'
```

### 4. تست ربات
1. ربات را در تلگرام پیدا کنید
2. دستور `/start` را اجرا کنید
3. منوی ربات باید نمایش داده شود

## مدیریت تنظیمات

### تنظیمات ربات
- **توکن ربات**: توکن دریافتی از BotFather
- **Username ربات**: نام کاربری ربات
- **Webhook URL**: آدرس webhook برای دریافت پیام‌ها
- **وضعیت فعال**: فعال/غیرفعال کردن ربات

### پیام‌های قابل تنظیم
- پیام خوش‌آمدگویی
- پیام راهنما
- پیام موفقیت پرداخت
- پیام در انتظار پرداخت
- پیام انقضای اشتراک

### تنظیمات نوتیفیکیشن
- هشدار انقضای اشتراک
- هشدار ترافیک کم
- تمدید خودکار
- ارسال به تلگرام/ایمیل

### تنظیمات سیستم
- حالت نگهداری
- حداکثر تلاش
- مدت زمان نشست
- پشتیبان‌گیری خودکار

## ساختار دیتابیس

### Collections
- **users**: اطلاعات کاربران و اشتراک‌ها
- **plans**: پلن‌های VPN
- **orders**: سفارش‌ها و پرداخت‌ها
- **servers**: سرورهای VPN
- **tickets**: تیکت‌های پشتیبانی
- **discounts**: کدهای تخفیف
- **settings**: تنظیمات سیستم

## API Routes

### ربات تلگرام
- `POST /api/bot/webhook`: دریافت webhook از تلگرام

### پنل مدیریتی
- `GET /api/admin/users`: دریافت لیست کاربران
- `GET /api/admin/plans`: دریافت لیست پلن‌ها
- `GET /api/admin/orders`: دریافت لیست سفارش‌ها
- `GET /api/admin/tickets`: دریافت لیست تیکت‌ها
- `GET /api/admin/settings`: دریافت تنظیمات
- `POST /api/admin/settings`: ذخیره تنظیمات
- `POST /api/admin/sync-webhook`: همگام‌سازی webhook

## صفحات پنل مدیریتی

- `/admin`: داشبورد اصلی
- `/admin/users`: مدیریت کاربران
- `/admin/plans`: مدیریت پلن‌ها
- `/admin/orders`: مدیریت سفارش‌ها
- `/admin/tickets`: مدیریت تیکت‌ها
- `/admin/servers`: مدیریت سرورها
- `/admin/payments`: مدیریت پرداخت‌ها
- `/admin/discounts`: مدیریت کدهای تخفیف
- `/admin/settings`: تنظیمات سیستم

## ویژگی‌های امنیتی

- استفاده از HTTPS برای webhook
- اعتبارسنجی ورودی‌ها
- مدیریت خطاها
- لاگ کردن عملیات مهم

## استقرار

### Vercel
```bash
npm run build
vercel --prod
```

### سایر هاست‌ها
1. پروژه را build کنید
2. فایل‌های تولید شده را آپلود کنید
3. متغیرهای محیطی را تنظیم کنید
4. webhook تلگرام را به‌روزرسانی کنید

## پشتیبانی

برای گزارش مشکلات یا درخواست ویژگی‌های جدید، لطفاً issue ایجاد کنید.

## مجوز

این پروژه تحت مجوز MIT منتشر شده است.
