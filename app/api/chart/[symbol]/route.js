import YahooFinance from 'yahoo-finance2';
import { NextResponse } from 'next/server';

const yahooFinance = new YahooFinance();

export async function GET(request, { params }) {
    const { symbol } = await params;

    if (!symbol) {
        return NextResponse.json({ error: 'Symbol is required' }, { status: 400 });
    }

    try {
        const { searchParams } = new URL(request.url);
        const range = searchParams.get('range') || '1y';

        // Calculate start date based on range
        const startDate = new Date();
        const endDate = new Date();

        switch (range) {
            case '1m':
                startDate.setMonth(startDate.getMonth() - 1);
                break;
            case '3m':
                startDate.setMonth(startDate.getMonth() - 3);
                break;
            case '6m':
                startDate.setMonth(startDate.getMonth() - 6);
                break;
            case '1y':
            default:
                startDate.setFullYear(startDate.getFullYear() - 1);
                break;
        }

        // Use chart method directly
        const queryOptions = {
            period1: startDate,
            period2: endDate,
            interval: '1d'
        };

        const result = await yahooFinance.chart(symbol + '.NS', queryOptions);

        if (!result || !result.quotes || result.quotes.length === 0) {
            return NextResponse.json({ error: 'No data found' }, { status: 404 });
        }

        // Format data for Recharts
        const chartData = result.quotes.map(quote => ({
            date: new Date(quote.date).toISOString().split('T')[0],
            price: quote.close,
            volume: quote.volume
        })).filter(item => item.price !== null);

        return NextResponse.json({
            symbol: symbol,
            data: chartData
        });

    } catch (error) {
        console.error(`Error fetching chart data for ${symbol}:`, error);
        return NextResponse.json({
            error: 'Failed to fetch chart data',
            details: error.message,
            stack: error.stack
        }, { status: 500 });
    }
}
