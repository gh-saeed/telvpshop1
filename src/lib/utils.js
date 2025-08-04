import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs) {
  return twMerge(clsx(inputs));
}

export function formatDate(date) {
  return new Date(date).toLocaleDateString('fa-IR', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export function formatPrice(price) {
  return price.toLocaleString('fa-IR') + ' تومان';
}

export function formatTraffic(bytes) {
  const gb = bytes / (1024 * 1024 * 1024);
  return gb.toFixed(2) + ' GB';
}

export function getStatusColor(status) {
  switch (status) {
    case 'active':
    case 'paid':
    case 'open':
      return 'text-green-600 bg-green-100';
    case 'pending':
    case 'in_progress':
      return 'text-yellow-600 bg-yellow-100';
    case 'cancelled':
    case 'failed':
    case 'closed':
      return 'text-red-600 bg-red-100';
    default:
      return 'text-gray-600 bg-gray-100';
  }
}

export function getStatusText(status) {
  switch (status) {
    case 'active':
      return 'فعال';
    case 'pending':
      return 'در انتظار';
    case 'paid':
      return 'پرداخت شده';
    case 'cancelled':
      return 'لغو شده';
    case 'failed':
      return 'ناموفق';
    case 'open':
      return 'باز';
    case 'in_progress':
      return 'در حال بررسی';
    case 'closed':
      return 'بسته';
    default:
      return status;
  }
} 