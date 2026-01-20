
export default function StockTable({ data }) {
  const metrics = [
    { label: 'Current Price', value: `$${data.currentPrice.toFixed(2)}`, color: 'text-gray-900 font-bold' },
    { label: 'Previous Close', value: `$${data.previousClose.toFixed(2)}`, color: 'text-gray-700' },
    { label: 'Open', value: `$${data.open.toFixed(2)}`, color: 'text-gray-700' },
    { label: 'High', value: `$${data.high.toFixed(2)}`, color: 'text-green-600' },
    { label: 'Low', value: `$${data.low.toFixed(2)}`, color: 'text-red-600' },
    { label: 'Volume', value: data.volume.toLocaleString(), color: 'text-gray-700' },
    { label: 'Market Cap', value: `$${(data.marketCap / 1e9).toFixed(2)}B`, color: 'text-gray-700' },
    { label: '52W High', value: `$${data.week52High.toFixed(2)}`, color: 'text-green-600' },
    { label: '52W Low', value: `$${data.week52Low.toFixed(2)}`, color: 'text-red-600' },
    { label: 'P/E Ratio', value: data.peRatio.toFixed(2), color: 'text-gray-700' },
    { label: 'Dividend Yield', value: `${(data.dividendYield * 100).toFixed(2)}%`, color: 'text-blue-600' },
  ];

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
      <h3 className="text-lg font-semibold text-gray-800 mb-4">Key Metrics</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {metrics.map((metric, index) => (
          <div key={index} className="bg-gray-50 rounded-lg p-4">
            <p className="text-sm text-gray-600 mb-1">{metric.label}</p>
            <p className={`text-lg ${metric.color}`}>{metric.value}</p>
          </div>
        ))}
      </div>
    </div>
  );
}