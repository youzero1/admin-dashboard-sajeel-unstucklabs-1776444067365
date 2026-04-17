import { TrendingUp, TrendingDown } from 'lucide-react';

interface Product {
  name: string;
  category: string;
  sales: number;
  revenue: string;
  change: string;
  trend: 'up' | 'down';
  progress: number;
}

const products: Product[] = [
  { name: 'MacBook Pro 14"', category: 'Laptops', sales: 284, revenue: '$681k', change: '+14%', trend: 'up', progress: 85 },
  { name: 'iPhone 16 Pro', category: 'Phones', sales: 512, revenue: '$511k', change: '+22%', trend: 'up', progress: 95 },
  { name: 'AirPods Pro', category: 'Audio', sales: 893, revenue: '$222k', change: '-5%', trend: 'down', progress: 60 },
  { name: 'iPad Air', category: 'Tablets', sales: 341, revenue: '$255k', change: '+8%', trend: 'up', progress: 72 },
  { name: 'Apple Watch S9', category: 'Wearables', sales: 267, revenue: '$107k', change: '+3%', trend: 'up', progress: 45 },
];

export default function TopProducts() {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
      <div className="px-5 py-4 border-b border-gray-100">
        <h2 className="text-base font-semibold text-gray-800">Top Products</h2>
        <p className="text-sm text-gray-400 mt-0.5">By revenue this month</p>
      </div>
      <div className="divide-y divide-gray-50">
        {products.map((product, idx) => (
          <div key={product.name} className="px-5 py-3.5 hover:bg-gray-50 transition-colors">
            <div className="flex items-start justify-between mb-2">
              <div className="flex items-center gap-3">
                <span className="w-6 h-6 rounded-md bg-gray-100 flex items-center justify-center text-xs font-bold text-gray-500">
                  {idx + 1}
                </span>
                <div>
                  <p className="text-sm font-semibold text-gray-800">{product.name}</p>
                  <p className="text-xs text-gray-400">{product.category}</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-sm font-bold text-gray-800">{product.revenue}</p>
                <div className="flex items-center justify-end gap-1 mt-0.5">
                  {product.trend === 'up' ? (
                    <TrendingUp size={11} className="text-green-500" />
                  ) : (
                    <TrendingDown size={11} className="text-red-500" />
                  )}
                  <span
                    className={`text-xs font-medium ${
                      product.trend === 'up' ? 'text-green-600' : 'text-red-500'
                    }`}
                  >
                    {product.change}
                  </span>
                </div>
              </div>
            </div>
            <div className="w-full bg-gray-100 rounded-full h-1.5">
              <div
                className="bg-blue-500 h-1.5 rounded-full transition-all"
                style={{ width: `${product.progress}%` }}
              ></div>
            </div>
          </div>
        ))}
      </div>
      <div className="px-5 py-3 border-t border-gray-100">
        <button className="text-sm text-blue-600 font-medium hover:underline">View all products →</button>
      </div>
    </div>
  );
}
