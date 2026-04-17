'use client';

import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend
} from 'recharts';

const data = [
  { month: 'Jan', revenue: 32000, expenses: 22000 },
  { month: 'Feb', revenue: 42000, expenses: 28000 },
  { month: 'Mar', revenue: 38000, expenses: 25000 },
  { month: 'Apr', revenue: 51000, expenses: 31000 },
  { month: 'May', revenue: 46000, expenses: 29000 },
  { month: 'Jun', revenue: 63000, expenses: 38000 },
  { month: 'Jul', revenue: 58000, expenses: 35000 },
  { month: 'Aug', revenue: 72000, expenses: 41000 },
  { month: 'Sep', revenue: 68000, expenses: 39000 },
  { month: 'Oct', revenue: 79000, expenses: 45000 },
  { month: 'Nov', revenue: 84000, expenses: 47000 },
  { month: 'Dec', revenue: 91000, expenses: 52000 },
];

const formatCurrency = (value: number) => `$${(value / 1000).toFixed(0)}k`;

export default function RevenueChart() {
  return (
    <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
      <div className="flex items-center justify-between mb-5">
        <div>
          <h2 className="text-base font-semibold text-gray-800">Revenue vs Expenses</h2>
          <p className="text-sm text-gray-400 mt-0.5">Monthly comparison for 2024</p>
        </div>
        <div className="flex items-center gap-2">
          <select className="text-sm border border-gray-200 rounded-lg px-3 py-1.5 text-gray-600 focus:outline-none focus:border-blue-300">
            <option>2024</option>
            <option>2023</option>
          </select>
        </div>
      </div>
      <ResponsiveContainer width="100%" height={280}>
        <AreaChart data={data} margin={{ top: 5, right: 10, left: 0, bottom: 5 }}>
          <defs>
            <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.15} />
              <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="colorExpenses" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#a855f7" stopOpacity={0.15} />
              <stop offset="95%" stopColor="#a855f7" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
          <XAxis
            dataKey="month"
            tick={{ fontSize: 12, fill: '#9ca3af' }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            tickFormatter={formatCurrency}
            tick={{ fontSize: 12, fill: '#9ca3af' }}
            axisLine={false}
            tickLine={false}
          />
          <Tooltip
            formatter={(value: number) => [`$${value.toLocaleString()}`, '']}
            contentStyle={{
              borderRadius: '8px',
              border: '1px solid #e5e7eb',
              boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)',
            }}
          />
          <Legend />
          <Area
            type="monotone"
            dataKey="revenue"
            name="Revenue"
            stroke="#3b82f6"
            strokeWidth={2.5}
            fill="url(#colorRevenue)"
            dot={false}
            activeDot={{ r: 5 }}
          />
          <Area
            type="monotone"
            dataKey="expenses"
            name="Expenses"
            stroke="#a855f7"
            strokeWidth={2.5}
            fill="url(#colorExpenses)"
            dot={false}
            activeDot={{ r: 5 }}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
