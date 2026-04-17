'use client';

import { useState } from 'react';

interface Order {
  id: string;
  customer: string;
  avatar: string;
  product: string;
  date: string;
  amount: string;
  status: 'Completed' | 'Pending' | 'Cancelled' | 'Processing';
}

const orders: Order[] = [
  { id: '#ORD-001', customer: 'Alice Johnson', avatar: 'AJ', product: 'MacBook Pro 14"', date: 'Nov 12, 2024', amount: '$2,399', status: 'Completed' },
  { id: '#ORD-002', customer: 'Bob Smith', avatar: 'BS', product: 'iPhone 16 Pro', date: 'Nov 11, 2024', amount: '$999', status: 'Processing' },
  { id: '#ORD-003', customer: 'Carol Davis', avatar: 'CD', product: 'AirPods Pro', date: 'Nov 10, 2024', amount: '$249', status: 'Pending' },
  { id: '#ORD-004', customer: 'David Lee', avatar: 'DL', product: 'iPad Air', date: 'Nov 9, 2024', amount: '$749', status: 'Completed' },
  { id: '#ORD-005', customer: 'Eva Martinez', avatar: 'EM', product: 'Apple Watch S9', date: 'Nov 8, 2024', amount: '$399', status: 'Cancelled' },
  { id: '#ORD-006', customer: 'Frank Wilson', avatar: 'FW', product: 'Mac Mini M4', date: 'Nov 7, 2024', amount: '$599', status: 'Completed' },
];

const statusColors: Record<Order['status'], string> = {
  Completed: 'bg-green-100 text-green-700',
  Processing: 'bg-blue-100 text-blue-700',
  Pending: 'bg-yellow-100 text-yellow-700',
  Cancelled: 'bg-red-100 text-red-600',
};

const avatarColors = [
  'from-blue-400 to-blue-600',
  'from-purple-400 to-purple-600',
  'from-green-400 to-green-600',
  'from-orange-400 to-orange-600',
  'from-pink-400 to-pink-600',
  'from-teal-400 to-teal-600',
];

export default function RecentOrders() {
  const [filter, setFilter] = useState<string>('All');
  const filters = ['All', 'Completed', 'Processing', 'Pending', 'Cancelled'];

  const filtered = filter === 'All' ? orders : orders.filter((o) => o.status === filter);

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
      <div className="px-5 py-4 border-b border-gray-100 flex items-center justify-between">
        <div>
          <h2 className="text-base font-semibold text-gray-800">Recent Orders</h2>
          <p className="text-sm text-gray-400 mt-0.5">{orders.length} total orders</p>
        </div>
        <div className="flex gap-1 bg-gray-100 rounded-lg p-1">
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`text-xs px-2.5 py-1 rounded-md font-medium transition-colors ${
                filter === f ? 'bg-white text-gray-800 shadow-sm' : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="bg-gray-50">
              <th className="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">Order</th>
              <th className="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">Customer</th>
              <th className="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide hidden md:table-cell">Product</th>
              <th className="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide hidden lg:table-cell">Date</th>
              <th className="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">Amount</th>
              <th className="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {filtered.map((order, idx) => (
              <tr key={order.id} className="hover:bg-gray-50 transition-colors">
                <td className="px-5 py-3.5 text-sm font-medium text-blue-600">{order.id}</td>
                <td className="px-5 py-3.5">
                  <div className="flex items-center gap-2.5">
                    <div
                      className={`w-7 h-7 rounded-full bg-gradient-to-br ${avatarColors[idx % avatarColors.length]} flex items-center justify-center text-xs font-bold text-white flex-shrink-0`}
                    >
                      {order.avatar}
                    </div>
                    <span className="text-sm font-medium text-gray-700">{order.customer}</span>
                  </div>
                </td>
                <td className="px-5 py-3.5 text-sm text-gray-500 hidden md:table-cell">{order.product}</td>
                <td className="px-5 py-3.5 text-sm text-gray-400 hidden lg:table-cell">{order.date}</td>
                <td className="px-5 py-3.5 text-sm font-semibold text-gray-800">{order.amount}</td>
                <td className="px-5 py-3.5">
                  <span
                    className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                      statusColors[order.status]
                    }`}
                  >
                    {order.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="px-5 py-3 border-t border-gray-100 flex items-center justify-between">
        <p className="text-sm text-gray-400">Showing {filtered.length} of {orders.length} orders</p>
        <button className="text-sm text-blue-600 font-medium hover:underline">View all orders →</button>
      </div>
    </div>
  );
}
