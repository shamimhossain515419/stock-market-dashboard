import { fetchStockList } from '@/lib/polygon';
import { NextResponse } from 'next/server';

export async function GET() {
  try {
    const stocks = await fetchStockList();
    return NextResponse.json(stocks);
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to fetch stocks' },
      { status: 500 }
    );
  }
}