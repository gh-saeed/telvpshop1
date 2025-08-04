import { formatPrice, formatDate } from '../../../lib/utils.js';

async function getDiscounts() {
  // This would fetch from your API
  return [
    {
      _id: '1',
      code: 'SAVE20',
      type: 'percentage',
      value: 20,
      maxUses: 100,
      usedCount: 45,
      validFrom: new Date('2024-01-01'),
      validUntil: new Date('2024-12-31'),
      isActive: true,
      applicablePlans: ['پلن ماهانه', 'پلن سه ماهه', 'پلن سالانه'],
      createdAt: new Date('2024-01-01')
    },
    {
      _id: '2',
      code: 'WELCOME50',
      type: 'fixed',
      value: 500000,
      maxUses: 50,
      usedCount: 12,
      validFrom: new Date('2024-01-01'),
      validUntil: new Date('2024-06-30'),
      isActive: true,
      applicablePlans: ['پلن سالانه'],
      createdAt: new Date('2024-01-01')
    },
    {
      _id: '3',
      code: 'SUMMER30',
      type: 'percentage',
      value: 30,
      maxUses: null, // unlimited
      usedCount: 78,
      validFrom: new Date('2024-06-01'),
      validUntil: new Date('2024-08-31'),
      isActive: false,
      applicablePlans: ['پلن سه ماهه'],
      createdAt: new Date('2024-06-01')
    }
  ];
}

export default async function DiscountsPage() {
  const discounts = await getDiscounts();

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">مدیریت کدهای تخفیف</h1>
          <p className="text-gray-600">مشاهده و مدیریت کدهای تخفیف</p>
        </div>
        <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">
          افزودن کد تخفیف
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-lg shadow">
          <div className="text-center">
            <p className="text-sm font-medium text-gray-600">کل کدها</p>
            <p className="text-2xl font-bold text-gray-900">{discounts.length}</p>
          </div>
        </div>
        <div className="bg-white p-6 rounded-lg shadow">
          <div className="text-center">
            <p className="text-sm font-medium text-gray-600">فعال</p>
            <p className="text-2xl font-bold text-green-600">
              {discounts.filter(d => d.isActive).length}
            </p>
          </div>
        </div>
        <div className="bg-white p-6 rounded-lg shadow">
          <div className="text-center">
            <p className="text-sm font-medium text-gray-600">استفاده شده</p>
            <p className="text-2xl font-bold text-blue-600">
              {discounts.reduce((sum, d) => sum + d.usedCount, 0)}
            </p>
          </div>
        </div>
        <div className="bg-white p-6 rounded-lg shadow">
          <div className="text-center">
            <p className="text-sm font-medium text-gray-600">منقضی شده</p>
            <p className="text-2xl font-bold text-red-600">
              {discounts.filter(d => new Date() > d.validUntil).length}
            </p>
          </div>
        </div>
      </div>

      {/* Discounts Table */}
      <div className="bg-white rounded-lg shadow">
        <div className="p-6 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900">لیست کدهای تخفیف</h2>
        </div>
        
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                  کد
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                  نوع
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                  مقدار
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                  استفاده
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                  اعتبار
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                  وضعیت
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                  عملیات
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {discounts.map((discount) => (
                <tr key={discount._id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div>
                      <div className="text-sm font-medium text-gray-900 font-mono">{discount.code}</div>
                      <div className="text-xs text-gray-500">
                        {discount.applicablePlans.join(', ')}
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                      discount.type === 'percentage' ? 'bg-blue-100 text-blue-800' : 'bg-green-100 text-green-800'
                    }`}>
                      {discount.type === 'percentage' ? 'درصدی' : 'مبلغی'}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {discount.type === 'percentage' ? `${discount.value}%` : formatPrice(discount.value)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div>
                      <div className="text-sm text-gray-900">{discount.usedCount}</div>
                      {discount.maxUses && (
                        <div className="text-xs text-gray-500">از {discount.maxUses}</div>
                      )}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    <div>
                      <div>{formatDate(discount.validFrom)}</div>
                      <div className="text-gray-500">تا {formatDate(discount.validUntil)}</div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                      discount.isActive ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                    }`}>
                      {discount.isActive ? 'فعال' : 'غیرفعال'}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <div className="flex space-x-2 space-x-reverse">
                      <button className="text-blue-600 hover:text-blue-900">ویرایش</button>
                      <button className="text-gray-600 hover:text-gray-900">
                        {discount.isActive ? 'غیرفعال' : 'فعال'}
                      </button>
                      <button className="text-red-600 hover:text-red-900">حذف</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add Discount Form */}
      <div className="bg-white rounded-lg shadow">
        <div className="p-6 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900">افزودن کد تخفیف جدید</h2>
        </div>
        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">کد تخفیف</label>
              <input 
                type="text" 
                className="w-full border border-gray-300 rounded-md px-3 py-2"
                placeholder="مثال: SAVE20"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">نوع تخفیف</label>
              <select className="w-full border border-gray-300 rounded-md px-3 py-2">
                <option value="percentage">درصدی</option>
                <option value="fixed">مبلغی</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">مقدار تخفیف</label>
              <input 
                type="number" 
                className="w-full border border-gray-300 rounded-md px-3 py-2"
                placeholder="20 برای درصد یا 500000 برای مبلغ"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">حداکثر استفاده</label>
              <input 
                type="number" 
                className="w-full border border-gray-300 rounded-md px-3 py-2"
                placeholder="نامحدود = خالی بگذارید"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">تاریخ شروع</label>
              <input 
                type="date" 
                className="w-full border border-gray-300 rounded-md px-3 py-2"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">تاریخ انقضا</label>
              <input 
                type="date" 
                className="w-full border border-gray-300 rounded-md px-3 py-2"
              />
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-2">پلن‌های قابل استفاده</label>
              <div className="space-y-2">
                <label className="flex items-center">
                  <input type="checkbox" className="rounded border-gray-300 text-blue-600" />
                  <span className="mr-2 text-sm text-gray-700">پلن ماهانه</span>
                </label>
                <label className="flex items-center">
                  <input type="checkbox" className="rounded border-gray-300 text-blue-600" />
                  <span className="mr-2 text-sm text-gray-700">پلن سه ماهه</span>
                </label>
                <label className="flex items-center">
                  <input type="checkbox" className="rounded border-gray-300 text-blue-600" />
                  <span className="mr-2 text-sm text-gray-700">پلن سالانه</span>
                </label>
              </div>
            </div>
          </div>
          <div className="mt-6">
            <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">
              افزودن کد تخفیف
            </button>
          </div>
        </div>
      </div>
    </div>
  );
} 