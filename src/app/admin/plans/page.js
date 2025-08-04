import { formatPrice } from '../../../lib/utils.js';

async function getPlans() {
  // This would fetch from your API
  return [
    {
      _id: '1',
      name: 'پلن ماهانه',
      description: 'اشتراک یک ماهه با ترافیک نامحدود',
      duration: 30,
      price: 500000,
      trafficLimit: 10 * 1024 * 1024 * 1024, // 10 GB
      features: ['سرعت بالا', 'پشتیبانی 24/7', 'سرورهای متعدد'],
      isActive: true,
      sortOrder: 1,
      createdAt: new Date('2024-01-01')
    },
    {
      _id: '2',
      name: 'پلن سه ماهه',
      description: 'اشتراک سه ماهه با تخفیف ویژه',
      duration: 90,
      price: 1200000,
      trafficLimit: 30 * 1024 * 1024 * 1024, // 30 GB
      features: ['سرعت بالا', 'پشتیبانی 24/7', 'سرورهای متعدد', 'تخفیف 20%'],
      isActive: true,
      sortOrder: 2,
      createdAt: new Date('2024-01-01')
    },
    {
      _id: '3',
      name: 'پلن سالانه',
      description: 'اشتراک سالانه با بیشترین تخفیف',
      duration: 365,
      price: 4000000,
      trafficLimit: 100 * 1024 * 1024 * 1024, // 100 GB
      features: ['سرعت بالا', 'پشتیبانی 24/7', 'سرورهای متعدد', 'تخفیف 40%', 'اولویت پشتیبانی'],
      isActive: true,
      sortOrder: 3,
      createdAt: new Date('2024-01-01')
    }
  ];
}

export default async function PlansPage() {
  const plans = await getPlans();

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">مدیریت پلن‌ها</h1>
          <p className="text-gray-600">مشاهده و مدیریت پلن‌های VPN</p>
        </div>
        <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">
          افزودن پلن جدید
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {plans.map((plan) => (
          <div key={plan._id} className="bg-white rounded-lg shadow-lg overflow-hidden">
            <div className="p-6">
              <div className="flex justify-between items-start mb-4">
                <h3 className="text-xl font-semibold text-gray-900">{plan.name}</h3>
                <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                  plan.isActive ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                }`}>
                  {plan.isActive ? 'فعال' : 'غیرفعال'}
                </span>
              </div>
              
              <p className="text-gray-600 mb-4">{plan.description}</p>
              
              <div className="space-y-2 mb-4">
                <div className="flex justify-between">
                  <span className="text-gray-600">قیمت:</span>
                  <span className="font-semibold text-lg text-green-600">{formatPrice(plan.price)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">مدت:</span>
                  <span className="font-medium">{plan.duration} روز</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">ترافیک:</span>
                  <span className="font-medium">{(plan.trafficLimit / (1024 * 1024 * 1024)).toFixed(0)} GB</span>
                </div>
              </div>
              
              <div className="mb-4">
                <h4 className="text-sm font-medium text-gray-900 mb-2">ویژگی‌ها:</h4>
                <ul className="space-y-1">
                  {plan.features.map((feature, index) => (
                    <li key={index} className="text-sm text-gray-600 flex items-center">
                      <span className="text-green-500 mr-2">✓</span>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
              
              <div className="flex space-x-2 space-x-reverse">
                <button className="flex-1 bg-blue-600 text-white px-3 py-2 rounded text-sm hover:bg-blue-700 transition-colors">
                  ویرایش
                </button>
                <button className="flex-1 bg-gray-600 text-white px-3 py-2 rounded text-sm hover:bg-gray-700 transition-colors">
                  {plan.isActive ? 'غیرفعال' : 'فعال'}
                </button>
                <button className="flex-1 bg-red-600 text-white px-3 py-2 rounded text-sm hover:bg-red-700 transition-colors">
                  حذف
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
} 