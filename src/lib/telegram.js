import { Telegraf } from 'telegraf';
import dbConnect from './db.js';
import User from '../models/User.js';
import Plan from '../models/Plan.js';
import Order from '../models/Order.js';
import Ticket from '../models/Ticket.js';
import Discount from '../models/Discount.js';
import Setting from '../models/Setting.js';

const bot = new Telegraf(process.env.TELEGRAM_BOT_TOKEN);

// Bot states
const userStates = new Map();

// Initialize bot commands and handlers
export function initializeBot() {
  // Start command
  bot.start(async (ctx) => {
    const telegramId = ctx.from.id;
    const username = ctx.from.username;
    const firstName = ctx.from.first_name;
    const lastName = ctx.from.last_name;

    // Check if user exists
    await dbConnect();
    let user = await User.findOne({ telegramId });

    if (!user) {
      user = new User({
        telegramId,
        username,
        firstName,
        lastName,
      });
      await user.save();
    }

    const welcomeMessage = await getSetting('welcome_message') || 
      '🎉 به ربات فروش VPN خوش آمدید!\n\nاز منوی زیر گزینه مورد نظر خود را انتخاب کنید:';

    await ctx.reply(welcomeMessage, {
      reply_markup: {
        keyboard: [
          ['🛒 خرید اشتراک', '📊 وضعیت اشتراک'],
          ['📥 دانلود کانفیگ', '🆘 پشتیبانی'],
          ['💰 کد تخفیف', 'ℹ️ راهنما']
        ],
        resize_keyboard: true,
        one_time_keyboard: false
      }
    });
  });

  // Handle menu buttons
  bot.hears('🛒 خرید اشتراک', showPlans);
  bot.hears('📊 وضعیت اشتراک', showSubscriptionStatus);
  bot.hears('📥 دانلود کانفیگ', showConfigDownloads);
  bot.hears('🆘 پشتیبانی', showSupport);
  bot.hears('💰 کد تخفیف', showDiscountCode);
  bot.hears('ℹ️ راهنما', showHelp);

  // Handle callback queries
  bot.on('callback_query', handleCallbackQuery);

  // Handle text messages for discount codes
  bot.on('text', handleTextMessage);

  // Handle photo messages for receipts
  bot.on('photo', handlePhotoMessage);

  return bot;
}

async function showPlans(ctx) {
  await dbConnect();
  const plans = await Plan.find({ isActive: true }).sort('sortOrder');

  if (plans.length === 0) {
    return ctx.reply('❌ در حال حاضر هیچ پلنی موجود نیست.');
  }

  const keyboard = plans.map(plan => [{
    text: `${plan.name} - ${plan.price.toLocaleString()} تومان`,
    callback_data: `plan_${plan._id}`
  }]);

  await ctx.reply('📋 پلن‌های موجود:', {
    reply_markup: {
      inline_keyboard: keyboard
    }
  });
}

async function showSubscriptionStatus(ctx) {
  await dbConnect();
  const user = await User.findOne({ telegramId: ctx.from.id });

  if (!user || !user.subscription.isActive) {
    return ctx.reply('❌ شما اشتراک فعالی ندارید.\nبرای خرید اشتراک روی "🛒 خرید اشتراک" کلیک کنید.');
  }

  const plan = await Plan.findById(user.subscription.planId);
  const usedTraffic = (user.subscription.trafficUsed / 1024 / 1024 / 1024).toFixed(2); // GB
  const totalTraffic = (user.subscription.trafficLimit / 1024 / 1024 / 1024).toFixed(2); // GB
  const remainingDays = Math.ceil((user.subscription.endDate - new Date()) / (1000 * 60 * 60 * 24));

  const statusMessage = `📊 وضعیت اشتراک شما:

📦 پلن: ${plan.name}
📅 تاریخ انقضا: ${user.subscription.endDate.toLocaleDateString('fa-IR')}
⏰ باقی‌مانده: ${remainingDays} روز
📊 ترافیک مصرف شده: ${usedTraffic} GB از ${totalTraffic} GB
🔄 درصد مصرف: ${((user.subscription.trafficUsed / user.subscription.trafficLimit) * 100).toFixed(1)}%`;

  await ctx.reply(statusMessage, {
    reply_markup: {
      inline_keyboard: [
        [{ text: '🔄 تمدید اشتراک', callback_data: 'renew_subscription' }]
      ]
    }
  });
}

async function showConfigDownloads(ctx) {
  await dbConnect();
  const user = await User.findOne({ telegramId: ctx.from.id });

  if (!user || !user.subscription.isActive) {
    return ctx.reply('❌ شما اشتراک فعالی ندارید.\nبرای خرید اشتراک روی "🛒 خرید اشتراک" کلیک کنید.');
  }

  const server = await Server.findById(user.vpnAccount.serverId);
  
  const keyboard = [];
  
  if (user.vpnAccount.configs.openvpn) {
    keyboard.push([{ text: '📥 دانلود OpenVPN', callback_data: 'download_openvpn' }]);
  }
  
  if (user.vpnAccount.configs.v2ray) {
    keyboard.push([{ text: '📥 دانلود V2Ray', callback_data: 'download_v2ray' }]);
  }
  
  if (user.vpnAccount.configs.clash) {
    keyboard.push([{ text: '📥 دانلود Clash', callback_data: 'download_clash' }]);
  }

  keyboard.push([{ text: '🔑 اطلاعات اکانت', callback_data: 'show_account_info' }]);

  await ctx.reply('📥 دانلود کانفیگ VPN:', {
    reply_markup: {
      inline_keyboard: keyboard
    }
  });
}

async function showSupport(ctx) {
  await ctx.reply('🆘 پشتیبانی\n\nبرای ارتباط با پشتیبانی، موضوع مشکل خود را بنویسید:', {
    reply_markup: {
      keyboard: [
        ['🔙 بازگشت به منو']
      ],
      resize_keyboard: true
    }
  });

  userStates.set(ctx.from.id, { state: 'waiting_for_ticket_subject' });
}

async function showDiscountCode(ctx) {
  await ctx.reply('💰 کد تخفیف\n\nکد تخفیف خود را وارد کنید:', {
    reply_markup: {
      keyboard: [
        ['🔙 بازگشت به منو']
      ],
      resize_keyboard: true
    }
  });

  userStates.set(ctx.from.id, { state: 'waiting_for_discount_code' });
}

async function showHelp(ctx) {
  const helpMessage = await getSetting('help_message') || 
    `ℹ️ راهنمای استفاده:

🛒 خرید اشتراک: انتخاب و خرید پلن VPN
📊 وضعیت اشتراک: مشاهده اطلاعات اشتراک فعلی
📥 دانلود کانفیگ: دریافت فایل‌های کانفیگ VPN
🆘 پشتیبانی: ارتباط با تیم پشتیبانی
💰 کد تخفیف: استفاده از کدهای تخفیف

برای شروع، روی "🛒 خرید اشتراک" کلیک کنید.`;

  await ctx.reply(helpMessage, {
    reply_markup: {
      keyboard: [
        ['🛒 خرید اشتراک', '📊 وضعیت اشتراک'],
        ['📥 دانلود کانفیگ', '🆘 پشتیبانی'],
        ['💰 کد تخفیف', 'ℹ️ راهنما']
      ],
      resize_keyboard: true
    }
  });
}

async function handleCallbackQuery(ctx) {
  const callbackData = ctx.callbackQuery.data;
  const telegramId = ctx.from.id;

  if (callbackData.startsWith('plan_')) {
    const planId = callbackData.split('_')[1];
    await handlePlanSelection(ctx, planId);
  } else if (callbackData.startsWith('payment_')) {
    const [action, orderId] = callbackData.split('_');
    await handlePaymentSelection(ctx, action, orderId);
  } else if (callbackData.startsWith('download_')) {
    const configType = callbackData.split('_')[1];
    await handleConfigDownload(ctx, configType);
  } else if (callbackData === 'show_account_info') {
    await showAccountInfo(ctx);
  } else if (callbackData === 'renew_subscription') {
    await showPlans(ctx);
  }
}

async function handlePlanSelection(ctx, planId) {
  await dbConnect();
  const plan = await Plan.findById(planId);
  const user = await User.findOne({ telegramId: ctx.from.id });

  if (!plan) {
    return ctx.reply('❌ پلن مورد نظر یافت نشد.');
  }

  const order = new Order({
    userId: user._id,
    planId: plan._id,
    amount: plan.price,
    finalAmount: plan.price,
    paymentMethod: null,
  });
  await order.save();

  const message = `📦 پلن انتخاب شده: ${plan.name}

💰 قیمت: ${plan.price.toLocaleString()} تومان
⏰ مدت: ${plan.duration} روز
📊 ترافیک: ${plan.trafficLimit} GB

لطفاً روش پرداخت را انتخاب کنید:`;

  await ctx.reply(message, {
    reply_markup: {
      inline_keyboard: [
        [
          { text: '💳 پرداخت آنلاین', callback_data: `payment_online_${order._id}` },
          { text: '📸 ارسال فیش', callback_data: `payment_manual_${order._id}` }
        ]
      ]
    }
  });
}

async function handlePaymentSelection(ctx, method, orderId) {
  await dbConnect();
  const order = await Order.findById(orderId);

  if (!order) {
    return ctx.reply('❌ سفارش یافت نشد.');
  }

  if (method === 'online') {
    // ZarinPal payment integration
    const paymentUrl = await createZarinPalPayment(order);
    await ctx.reply(`💳 پرداخت آنلاین\n\nبرای پرداخت روی لینک زیر کلیک کنید:\n${paymentUrl}`, {
      reply_markup: {
        inline_keyboard: [
          [{ text: '🔗 پرداخت', url: paymentUrl }],
          [{ text: '✅ تأیید پرداخت', callback_data: `verify_payment_${order._id}` }]
        ]
      }
    });
  } else if (method === 'manual') {
    await ctx.reply('📸 ارسال فیش پرداخت\n\nلطفاً تصویر فیش پرداخت خود را ارسال کنید:', {
      reply_markup: {
        keyboard: [
          ['🔙 بازگشت به منو']
        ],
        resize_keyboard: true
      }
    });
    userStates.set(ctx.from.id, { state: 'waiting_for_receipt', orderId });
  }
}

async function handleConfigDownload(ctx, configType) {
  await dbConnect();
  const user = await User.findOne({ telegramId: ctx.from.id });

  if (!user.vpnAccount.configs[configType]) {
    return ctx.reply('❌ کانفیگ مورد نظر موجود نیست.');
  }

  // Create config file and send
  const configContent = user.vpnAccount.configs[configType];
  const fileName = `vpn_config_${configType}.conf`;
  
  await ctx.replyWithDocument({
    source: Buffer.from(configContent),
    filename: fileName
  }, {
    caption: `📥 کانفیگ ${configType.toUpperCase()}\n\nفایل کانفیگ شما آماده دانلود است.`
  });
}

async function showAccountInfo(ctx) {
  await dbConnect();
  const user = await User.findOne({ telegramId: ctx.from.id });
  const server = await Server.findById(user.vpnAccount.serverId);

  const accountInfo = `🔑 اطلاعات اکانت VPN:

👤 نام کاربری: ${user.vpnAccount.username}
🔒 رمز عبور: ${user.vpnAccount.password}
🌐 سرور: ${server.name} (${server.ip})
📍 منطقه: ${server.region}

⚠️ این اطلاعات محرمانه است و نباید با کسی به اشتراک گذاشته شود.`;

  await ctx.reply(accountInfo);
}

async function handleTextMessage(ctx) {
  const telegramId = ctx.from.id;
  const text = ctx.message.text;
  const userState = userStates.get(telegramId);

  if (!userState) return;

  if (userState.state === 'waiting_for_ticket_subject') {
    if (text === '🔙 بازگشت به منو') {
      userStates.delete(telegramId);
      return showHelp(ctx);
    }

    await createTicket(ctx, text);
  } else if (userState.state === 'waiting_for_discount_code') {
    if (text === '🔙 بازگشت به منو') {
      userStates.delete(telegramId);
      return showHelp(ctx);
    }

    await applyDiscountCode(ctx, text);
  }
}

async function handlePhotoMessage(ctx) {
  const telegramId = ctx.from.id;
  const userState = userStates.get(telegramId);

  if (userState && userState.state === 'waiting_for_receipt') {
    const photo = ctx.message.photo[ctx.message.photo.length - 1]; // Get highest quality
    const file = await ctx.telegram.getFile(photo.file_id);
    const fileUrl = `https://api.telegram.org/file/bot${process.env.TELEGRAM_BOT_TOKEN}/${file.file_path}`;

    await dbConnect();
    const order = await Order.findById(userState.orderId);
    order.receiptImage = fileUrl;
    order.paymentMethod = 'manual';
    await order.save();

    await ctx.reply('📸 فیش پرداخت دریافت شد.\n\nسفارش شما در انتظار تأیید ادمین است. پس از تأیید، اطلاعات اکانت VPN برای شما ارسال خواهد شد.', {
      reply_markup: {
        keyboard: [
          ['🛒 خرید اشتراک', '📊 وضعیت اشتراک'],
          ['📥 دانلود کانفیگ', '🆘 پشتیبانی'],
          ['💰 کد تخفیف', 'ℹ️ راهنما']
        ],
        resize_keyboard: true
      }
    });

    userStates.delete(telegramId);
  }
}

async function createTicket(ctx, subject) {
  await dbConnect();
  const user = await User.findOne({ telegramId: ctx.from.id });

  const ticket = new Ticket({
    userId: user._id,
    telegramId: ctx.from.id,
    subject,
    messages: [{
      sender: 'user',
      message: `تیکت جدید: ${subject}`,
    }]
  });
  await ticket.save();

  await ctx.reply('✅ تیکت شما با موفقیت ایجاد شد.\n\nپشتیبانان ما در اسرع وقت با شما تماس خواهند گرفت.', {
    reply_markup: {
      keyboard: [
        ['🛒 خرید اشتراک', '📊 وضعیت اشتراک'],
        ['📥 دانلود کانفیگ', '🆘 پشتیبانی'],
        ['💰 کد تخفیف', 'ℹ️ راهنما']
      ],
      resize_keyboard: true
    }
  });

  userStates.delete(ctx.from.id);
}

async function applyDiscountCode(ctx, code) {
  await dbConnect();
  const discount = await Discount.findOne({ 
    code: code.toUpperCase(),
    isActive: true,
    validUntil: { $gte: new Date() }
  });

  if (!discount) {
    return ctx.reply('❌ کد تخفیف نامعتبر یا منقضی شده است.');
  }

  if (discount.maxUses && discount.usedCount >= discount.maxUses) {
    return ctx.reply('❌ این کد تخفیف به حداکثر تعداد استفاده رسیده است.');
  }

  // Store discount code for next order
  userStates.set(ctx.from.id, { 
    state: 'has_discount_code', 
    discountCode: code.toUpperCase(),
    discountId: discount._id
  });

  const discountText = discount.type === 'percentage' ? `${discount.value}%` : `${discount.value.toLocaleString()} تومان`;
  
  await ctx.reply(`✅ کد تخفیف اعمال شد!\n\nکد: ${code.toUpperCase()}\nتخفیف: ${discountText}\n\nاین تخفیف در سفارش بعدی شما اعمال خواهد شد.`, {
    reply_markup: {
      keyboard: [
        ['🛒 خرید اشتراک', '📊 وضعیت اشتراک'],
        ['📥 دانلود کانفیگ', '🆘 پشتیبانی'],
        ['💰 کد تخفیف', 'ℹ️ راهنما']
      ],
      resize_keyboard: true
    }
  });

  userStates.delete(ctx.from.id);
}

async function getSetting(key) {
  await dbConnect();
  const setting = await Setting.findOne({ key });
  return setting ? setting.value : null;
}

async function createZarinPalPayment(order) {
  // This is a placeholder for ZarinPal integration
  // In a real implementation, you would integrate with ZarinPal API
  return `https://zarinpal.com/pg/StartPay/${order._id}`;
}

export default bot; 