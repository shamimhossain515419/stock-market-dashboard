
import Link from 'next/link';

export default function CompanyCard({ stock }) {
  const isPositive = stock.change >= 0;

  return (
    <Link href={`/company/${stock.symbol}`}>
      <div className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition-shadow duration-300 cursor-pointer border border-gray-100">
        <div className="flex justify-between items-start">
          <div>
            <h3 className="text-xl font-bold text-gray-800">{stock.symbol}</h3>
            <p className="text-gray-600 text-sm mt-1">{stock.name}</p>
          </div>
          <div className="text-right">
            <p className="text-2xl font-bold text-gray-900">${stock.price.toFixed(2)}</p>
            <p className={`text-sm font-semibold ${isPositive ? 'text-green-600' : 'text-red-600'}`}>
              {isPositive ? '↑' : '↓'} ${Math.abs(stock.change).toFixed(2)} ({Math.abs(stock.changePercent).toFixed(2)}%)
            </p>
          </div>
        </div>
        <div className="mt-4 pt-4 border-t border-gray-100">
          <div className="flex justify-between text-sm text-gray-500">
            <span>Volume</span>
            <span className="font-medium">
              {stock.volume.toLocaleString()}
            </span>
          </div>
          {stock.marketCap > 0 && (
            <div className="flex justify-between text-sm text-gray-500 mt-2">
              <span>Market Cap</span>
              <span className="font-medium">
                ${(stock.marketCap / 1e9).toFixed(2)}B
              </span>
            </div>
          )}
        </div>
      </div>
    </Link>
  );
}