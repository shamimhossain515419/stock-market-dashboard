const BASE_URL = "https://api.polygon.io/v2";

export async function fetchStockList() {
  // Popular stocks symbols
  const symbols = [
    "AAPL", // Apple
    "GOOGL", // Alphabet / Google
    "MSFT", // Microsoft
    "TSLA", // Tesla
    "AMZN", // Amazon
    "META", // Meta / Facebook
    "NVDA", // Nvidia
    "JPM", // JP Morgan
    "V", // Visa
    "JNJ", // Johnson & Johnson
    "NFLX", // Netflix
    "DIS", // Disney
    "ADBE", // Adobe
    "PYPL", // Paypal
    "INTC", // Intel
    "KO", // Coca-Cola
    "PFE", // Pfizer
    "MRK", // Merck
    "CRM", // Salesforce
    "ORCL",
  ];

  const promises = symbols.map((symbol) =>
    fetch(
      `${BASE_URL}/aggs/ticker/${symbol}/prev?apiKey=${process.env.POLYGON_API_KEY}`,
    ),
  );
  const responses = await Promise.all(promises);
  const data = await Promise.all(responses.map((res) => res.json()));

  return data.map((item) => ({
    symbol: item.ticker,
    name: getCompanyName(item.ticker),
    price: item.results?.[0]?.c || 0,
    change: (item.results?.[0]?.c || 0) - (item.results?.[0]?.o || 0),
    changePercent:
      (((item.results?.[0]?.c || 0) - (item.results?.[0]?.o || 0)) /
        (item.results?.[0]?.o || 1)) *
      100,
    volume: item.results?.[0]?.v || 0,
    marketCap: 0, // Polygon free tier এ market cap নেই
    currency: "USD",
  }));
}

export async function fetchStockDetail(symbol) {
  const [prevRes, tickerRes] = await Promise.all([
    fetch(
      `${BASE_URL}/aggs/ticker/${symbol}/prev?apiKey=${process.env.POLYGON_API_KEY}`,
    ),
    fetch(
      `https://api.polygon.io/v3/reference/tickers/${symbol}?apiKey=${process.env.POLYGON_API_KEY}`,
    ),
  ]);

  const prevData = await prevRes.json();
  const tickerData = await tickerRes.json();

  const result = prevData.results?.[0];

  return {
    symbol,
    name: tickerData.results?.name || getCompanyName(symbol),
    currentPrice: result?.c || 0,
    previousClose: result?.o || 0,
    open: result?.o || 0,
    high: result?.h || 0,
    low: result?.l || 0,
    volume: result?.v || 0,
    marketCap: tickerData.results?.market_cap || 0,
    week52High: tickerData.results?.week52_high || 0,
    week52Low: tickerData.results?.week52_low || 0,
    peRatio: tickerData.results?.pe_ratio || 0,
    dividendYield: tickerData.results?.dividend_yield || 0,
  };
}

export async function fetchStockHistory(symbol, days = 30) {
  const to = new Date().toISOString().split("T")[0];
  const from = new Date(Date.now() - days * 24 * 60 * 60 * 1000)
    .toISOString()
    .split("T")[0];

  const res = await fetch(
    `${BASE_URL}/aggs/ticker/${symbol}/range/1/day/${from}/${to}?apiKey=${process.env.POLYGON_API_KEY}`,
  );

  const data = await res.json();

  return (
    data.results?.map((item) => ({
      time: new Date(item.t).toLocaleDateString(),
      open: item.o,
      high: item.h,
      low: item.l,
      close: item.c,
      volume: item.v,
    })) || []
  );
}

function getCompanyName(symbol) {
  const companies = {
    AAPL: "Apple Inc.",
    GOOGL: "Alphabet Inc.",
    MSFT: "Microsoft Corporation",
    TSLA: "Tesla Inc.",
    AMZN: "Amazon.com Inc.",
    META: "Meta Platforms Inc.",
    NVDA: "NVIDIA Corporation",
    JPM: "JPMorgan Chase & Co.",
    V: "Visa Inc.",
    JNJ: "Johnson & Johnson",
  };
  return companies[symbol] || symbol;
}
