import { formatDate } from '../../../lib/utils.js';

async function getServers() {
  // This would fetch from your API
  return [
    {
      _id: '1',
      name: 'سرور تهران',
      ip: '192.168.1.100',
      region: 'تهران',
      protocols: ['openvpn', 'v2ray', 'clash'],
      capacity: 100,
      currentUsers: 45,
      isActive: true,
      config: {
        openvpn: {
          port: 1194,
          protocol: 'udp',
          config: 'client\nremote 192.168.1.100 1194\n...'
        },
        v2ray: {
          port: 443,
          uuid: '550e8400-e29b-41d4-a716-446655440000',
          config: '{"v": "2","ps": "Tehran Server","add": "192.168.1.100"...}'
        },
        clash: {
          port: 7890,
          config: 'port: 7890\nsocks-port: 7891\n...'
        }
      },
      createdAt: new Date('2024-01-01')
    },
    {
      _id: '2',
      name: 'سرور اصفهان',
      ip: '192.168.1.101',
      region: 'اصفهان',
      protocols: ['openvpn', 'v2ray'],
      capacity: 80,
      currentUsers: 32,
      isActive: true,
      config: {
        openvpn: {
          port: 1194,
          protocol: 'udp',
          config: 'client\nremote 192.168.1.101 1194\n...'
        },
        v2ray: {
          port: 443,
          uuid: '550e8400-e29b-41d4-a716-446655440001',
          config: '{"v": "2","ps": "Isfahan Server","add": "192.168.1.101"...}'
        }
      },
      createdAt: new Date('2024-01-02')
    },
    {
      _id: '3',
      name: 'سرور شیراز',
      ip: '192.168.1.102',
      region: 'شیراز',
      protocols: ['openvpn'],
      capacity: 60,
      currentUsers: 18,
      isActive: false,
      config: {
        openvpn: {
          port: 1194,
          protocol: 'udp',
          config: 'client\nremote 192.168.1.102 1194\n...'
        }
      },
      createdAt: new Date('2024-01-03')
    }
  ];
}

export default async function ServersPage() {
  const servers = await getServers();

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">مدیریت سرورها</h1>
          <p className="text-gray-600">مشاهده و مدیریت سرورهای VPN</p>
        </div>
        <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">
          افزودن سرور جدید
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-lg shadow">
          <div className="text-center">
            <p className="text-sm font-medium text-gray-600">کل سرورها</p>
            <p className="text-2xl font-bold text-gray-900">{servers.length}</p>
          </div>
        </div>
        <div className="bg-white p-6 rounded-lg shadow">
          <div className="text-center">
            <p className="text-sm font-medium text-gray-600">سرور فعال</p>
            <p className="text-2xl font-bold text-green-600">
              {servers.filter(s => s.isActive).length}
            </p>
          </div>
        </div>
        <div className="bg-white p-6 rounded-lg shadow">
          <div className="text-center">
            <p className="text-sm font-medium text-gray-600">کل کاربران</p>
            <p className="text-2xl font-bold text-blue-600">
              {servers.reduce((sum, s) => sum + s.currentUsers, 0)}
            </p>
          </div>
        </div>
        <div className="bg-white p-6 rounded-lg shadow">
          <div className="text-center">
            <p className="text-sm font-medium text-gray-600">ظرفیت کل</p>
            <p className="text-2xl font-bold text-purple-600">
              {servers.reduce((sum, s) => sum + s.capacity, 0)}
            </p>
          </div>
        </div>
      </div>

      {/* Servers Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {servers.map((server) => (
          <div key={server._id} className="bg-white rounded-lg shadow-lg overflow-hidden">
            <div className="p-6">
              <div className="flex justify-between items-start mb-4">
                <h3 className="text-xl font-semibold text-gray-900">{server.name}</h3>
                <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                  server.isActive ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                }`}>
                  {server.isActive ? 'فعال' : 'غیرفعال'}
                </span>
              </div>
              
              <div className="space-y-3 mb-4">
                <div className="flex justify-between">
                  <span className="text-gray-600">IP:</span>
                  <span className="font-mono text-sm">{server.ip}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">منطقه:</span>
                  <span className="font-medium">{server.region}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">ظرفیت:</span>
                  <span className="font-medium">{server.currentUsers}/{server.capacity}</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className="bg-blue-600 h-2 rounded-full" 
                    style={{ width: `${(server.currentUsers / server.capacity) * 100}%` }}
                  ></div>
                </div>
              </div>
              
              <div className="mb-4">
                <h4 className="text-sm font-medium text-gray-900 mb-2">پروتکل‌ها:</h4>
                <div className="flex flex-wrap gap-1">
                  {server.protocols.map((protocol) => (
                    <span key={protocol} className="inline-flex px-2 py-1 text-xs font-semibold rounded-full bg-blue-100 text-blue-800">
                      {protocol.toUpperCase()}
                    </span>
                  ))}
                </div>
              </div>
              
              <div className="flex space-x-2 space-x-reverse">
                <button className="flex-1 bg-blue-600 text-white px-3 py-2 rounded text-sm hover:bg-blue-700 transition-colors">
                  ویرایش
                </button>
                <button className="flex-1 bg-gray-600 text-white px-3 py-2 rounded text-sm hover:bg-gray-700 transition-colors">
                  {server.isActive ? 'غیرفعال' : 'فعال'}
                </button>
                <button className="flex-1 bg-red-600 text-white px-3 py-2 rounded text-sm hover:bg-red-700 transition-colors">
                  حذف
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Server Details Modal would go here */}
    </div>
  );
} 