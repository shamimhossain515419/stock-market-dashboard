import StockChart from "@/components/StockChart";
import StockTable from "@/components/StockTable";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import React from "react";
async function getStockData(symbol) {
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_APP_URL}/api/stocks/${symbol}?history=true`,
    { cache: "no-store" },
  );
  if (!res.ok) {
    return null;
  }

  return res.json();
}

const Page = async ({params}) => {
   const {symbol}=  await params;
  const data = await getStockData(symbol);
  const isPositive = data?.currentPrice >= data?.previousClose;
  const change = data?.currentPrice - data?.previousClose;
  const changePercent = (change / data?.previousClose) * 100;
  return  <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Back Button */}
        <Link
          href="/" 
          className="inline-flex items-center text-blue-600 hover:text-blue-800 mb-6"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Companies
        </Link>

        {/* Company Header */}
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between">
            <div>
              <div className="flex items-center space-x-4">
                <div className="bg-blue-100 text-blue-800   h-16 rounded-xl flex items-center justify-center">
                  <span className="text-2xl font-bold">{symbol}</span>
                </div>
                <div>
                  <h1 className="text-3xl font-bold text-gray-900">{data.name}</h1>
                  <p className="text-gray-600 text-lg">{symbol} • NASDAQ</p>
                </div>
              </div>
            </div>
            
            <div className="mt-4 md:mt-0 text-right">
              <div className="text-5xl font-bold text-gray-900 mb-2">
                ${data.currentPrice.toFixed(2)}
              </div>
              <div className={`text-xl font-semibold ${isPositive ? 'text-green-600' : 'text-red-600'}`}>
                {isPositive ? '↗' : '↘'} ${Math.abs(change).toFixed(2)} ({Math.abs(changePercent).toFixed(2)}%)
              </div>
              <p className="text-gray-500 text-sm mt-1">Prev Close: ${data.previousClose.toFixed(2)}</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Chart Section */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-bold text-gray-800">30-Day Price History</h2>
                <div className="flex space-x-2">
                  <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm font-medium">
                    1D
                  </span>
                  <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-medium">
                    1W
                  </span>
                  <span className="px-3 py-1 bg-purple-100 text-purple-800 rounded-full text-sm font-medium">
                    1M
                  </span>
                  <span className="px-3 py-1 bg-gray-100 text-gray-800 rounded-full text-sm font-medium">
                    1Y
                  </span>
                </div>
              </div>
              <StockChart data={data.history} height={450} />
              
              {/* Chart Legend */}
              <div className="flex items-center justify-center space-x-6 mt-6 pt-6 border-t border-gray-100">
                <div className="flex items-center">
                  <div className="w-4 h-4 bg-green-500 rounded mr-2"></div>
                  <span className="text-gray-600">Bullish</span>
                </div>
                <div className="flex items-center">
                  <div className="w-4 h-4 bg-red-500 rounded mr-2"></div>
                  <span className="text-gray-600">Bearish</span>
                </div>
                <div className="flex items-center">
                  <div className="w-4 h-4 bg-blue-500 rounded mr-2"></div>
                  <span className="text-gray-600">Volume</span>
                </div>
              </div>
            </div>
          </div>

          {/* Metrics Section */}
          <div className="lg:col-span-1">
            <StockTable data={data} />
            
            {/* Additional Info */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mt-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Company Information</h3>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-600">Sector</span>
                  <span className="font-medium text-gray-900">Technology</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Industry</span>
                  <span className="font-medium text-gray-900">Software/Services</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Exchange</span>
                  <span className="font-medium text-gray-900">NASDAQ</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Currency</span>
                  <span className="font-medium text-gray-900">USD</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Last Updated</span>
                  <span className="font-medium text-gray-900">
                    {new Date().toLocaleDateString()}
                  </span>
                </div>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="bg-gradient-to-r from-blue-500 to-blue-600 rounded-xl p-6 mt-6">
              <h3 className="text-white text-lg font-semibold mb-4">Quick Actions</h3>
              <div className="space-y-3">
                <button className="w-full bg-white text-blue-600 font-semibold py-3 rounded-lg hover:bg-blue-50 transition-colors">
                  Add to Watchlist
                </button>
                <button className="w-full bg-transparent border-2 border-white text-white font-semibold py-3 rounded-lg hover:bg-white/10 transition-colors">
                  Set Price Alert
                </button>
                <button className="w-full bg-transparent border-2 border-white text-white font-semibold py-3 rounded-lg hover:bg-white/10 transition-colors">
                  View News
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>;
};

export default Page;
