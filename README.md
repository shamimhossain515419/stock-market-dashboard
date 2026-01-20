📈 Stock Market Dashboard - README
https://img.shields.io/badge/Next.js-14.0.0-black
https://img.shields.io/badge/React-18.2.0-blue
https://img.shields.io/badge/TypeScript-5.2.0-blue
https://img.shields.io/badge/Polygon.io-API-green

A modern, real-time stock market dashboard built with Next.js 14 and Polygon.io API. Features interactive charts, company details, and real-time stock data.

🚀 Live Demo
Demo Link Coming Soon

✨ Features
🏠 Home Page
📊 Company list with real-time prices

📈 Interactive cards showing price changes

📱 Fully responsive design

🔄 Real-time data updates

🏢 Company Detail Page
📉 Interactive candlestick charts (30-day history)

📊 Key financial metrics table

📈 Volume charts

🎨 Beautiful UI with Tailwind CSS

🔧 Technical Features
⚡ Next.js 14 with App Router

🎯 TypeScript for type safety

🔒 Secure API key management

📡 Polygon.io API integration

🎨 Tailwind CSS for styling

📱 Fully responsive design

⚡ Fast performance with caching

📸 Screenshots
1. Home Page - Company List
https://./public/screenshots/home-page.png
Home page showing company list with real-time stock prices

2. Company Detail Page
https://./public/screenshots/company-detail.png
Interactive company detail page with charts and metrics

🛠️ Installation
Prerequisites
Node.js 18+

Polygon.io API key (Get it from polygon.io)

npm or yarn

Step 1: Clone the Repository
bash
git clone https://github.com/yourusername/stock-dashboard.git
cd stock-dashboard
Step 2: Install Dependencies
bash
npm install
# or
yarn install
Step 3: Environment Setup
Create a .env.local file in the root directory:

env
POLYGON_API_KEY=your_polygon_api_key_here
NEXT_PUBLIC_APP_URL=http://localhost:3000
Step 4: Run Development Server
bash
npm run dev
# or
yarn dev
Open http://localhost:3000 in your browser.

📁 Project Structure
text
stock-dashboard/
├── src/
│   ├── app/
│   │   ├── layout.tsx
│   │   ├── page.tsx              # Home page
│   │   ├── company/
│   │   │   └── [symbol]/
│   │   │       └── page.tsx      # Company detail page
│   │   └── api/
│   │       ├── stocks/
│   │       │   ├── route.ts      # Stock list API
│   │       │   └── [symbol]/
│   │       │       └── route.ts  # Single stock API
│   ├── components/
│   │   ├── StockChart.tsx        # Chart component
│   │   ├── CompanyCard.tsx       # Company card
│   │   ├── StockTable.tsx        # Data table
│   │   └── ui/
│   │       └── Spinner.tsx       # Loading spinner
│   ├── lib/
│   │   ├── polygon.ts            # Polygon API wrapper
│   │   └── fetcher.ts            # Fetch utilities
│   └── types/
│       └── index.ts              # TypeScript types
├── public/
│   ├── screenshots/              # Screenshot images
│   └── favicon.ico
├── package.json
├── tailwind.config.ts
├── tsconfig.json
└── README.md
🎯 API Integration
Polygon.io Setup
Sign up at polygon.io

Get your free API key

Add it to .env.local

Available Endpoints
GET /api/stocks - Get all stocks

GET /api/stocks/[symbol] - Get single stock with history

Example: GET /api/stocks/AAPL?history=true

📊 Data Features
Real-time Stock Data
Current price and changes

Daily high/low

Trading volume

Market cap

P/E ratio

Dividend yield

Chart Features
30-day price history

Candlestick charts

Volume charts

Interactive tooltips

Responsive design

🎨 Customization
Add New Companies
Edit src/lib/polygon.ts:

typescript
const symbols = ['AAPL', 'GOOGL', 'MSFT', 'TSLA', 'AMZN'];
// Add more symbols as needed
Change Styling
Modify tailwind.config.ts:

typescript
module.exports = {
  theme: {
    extend: {
      colors: {
        'stock-green': '#26a69a',
        'stock-red': '#ef5350',
      }
    }
  }
}
Chart Configuration
Edit src/components/StockChart.tsx:

typescript
const chartOptions = {
  // Customize chart colors and styles
  upColor: '#10b981',
  downColor: '#ef4444',
  // ... other options
};
