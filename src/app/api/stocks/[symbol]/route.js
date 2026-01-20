import { fetchStockDetail, fetchStockHistory } from '@/lib/polygon';
import { NextResponse } from 'next/server';

export async function GET(request, { params })  {
  try {
    const { searchParams } = new URL(request.url);
    const withHistory = searchParams.get('history') === 'true';
    const {symbol} = await params;
    const [detail, history] = await Promise.all([
      fetchStockDetail(symbol),
      withHistory ? fetchStockHistory(symbol) : Promise.resolve([])
    ]);
    return NextResponse.json({
      ...detail,
      history
    });
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to fetch stock data' },
      { status: 500 }
    );
  }
}