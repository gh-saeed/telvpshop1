import { formatPrice, formatDate, getStatusColor, getStatusText } from '../../../lib/utils.js';

async function getPayments() {
  // This would fetch from your API
  return [
    {
      _id: '1',
      orderId: 'ORD001',
      userId: {
        telegramId: 123456789,
        username: 'user1',
        firstName: 'علی',
        lastName: 'احمدی'
      },
      amount: 500000,
      method: 'zarinpal',
      status: 'success',
      transactionId: 'ZP123456789',
      gatewayResponse: {
        refId: '123456789',
        status: 'success',
        message: 'پرداخت با موفقیت انجام شد'
      },
      createdAt: new Date('2024-01-15T10:30:00')
    },
    {
      _id: '2',
      orderId: 'ORD002',
      userId: {
        telegramId: 987654321,
        username: 'user2',
        firstName: 'فاطمه',
        lastName: 'محمدی'
      },
      amount: 2000000,
      method: 'manual',
      status: 'pending',
      receiptImage: 'https://example.com/receipt.jpg',
      notes: 'فیش پرداخت ارسال شده، در انتظار تأیید',
      createdAt: new Date('2024-01-14T15:20:00')
    },
    {
      _id: '3',
      orderId: 'ORD003',
      userId: {
        telegramId: 555666777,
        username: 'user3',
        firstName: 'محمد',
        lastName: 'رضایی'
      },
      amount: 1200000,
      method: 'zarinpal',
      status: 'failed',
      transactionId: 'ZP987654321',
      gatewayResponse: {
        refId: null,
        status: 'failed',
        message: 'موجودی کافی نیست'
      },
      createdAt: new Date('2024-01-13T09:15:00')
    }
  ];
}

export default async function PaymentsPage() {
  const payments = await getPayments();

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">مدیریت پرداخت‌ها</h1>
          <p className="text-gray-600">مشاهده و مدیریت تراکنش‌های پرداخت</p>
        </div>
        <div className="flex space-x-2 space-x-reverse">
          <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">
            گزارش مالی
          </button>
          <button className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors">
            تأیید دستی
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-lg shadow">
          <div className="text-center">
            <p className="text-sm font-medium text-gray-600">کل تراکنش‌ها</p>
            <p className="text-2xl font-bold text-gray-900">{payments.length}</p>
          </div>
        </div>
        <div className="bg-white p-6 rounded-lg shadow">
          <div className="text-center">
            <p className="text-sm font-medium text-gray-600">موفق</p>
            <p className="text-2xl font-bold text-green-600">
              {payments.filter(p => p.status === 'success').length}
            </p>
          </div>
        </div>
        <div className="bg-white p-6 rounded-lg shadow">
          <div className="text-center">
            <p className="text-sm font-medium text-gray-600">در انتظار</p>
            <p className="text-2xl font-bold text-yellow-600">
              {payments.filter(p => p.status === 'pending').length}
            </p>
          </div>
        </div>
        <div className="bg-white p-6 rounded-lg shadow">
          <div className="text-center">
            <p className="text-sm font-medium text-gray-600">درآمد کل</p>
            <p className="text-2xl font-bold text-blue-600">
              {formatPrice(payments.filter(p => p.status === 'success').reduce((sum, p) => sum + p.amount, 0))}
            </p>
          </div>
        </div>
      </div>

      {/* Payments Table */}
      <div className="bg-white rounded-lg shadow">
        <div className="p-6 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900">لیست پرداخت‌ها</h2>
        </div>
        
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                  کاربر
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                  شماره سفارش
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                  مبلغ
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                  روش پرداخت
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                  وضعیت
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                  تاریخ
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                  عملیات
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {payments.map((payment) => (
                <tr key={payment._id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="flex-shrink-0 h-10 w-10">
                        <div className="h-10 w-10 rounded-full bg-gray-300 flex items-center justify-center">
                          <span className="text-sm font-medium text-gray-700">
                            {payment.userId.firstName?.charAt(0) || payment.userId.username?.charAt(0) || 'U'}
                          </span>
                        </div>
                      </div>
                      <div className="mr-4">
                        <div className="text-sm font-medium text-gray-900">
                          {payment.userId.firstName} {payment.userId.lastName}
                        </div>
                        <div className="text-sm text-gray-500">
                          @{payment.userId.username}
                        </div>
                        <div className="text-xs text-gray-400">
                          ID: {payment.userId.telegramId}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {payment.orderId}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {formatPrice(payment.amount)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div>
                      <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                        payment.method === 'zarinpal' ? 'bg-blue-100 text-blue-800' : 'bg-orange-100 text-orange-800'
                      }`}>
                        {payment.method === 'zarinpal' ? 'زرین‌پال' : 'دستی'}
                      </span>
                      {payment.transactionId && (
                        <div className="text-xs text-gray-500 mt-1">{payment.transactionId}</div>
                      )}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(payment.status)}`}>
                      {getStatusText(payment.status)}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {formatDate(payment.createdAt)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <div className="flex space-x-2 space-x-reverse">
                      {payment.status === 'pending' && (
                        <>
                          <button className="text-green-600 hover:text-green-900">تأیید</button>
                          <button className="text-red-600 hover:text-red-900">رد</button>
                        </>
                      )}
                      {payment.receiptImage && (
                        <button className="text-blue-600 hover:text-blue-900">مشاهده فیش</button>
                      )}
                      <button className="text-gray-600 hover:text-gray-900">جزئیات</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Payment Gateway Settings */}
      <div className="bg-white rounded-lg shadow">
        <div className="p-6 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900">تنظیمات درگاه پرداخت</h2>
        </div>
        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="text-md font-semibold text-gray-900 mb-4">زرین‌پال</h3>
              <div className="space-y-3">
                <div>
                  <label className="block text-sm font-medium text-gray-700">Merchant ID</label>
                  <input 
                    type="text" 
                    className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2"
                    placeholder="xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Sandbox Mode</label>
                  <div className="mt-1">
                    <label className="inline-flex items-center">
                      <input type="checkbox" className="rounded border-gray-300 text-blue-600" />
                      <span className="mr-2 text-sm text-gray-700">فعال</span>
                    </label>
                  </div>
                </div>
              </div>
            </div>
            <div>
              <h3 className="text-md font-semibold text-gray-900 mb-4">تنظیمات عمومی</h3>
              <div className="space-y-3">
                <div>
                  <label className="block text-sm font-medium text-gray-700">حداقل مبلغ (تومان)</label>
                  <input 
                    type="number" 
                    className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2"
                    placeholder="10000"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">حداکثر مبلغ (تومان)</label>
                  <input 
                    type="number" 
                    className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2"
                    placeholder="10000000"
                  />
                </div>
              </div>
            </div>
          </div>
          <div className="mt-6">
            <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">
              ذخیره تنظیمات
            </button>
          </div>
        </div>
      </div>
    </div>
  );
} 