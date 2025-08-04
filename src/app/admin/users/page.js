import { formatDate, formatTraffic, getStatusColor, getStatusText } from '../../../lib/utils.js';

async function getUsers() {
  // This would fetch from your API
  return [
    {
      _id: '1',
      telegramId: 123456789,
      username: 'user1',
      firstName: 'علی',
      lastName: 'احمدی',
      subscription: {
        isActive: true,
        startDate: new Date('2024-01-01'),
        endDate: new Date('2024-02-01'),
        trafficUsed: 2.5 * 1024 * 1024 * 1024, // 2.5 GB
        trafficLimit: 10 * 1024 * 1024 * 1024, // 10 GB
        planId: { name: 'پلن ماهانه' }
      },
      vpnAccount: {
        username: 'user1_vpn',
        password: 'pass123',
        serverId: { name: 'سرور تهران', ip: '192.168.1.1' }
      },
      createdAt: new Date('2024-01-01')
    },
    {
      _id: '2',
      telegramId: 987654321,
      username: 'user2',
      firstName: 'فاطمه',
      lastName: 'محمدی',
      subscription: {
        isActive: false,
        startDate: new Date('2023-12-01'),
        endDate: new Date('2024-01-01'),
        trafficUsed: 8 * 1024 * 1024 * 1024, // 8 GB
        trafficLimit: 10 * 1024 * 1024 * 1024, // 10 GB
        planId: { name: 'پلن ماهانه' }
      },
      vpnAccount: {
        username: 'user2_vpn',
        password: 'pass456',
        serverId: { name: 'سرور اصفهان', ip: '192.168.1.2' }
      },
      createdAt: new Date('2023-12-01')
    }
  ];
}

export default async function UsersPage() {
  const users = await getUsers();

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">مدیریت کاربران</h1>
          <p className="text-gray-600">مشاهده و مدیریت کاربران ربات</p>
        </div>
        <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">
          افزودن کاربر
        </button>
      </div>

      <div className="bg-white rounded-lg shadow">
        <div className="p-6 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900">لیست کاربران</h2>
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
                  وضعیت
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                  ترافیک
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                  سرور
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                  تاریخ عضویت
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                  عملیات
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {users.map((user) => (
                <tr key={user._id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="flex-shrink-0 h-10 w-10">
                        <div className="h-10 w-10 rounded-full bg-gray-300 flex items-center justify-center">
                          <span className="text-sm font-medium text-gray-700">
                            {user.firstName?.charAt(0) || user.username?.charAt(0) || 'U'}
                          </span>
                        </div>
                      </div>
                      <div className="mr-4">
                        <div className="text-sm font-medium text-gray-900">
                          {user.firstName} {user.lastName}
                        </div>
                        <div className="text-sm text-gray-500">
                          @{user.username}
                        </div>
                        <div className="text-xs text-gray-400">
                          ID: {user.telegramId}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {user.subscription.planId?.name || '-'}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(user.subscription.isActive ? 'active' : 'inactive')}`}>
                      {getStatusText(user.subscription.isActive ? 'active' : 'inactive')}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    <div>
                      <div>{formatTraffic(user.subscription.trafficUsed)} از {formatTraffic(user.subscription.trafficLimit)}</div>
                      <div className="w-full bg-gray-200 rounded-full h-2 mt-1">
                        <div 
                          className="bg-blue-600 h-2 rounded-full" 
                          style={{ width: `${(user.subscription.trafficUsed / user.subscription.trafficLimit) * 100}%` }}
                        ></div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    <div>
                      <div className="font-medium">{user.vpnAccount.serverId?.name}</div>
                      <div className="text-gray-500">{user.vpnAccount.serverId?.ip}</div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {formatDate(user.createdAt)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <div className="flex space-x-2 space-x-reverse">
                      <button className="text-blue-600 hover:text-blue-900">ویرایش</button>
                      <button className="text-green-600 hover:text-green-900">تمدید</button>
                      <button className="text-red-600 hover:text-red-900">حذف</button>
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