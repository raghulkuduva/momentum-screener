import { NextResponse } from 'next/server';
import { getIndexStocks } from '@/lib/indices';
import { fetchStockData, applyMomentumFilter, rankStocks } from '@/lib/screening';

export async function POST(request) {
    try {
        const { indexKey, topN = 45 } = await request.json();

        if (!indexKey) {
            return NextResponse.json({ error: 'Index key is required' }, { status: 400 });
        }

        const stocks = getIndexStocks(indexKey);

        if (stocks.length === 0) {
            return NextResponse.json({ error: 'Invalid index key' }, { status: 400 });
        }

        console.log(`Screening ${stocks.length} stocks from ${indexKey}...`);

        // Fetch data for all stocks (with rate limiting consideration)
        const results = [];

        for (let i = 0; i < stocks.length; i++) {
            const symbol = stocks[i];
            console.log(`Fetching ${symbol} (${i + 1}/${stocks.length})...`);

            const historicalData = await fetchStockData(symbol);

            if (historicalData) {
                const filtered = applyMomentumFilter(symbol, historicalData);
                if (filtered) {
                    results.push(filtered);
                }
            }

            // Add a small delay to avoid rate limiting
            if (i < stocks.length - 1) {
                await new Promise(resolve => setTimeout(resolve, 500));
            }
        }

        console.log(`${results.length} stocks passed the filter`);

        // Rank the filtered stocks
        const rankedStocks = rankStocks(results);

        // Return top N stocks
        const topStocks = rankedStocks.slice(0, topN);

        return NextResponse.json({
            success: true,
            totalScanned: stocks.length,
            totalPassed: results.length,
            topStocks
        });

    } catch (error) {
        console.error('Screening error:', error);
        return NextResponse.json(
            { error: 'Failed to screen stocks', details: error.message },
            { status: 500 }
        );
    }
}
