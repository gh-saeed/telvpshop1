import { Users, ShoppingCart, Settings, Server, MessageSquare, BarChart3, Package, CreditCard, Tag } from 'lucide-react';

export default function AdminLayout({ children }) {
  const menuItems = [
    { icon: BarChart3, label: 'داشبورد', href: '/admin' },
    { icon: Users, label: 'کاربران', href: '/admin/users' },
    { icon: ShoppingCart, label: 'سفارشات', href: '/admin/orders' },
    { icon: Package, label: 'پلن‌ها', href: '/admin/plans' },
    { icon: Server, label: 'سرورها', href: '/admin/servers' },
    { icon: CreditCard, label: 'پرداخت‌ها', href: '/admin/payments' },
    { icon: Tag, label: 'کدهای تخفیف', href: '/admin/discounts' },
    { icon: MessageSquare, label: 'پیام های پشتیبانی', href: '/admin/supports' },
    { icon: Settings, label: 'تنظیمات', href: '/admin/settings' },
  ];

  return (
    <div className="flex h-screen bg-gray-100">
      {/* Sidebar */}
      <div className="w-64 bg-white shadow-lg">
        <div className="p-6">
          <h1 className="text-2xl font-bold text-gray-800">پنل مدیریت</h1>
        </div>
        
        <nav className="mt-6">
          {menuItems.map((item) => {
            const Icon = item.icon;
            return (
              <a
                key={item.href}
                href={item.href}
                className="flex items-center px-6 py-3 text-gray-700 hover:bg-gray-100 hover:text-gray-900 transition-colors"
              >
                <Icon className="w-5 h-5 mr-3" />
                {item.label}
              </a>
            );
          })}
        </nav>
      </div>

      {/* Main content */}
      <div className="flex-1 overflow-auto">
        <div className="p-8">
          {children}
        </div>
      </div>
    </div>
  );
} 