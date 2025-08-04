import { formatDate, getStatusColor, getStatusText } from '../../../lib/utils.js';

async function getSupports() {
  // This would fetch from your API
  return [
    {
      _id: '1',
      subject: 'مشکل در اتصال VPN',
      status: 'open',
      priority: 'high',
      userId: {
        telegramId: 123456789,
        username: 'user1',
        firstName: 'علی',
        lastName: 'احمدی'
      },
      messages: [
        {
          sender: 'user',
          message: 'سلام، نمی‌تونم به VPN متصل بشم. لطفاً راهنمایی کنید.',
          timestamp: new Date('2024-01-15T10:30:00')
        }
      ],
      assignedTo: null,
      createdAt: new Date('2024-01-15T10:30:00')
    },
    {
      _id: '2',
      subject: 'درخواست تمدید اشتراک',
      status: 'in_progress',
      priority: 'medium',
      userId: {
        telegramId: 987654321,
        username: 'user2',
        firstName: 'فاطمه',
        lastName: 'محمدی'
      },
      messages: [
        {
          sender: 'user',
          message: 'می‌خوام اشتراکم رو تمدید کنم. چطور می‌تونم؟',
          timestamp: new Date('2024-01-14T15:20:00')
        },
        {
          sender: 'admin',
          message: 'سلام، برای تمدید اشتراک روی دکمه "🛒 خرید اشتراک" کلیک کنید.',
          timestamp: new Date('2024-01-14T16:00:00')
        }
      ],
      assignedTo: 'admin1',
      createdAt: new Date('2024-01-14T15:20:00')
    },
    {
      _id: '3',
      subject: 'سوال در مورد پلن‌ها',
      status: 'closed',
      priority: 'low',
      userId: {
        telegramId: 555666777,
        username: 'user3',
        firstName: 'محمد',
        lastName: 'رضایی'
      },
      messages: [
        {
          sender: 'user',
          message: 'تفاوت پلن‌های مختلف چیه؟',
          timestamp: new Date('2024-01-13T09:15:00')
        },
        {
          sender: 'admin',
          message: 'پلن‌های مختلف از نظر مدت، ترافیک و قیمت متفاوت هستند.',
          timestamp: new Date('2024-01-13T10:00:00')
        }
      ],
      assignedTo: 'admin1',
      createdAt: new Date('2024-01-13T09:15:00')
    }
  ];
}

export default async function SupportsPage() {
  const tickets = await getSupports();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">مدیریت تیکت‌ها</h1>
        <p className="text-gray-600">مشاهده و پاسخ به تیکت‌های پشتیبانی</p>
      </div>

      <div className="bg-white rounded-lg shadow">
        <div className="p-6 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900">لیست تیکت‌ها</h2>
        </div>
        
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                  کاربر
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                  موضوع
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                  اولویت
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                  وضعیت
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                  مسئول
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
              {tickets.map((ticket) => (
                <tr key={ticket._id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="flex-shrink-0 h-10 w-10">
                        <div className="h-10 w-10 rounded-full bg-gray-300 flex items-center justify-center">
                          <span className="text-sm font-medium text-gray-700">
                            {ticket.userId.firstName?.charAt(0) || ticket.userId.username?.charAt(0) || 'U'}
                          </span>
                        </div>
                      </div>
                      <div className="mr-4">
                        <div className="text-sm font-medium text-gray-900">
                          {ticket.userId.firstName} {ticket.userId.lastName}
                        </div>
                        <div className="text-sm text-gray-500">
                          @{ticket.userId.username}
                        </div>
                        <div className="text-xs text-gray-400">
                          ID: {ticket.userId.telegramId}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900 font-medium">{ticket.subject}</div>
                    <div className="text-sm text-gray-500">
                      {ticket.messages.length} پیام
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                      ticket.priority === 'high' ? 'bg-red-100 text-red-800' :
                      ticket.priority === 'medium' ? 'bg-yellow-100 text-yellow-800' :
                      'bg-green-100 text-green-800'
                    }`}>
                      {ticket.priority === 'high' ? 'بالا' :
                       ticket.priority === 'medium' ? 'متوسط' : 'پایین'}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(ticket.status)}`}>
                      {getStatusText(ticket.status)}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {ticket.assignedTo || '-'}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {formatDate(ticket.createdAt)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <div className="flex space-x-2 space-x-reverse">
                      <button className="text-blue-600 hover:text-blue-900">مشاهده</button>
                      <button className="text-green-600 hover:text-green-900">پاسخ</button>
                      {ticket.status !== 'closed' && (
                        <button className="text-red-600 hover:text-red-900">بستن</button>
                      )}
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