'use client';

import { useState, useEffect } from 'react';
import { formatDate } from '../../../lib/utils.js';

export default function SettingsPage() {
  const [settings, setSettings] = useState({
    bot: {
      token: '',
      username: '',
      webhookUrl: '',
      isActive: true
    },
    messages: {
      welcome: '',
      help: '',
      paymentSuccess: '',
      paymentPending: '',
      subscriptionExpired: ''
    },
    notifications: {
      expiryWarning: 3,
      autoRenewal: false,
      lowTrafficWarning: 80,
      sendToTelegram: true,
      sendToEmail: false
    },
    system: {
      maintenanceMode: false,
      maxRetries: 3,
      sessionTimeout: 30,
      backupEnabled: true,
      backupFrequency: 'daily'
    }
  });

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [syncing, setSyncing] = useState(false);
  const [message, setMessage] = useState('');

  // Load settings from database
  useEffect(() => {
    loadSettings();
  }, []);

  const loadSettings = async () => {
    try {
      const response = await fetch('/api/admin/settings');
      if (response.ok) {
        const data = await response.json();
        setSettings(prev => ({
          ...prev,
          ...data
        }));
      }
    } catch (error) {
      console.error('Error loading settings:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (section, key, value) => {
    setSettings(prev => ({
      ...prev,
      [section]: {
        ...prev[section],
        [key]: value
      }
    }));
  };

  const handleSaveSettings = async () => {
    setSaving(true);
    setMessage('');
    
    try {
      const response = await fetch('/api/admin/settings', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(settings),
      });

      if (response.ok) {
        setMessage('تنظیمات با موفقیت ذخیره شد!');
      } else {
        setMessage('خطا در ذخیره تنظیمات');
      }
    } catch (error) {
      console.error('Error saving settings:', error);
      setMessage('خطا در ذخیره تنظیمات');
    } finally {
      setSaving(false);
    }
  };

  const handleSyncWebhook = async () => {
    if (!settings.bot.token || !settings.bot.webhookUrl) {
      setMessage('لطفاً توکن ربات و آدرس webhook را وارد کنید');
      return;
    }

    setSyncing(true);
    setMessage('');

    try {
      const response = await fetch('/api/admin/sync-webhook', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          token: settings.bot.token,
          webhookUrl: settings.bot.webhookUrl
        }),
      });

      const data = await response.json();

      if (response.ok) {
        setMessage('Webhook با موفقیت همگام‌سازی شد!');
      } else {
        setMessage(data.error || 'خطا در همگام‌سازی webhook');
      }
    } catch (error) {
      console.error('Error syncing webhook:', error);
      setMessage('خطا در همگام‌سازی webhook');
    } finally {
      setSyncing(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-lg">در حال بارگذاری...</div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">تنظیمات سیستم</h1>
        <p className="text-gray-600">مدیریت تنظیمات ربات و سیستم</p>
      </div>

      {/* Message Display */}
      {message && (
        <div className={`p-4 rounded-lg ${
          message.includes('موفقیت') ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
        }`}>
          {message}
        </div>
      )}

      {/* Bot Settings */}
      <div className="bg-white rounded-lg shadow">
        <div className="p-6 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900">تنظیمات ربات تلگرام</h2>
        </div>
        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">توکن ربات</label>
              <input 
                type="text" 
                className="w-full border border-gray-300 rounded-md px-3 py-2"
                value={settings.bot.token}
                onChange={(e) => handleInputChange('bot', 'token', e.target.value)}
                placeholder="1234567890:ABCdefGHIjklMNOpqrsTUVwxyz"
              />
              <p className="text-xs text-gray-500 mt-1">توکن ربات تلگرام</p>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Username ربات</label>
              <input 
                type="text" 
                className="w-full border border-gray-300 rounded-md px-3 py-2"
                value={settings.bot.username}
                onChange={(e) => handleInputChange('bot', 'username', e.target.value)}
                placeholder="@vpnshop_bot"
              />
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-2">Webhook URL</label>
              <input 
                type="text" 
                className="w-full border border-gray-300 rounded-md px-3 py-2"
                value={settings.bot.webhookUrl}
                onChange={(e) => handleInputChange('bot', 'webhookUrl', e.target.value)}
                placeholder="https://your-domain.com/api/bot/webhook"
              />
            </div>
            <div>
              <label className="flex items-center">
                <input 
                  type="checkbox" 
                  className="rounded border-gray-300 text-blue-600"
                  checked={settings.bot.isActive}
                  onChange={(e) => handleInputChange('bot', 'isActive', e.target.checked)}
                />
                <span className="mr-2 text-sm text-gray-700">ربات فعال</span>
              </label>
            </div>
            <div>
              <button
                onClick={handleSyncWebhook}
                disabled={syncing}
                className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors disabled:opacity-50"
              >
                {syncing ? 'در حال همگام‌سازی...' : 'همگام‌سازی Webhook'}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Bot Messages */}
      <div className="bg-white rounded-lg shadow">
        <div className="p-6 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900">پیام‌های ربات</h2>
        </div>
        <div className="p-6">
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">پیام خوش‌آمدگویی</label>
              <textarea 
                className="w-full border border-gray-300 rounded-md px-3 py-2 h-24"
                value={settings.messages.welcome}
                onChange={(e) => handleInputChange('messages', 'welcome', e.target.value)}
                placeholder="🎉 به ربات فروش VPN خوش آمدید!"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">پیام راهنما</label>
              <textarea 
                className="w-full border border-gray-300 rounded-md px-3 py-2 h-24"
                value={settings.messages.help}
                onChange={(e) => handleInputChange('messages', 'help', e.target.value)}
                placeholder="ℹ️ راهنمای استفاده..."
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">پیام موفقیت پرداخت</label>
              <textarea 
                className="w-full border border-gray-300 rounded-md px-3 py-2 h-20"
                value={settings.messages.paymentSuccess}
                onChange={(e) => handleInputChange('messages', 'paymentSuccess', e.target.value)}
                placeholder="✅ پرداخت شما با موفقیت انجام شد!"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">پیام در انتظار پرداخت</label>
              <textarea 
                className="w-full border border-gray-300 rounded-md px-3 py-2 h-20"
                value={settings.messages.paymentPending}
                onChange={(e) => handleInputChange('messages', 'paymentPending', e.target.value)}
                placeholder="⏳ پرداخت شما در انتظار تأیید است."
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">پیام انقضای اشتراک</label>
              <textarea 
                className="w-full border border-gray-300 rounded-md px-3 py-2 h-20"
                value={settings.messages.subscriptionExpired}
                onChange={(e) => handleInputChange('messages', 'subscriptionExpired', e.target.value)}
                placeholder="⚠️ اشتراک شما منقضی شده است."
              />
            </div>
          </div>
        </div>
      </div>

      {/* Notification Settings */}
      <div className="bg-white rounded-lg shadow">
        <div className="p-6 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900">تنظیمات نوتیفیکیشن</h2>
        </div>
        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">هشدار انقضا (روز قبل)</label>
              <input 
                type="number" 
                className="w-full border border-gray-300 rounded-md px-3 py-2"
                value={settings.notifications.expiryWarning}
                onChange={(e) => handleInputChange('notifications', 'expiryWarning', parseInt(e.target.value))}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">هشدار ترافیک کم (%)</label>
              <input 
                type="number" 
                className="w-full border border-gray-300 rounded-md px-3 py-2"
                value={settings.notifications.lowTrafficWarning}
                onChange={(e) => handleInputChange('notifications', 'lowTrafficWarning', parseInt(e.target.value))}
              />
            </div>
            <div>
              <label className="flex items-center">
                <input 
                  type="checkbox" 
                  className="rounded border-gray-300 text-blue-600"
                  checked={settings.notifications.autoRenewal}
                  onChange={(e) => handleInputChange('notifications', 'autoRenewal', e.target.checked)}
                />
                <span className="mr-2 text-sm text-gray-700">تمدید خودکار</span>
              </label>
            </div>
            <div>
              <label className="flex items-center">
                <input 
                  type="checkbox" 
                  className="rounded border-gray-300 text-blue-600"
                  checked={settings.notifications.sendToTelegram}
                  onChange={(e) => handleInputChange('notifications', 'sendToTelegram', e.target.checked)}
                />
                <span className="mr-2 text-sm text-gray-700">ارسال به تلگرام</span>
              </label>
            </div>
            <div>
              <label className="flex items-center">
                <input 
                  type="checkbox" 
                  className="rounded border-gray-300 text-blue-600"
                  checked={settings.notifications.sendToEmail}
                  onChange={(e) => handleInputChange('notifications', 'sendToEmail', e.target.checked)}
                />
                <span className="mr-2 text-sm text-gray-700">ارسال به ایمیل</span>
              </label>
            </div>
          </div>
        </div>
      </div>

      {/* System Settings */}
      <div className="bg-white rounded-lg shadow">
        <div className="p-6 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900">تنظیمات سیستم</h2>
        </div>
        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="flex items-center">
                <input 
                  type="checkbox" 
                  className="rounded border-gray-300 text-blue-600"
                  checked={settings.system.maintenanceMode}
                  onChange={(e) => handleInputChange('system', 'maintenanceMode', e.target.checked)}
                />
                <span className="mr-2 text-sm text-gray-700">حالت نگهداری</span>
              </label>
            </div>
            <div>
              <label className="flex items-center">
                <input 
                  type="checkbox" 
                  className="rounded border-gray-300 text-blue-600"
                  checked={settings.system.backupEnabled}
                  onChange={(e) => handleInputChange('system', 'backupEnabled', e.target.checked)}
                />
                <span className="mr-2 text-sm text-gray-700">پشتیبان‌گیری خودکار</span>
              </label>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">حداکثر تلاش</label>
              <input 
                type="number" 
                className="w-full border border-gray-300 rounded-md px-3 py-2"
                value={settings.system.maxRetries}
                onChange={(e) => handleInputChange('system', 'maxRetries', parseInt(e.target.value))}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">مدت زمان نشست (دقیقه)</label>
              <input 
                type="number" 
                className="w-full border border-gray-300 rounded-md px-3 py-2"
                value={settings.system.sessionTimeout}
                onChange={(e) => handleInputChange('system', 'sessionTimeout', parseInt(e.target.value))}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">فرکانس پشتیبان‌گیری</label>
              <select 
                className="w-full border border-gray-300 rounded-md px-3 py-2"
                value={settings.system.backupFrequency}
                onChange={(e) => handleInputChange('system', 'backupFrequency', e.target.value)}
              >
                <option value="daily">روزانه</option>
                <option value="weekly">هفتگی</option>
                <option value="monthly">ماهانه</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Save Button */}
      <div className="flex justify-end">
        <button 
          onClick={handleSaveSettings}
          disabled={saving}
          className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50"
        >
          {saving ? 'در حال ذخیره...' : 'ذخیره تنظیمات'}
        </button>
      </div>
    </div>
  );
} 