import CompanyCard from '@/components/CompanyCard';

async function getStocks() {
  const res = await fetch(`${process.env.NEXT_PUBLIC_APP_URL}/api/stocks`, {
    cache: 'no-store',
  });
  
  if (!res.ok) {
    throw new Error('Failed to fetch stocks');
  }
  
  return res.json();
}

export default async function Home() {
  let stocks= [];
  let error = null;

  try {
    stocks = await getStocks();
  } catch (err) {
    error = 'Failed to load stocks. Please try again later.';
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <header className="mb-10">
          <h1 className="text-4xl font-bold text-gray-900 mb-3">
            Stock Market Dashboard
          </h1>
          <p className="text-gray-600">
            Real-time stock data and analytics. Click on any company to view detailed information.
          </p>
        </header>

        {/* Error Message */}
        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-6">
            {error}
          </div>
        )}

        {/* Stats Summary */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-10">
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
            <p className="text-gray-600 text-sm">Total Companies</p>
            <p className="text-3xl font-bold text-gray-900">{stocks.length}</p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
            <p className="text-gray-600 text-sm">{`Today's Gainers`}</p>
            <p className="text-3xl font-bold text-green-600">
              {stocks.filter(s => s?.change > 0).length}
            </p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
            <p className="text-gray-600 text-sm">{`Today's Losers`}</p>
            <p className="text-3xl font-bold text-red-600">
              {stocks.filter(s => s.change < 0).length}
            </p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
            <p className="text-gray-600 text-sm">Total Volume</p>
            <p className="text-3xl font-bold text-gray-900">
              {(stocks.reduce((sum, s) => sum + s.volume, 0) / 1e6).toFixed(1)}M
            </p>
          </div>
        </div>

        {/* Company List */}
        <section>
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-gray-800">Popular Stocks</h2>
            <div className="text-sm text-gray-500">
              Click any card for detailed view
            </div>
          </div>

          {stocks?.length === 0 && !error ? (
            <div className="text-center py-12">
              <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mb-4"></div>
              <p className="text-gray-600">Loading stocks...</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {stocks?.map((stock,index) => (
                <CompanyCard key={index} stock={stock} />
              ))}
            </div>
          )}
        </section>

        {/* Footer Note */}
        <div className="mt-12 pt-8 border-t border-gray-200">
          <p className="text-center text-gray-500 text-sm">
            Data provided by Polygon.io | Updates in real-time
          </p>
        </div>
      </div>
    </main>
  );
}