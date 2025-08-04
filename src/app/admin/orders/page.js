import { formatPrice, formatDate, getStatusColor, getStatusText } from '../../../lib/utils.js';

async function getOrders() {
  // This would fetch from your API
  return [
    {
      _id: '1',
      userId: {
        telegramId: 123456789,
        username: 'user1',
        firstName: 'علی',
        lastName: 'احمدی'
      },
      planId: {
        name: 'پلن ماهانه',
        price: 500000,
        duration: 30
      },
      amount: 500000,
      finalAmount: 500000,
      status: 'paid',
      paymentMethod: 'zarinpal',
      paymentId: 'ZP123456789',
      discountCode: null,
      discountAmount: 0,
      createdAt: new Date('2024-01-15T10:30:00')
    },
    {
      _id: '2',
      userId: {
        telegramId: 987654321,
        username: 'user2',
        firstName: 'فاطمه',
        lastName: 'محمدی'
      },
      planId: {
        name: 'پلن سالانه',
        price: 4000000,
        duration: 365
      },
      amount: 4000000,
      finalAmount: 3600000,
      status: 'pending',
      paymentMethod: 'manual',
      receiptImage: 'https://example.com/receipt.jpg',
      discountCode: 'SAVE20',
      discountAmount: 400000,
      createdAt: new Date('2024-01-14T15:20:00')
    },
    {
      _id: '3',
      userId: {
        telegramId: 555666777,
        username: 'user3',
        firstName: 'محمد',
        lastName: 'رضایی'
      },
      planId: {
        name: 'پلن سه ماهه',
        price: 1200000,
        duration: 90
      },
      amount: 1200000,
      finalAmount: 1200000,
      status: 'cancelled',
      paymentMethod: 'zarinpal',
      paymentId: null,
      discountCode: null,
      discountAmount: 0,
      createdAt: new Date('2024-01-13T09:15:00')
    }
  ];
}

export default async function OrdersPage() {
  const orders = await getOrders();

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">مدیریت سفارشات</h1>
          <p className="text-gray-600">مشاهده و مدیریت سفارشات کاربران</p>
        </div>
        <div className="flex space-x-2 space-x-reverse">
          <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">
            گزارش فروش
          </button>
          <button className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors">
            تأیید همه
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-lg shadow">
          <div className="text-center">
            <p className="text-sm font-medium text-gray-600">کل سفارشات</p>
            <p className="text-2xl font-bold text-gray-900">{orders.length}</p>
          </div>
        </div>
        <div className="bg-white p-6 rounded-lg shadow">
          <div className="text-center">
            <p className="text-sm font-medium text-gray-600">پرداخت شده</p>
            <p className="text-2xl font-bold text-green-600">
              {orders.filter(o => o.status === 'paid').length}
            </p>
          </div>
        </div>
        <div className="bg-white p-6 rounded-lg shadow">
          <div className="text-center">
            <p className="text-sm font-medium text-gray-600">در انتظار</p>
            <p className="text-2xl font-bold text-yellow-600">
              {orders.filter(o => o.status === 'pending').length}
            </p>
          </div>
        </div>
        <div className="bg-white p-6 rounded-lg shadow">
          <div className="text-center">
            <p className="text-sm font-medium text-gray-600">درآمد کل</p>
            <p className="text-2xl font-bold text-blue-600">
              {formatPrice(orders.reduce((sum, o) => sum + o.finalAmount, 0))}
            </p>
          </div>
        </div>
      </div>

      {/* Orders Table */}
      <div className="bg-white rounded-lg shadow">
        <div className="p-6 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900">لیست سفارشات</h2>
        </div>
        
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                  کاربر
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                  پلن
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
              {orders.map((order) => (
                <tr key={order._id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="flex-shrink-0 h-10 w-10">
                        <div className="h-10 w-10 rounded-full bg-gray-300 flex items-center justify-center">
                          <span className="text-sm font-medium text-gray-700">
                            {order.userId.firstName?.charAt(0) || order.userId.username?.charAt(0) || 'U'}
                          </span>
                        </div>
                      </div>
                      <div className="mr-4">
                        <div className="text-sm font-medium text-gray-900">
                          {order.userId.firstName} {order.userId.lastName}
                        </div>
                        <div className="text-sm text-gray-500">
                          @{order.userId.username}
                        </div>
                        <div className="text-xs text-gray-400">
                          ID: {order.userId.telegramId}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div>
                      <div className="text-sm font-medium text-gray-900">{order.planId.name}</div>
                      <div className="text-sm text-gray-500">{order.planId.duration} روز</div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div>
                      <div className="text-sm font-medium text-gray-900">{formatPrice(order.finalAmount)}</div>
                      {order.discountAmount > 0 && (
                        <div className="text-xs text-green-600">
                          تخفیف: {formatPrice(order.discountAmount)}
                        </div>
                      )}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div>
                      <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                        order.paymentMethod === 'zarinpal' ? 'bg-blue-100 text-blue-800' : 'bg-orange-100 text-orange-800'
                      }`}>
                        {order.paymentMethod === 'zarinpal' ? 'آنلاین' : 'دستی'}
                      </span>
                      {order.paymentId && (
                        <div className="text-xs text-gray-500 mt-1">{order.paymentId}</div>
                      )}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(order.status)}`}>
                      {getStatusText(order.status)}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {formatDate(order.createdAt)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <div className="flex space-x-2 space-x-reverse">
                      {order.status === 'pending' && (
                        <>
                          <button className="text-green-600 hover:text-green-900">تأیید</button>
                          <button className="text-red-600 hover:text-red-900">رد</button>
                        </>
                      )}
                      {order.receiptImage && (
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
    </div>
  );
} 