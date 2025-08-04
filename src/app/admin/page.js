import { Users, ShoppingCart, DollarSign, Server } from 'lucide-react';
import { formatPrice, formatDate } from '../../lib/utils.js';

async function getDashboardData() {
  // This would fetch data from your API
  // For now, returning mock data
  return {
    stats: {
      totalUsers: 1250,
      activeSubscriptions: 890,
      totalRevenue: 45000000,
      activeServers: 5,
    },
    recentOrders: [
      { id: 1, user: 'کاربر 1', plan: 'پلن ماهانه', amount: 500000, status: 'paid', date: new Date() },
      { id: 2, user: 'کاربر 2', plan: 'پلن سالانه', amount: 2000000, status: 'pending', date: new Date() },
    ],
    monthlyRevenue: [
      { month: 'فروردین', revenue: 12000000 },
      { month: 'اردیبهشت', revenue: 15000000 },
      { month: 'خرداد', revenue: 18000000 },
      { month: 'تیر', revenue: 22000000 },
    ],
    planDistribution: [
      { name: 'ماهانه', value: 60 },
      { name: 'سه ماهه', value: 25 },
      { name: 'سالانه', value: 15 },
    ],
  };
}

export default async function AdminDashboard() {
  const data = await getDashboardData();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">داشبورد</h1>
        <p className="text-gray-600">نمای کلی سیستم فروش VPN</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-lg shadow">
          <div className="flex items-center">
            <Users className="w-8 h-8 text-blue-600" />
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">کل کاربران</p>
              <p className="text-2xl font-bold text-gray-900">{data.stats.totalUsers.toLocaleString()}</p>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow">
          <div className="flex items-center">
            <ShoppingCart className="w-8 h-8 text-green-600" />
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">اشتراک فعال</p>
              <p className="text-2xl font-bold text-gray-900">{data.stats.activeSubscriptions.toLocaleString()}</p>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow">
          <div className="flex items-center">
            <DollarSign className="w-8 h-8 text-yellow-600" />
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">درآمد کل</p>
              <p className="text-2xl font-bold text-gray-900">{formatPrice(data.stats.totalRevenue)}</p>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow">
          <div className="flex items-center">
            <Server className="w-8 h-8 text-purple-600" />
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">سرور فعال</p>
              <p className="text-2xl font-bold text-gray-900">{data.stats.activeServers}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Revenue Overview */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Monthly Revenue */}
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">درآمد ماهانه</h3>
          <div className="space-y-3">
            {data.monthlyRevenue.map((item, index) => (
              <div key={index} className="flex justify-between items-center">
                <span className="text-gray-600">{item.month}</span>
                <span className="font-semibold text-green-600">{formatPrice(item.revenue)}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Plan Distribution */}
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">توزیع پلن‌ها</h3>
          <div className="space-y-3">
            {data.planDistribution.map((item, index) => (
              <div key={index} className="flex justify-between items-center">
                <span className="text-gray-600">{item.name}</span>
                <span className="font-semibold text-blue-600">{item.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Orders */}
      <div className="bg-white rounded-lg shadow">
        <div className="p-6 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900">سفارشات اخیر</h3>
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
                  وضعیت
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                  تاریخ
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {data.recentOrders.map((order) => (
                <tr key={order.id}>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {order.user}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {order.plan}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {formatPrice(order.amount)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                      order.status === 'paid' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
                    }`}>
                      {order.status === 'paid' ? 'پرداخت شده' : 'در انتظار'}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {formatDate(order.date)}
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