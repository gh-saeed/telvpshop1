import { NextResponse } from 'next/server';
import dbConnect from '../../../../lib/db.js';
import Setting from '../../../../models/Setting.js';

export async function GET() {
  try {
    await dbConnect();
    const settings = await Setting.find();
    
    // Convert to structured object format
    const settingsObject = {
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
    };

    // Override with database values
    settings.forEach(setting => {
      const keys = setting.key.split('.');
      let current = settingsObject;
      
      for (let i = 0; i < keys.length - 1; i++) {
        if (!current[keys[i]]) {
          current[keys[i]] = {};
        }
        current = current[keys[i]];
      }
      
      current[keys[keys.length - 1]] = setting.value;
    });
    
    return NextResponse.json(settingsObject);
  } catch (error) {
    console.error('Error fetching settings:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    const body = await request.json();
    await dbConnect();
    
    // Flatten the settings object for database storage
    const flattenedSettings = [];
    
    const flattenObject = (obj, prefix = '') => {
      for (const [key, value] of Object.entries(obj)) {
        const newKey = prefix ? `${prefix}.${key}` : key;
        
        if (value !== null && typeof value === 'object' && !Array.isArray(value)) {
          flattenObject(value, newKey);
        } else {
          flattenedSettings.push({
            key: newKey,
            value: value,
            description: `Setting for ${newKey}`
          });
        }
      }
    };
    
    flattenObject(body);
    
    // Update or create settings
    const updates = flattenedSettings.map(setting => 
      Setting.findOneAndUpdate(
        { key: setting.key },
        { 
          value: setting.value, 
          description: setting.description,
          updatedAt: new Date() 
        },
        { upsert: true, new: true }
      )
    );
    
    await Promise.all(updates);
    
    return NextResponse.json({ success: true, message: 'تنظیمات با موفقیت ذخیره شد' });
  } catch (error) {
    console.error('Error updating settings:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
} 