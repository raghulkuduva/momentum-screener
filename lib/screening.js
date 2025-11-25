import YahooFinance from 'yahoo-finance2';

const yahooFinance = new YahooFinance();

/**
 * Calculate Exponential Moving Average
 */
function calculateEMA(prices, period) {
    if (prices.length < period) return null;

    const multiplier = 2 / (period + 1);
    let ema = prices.slice(0, period).reduce((sum, p) => sum + p, 0) / period;

    for (let i = period; i < prices.length; i++) {
        ema = (prices[i] - ema) * multiplier + ema;
    }

    return ema;
}

/**
 * Calculate percentage of green days in the last N days
 */
function calculateGreenDaysPercent(historicalData, days) {
    const recentData = historicalData.slice(-days);
    const greenDays = recentData.filter(day => {
        const open = day.open || day.close;
        return day.close > open;
    }).length;

    return (greenDays / recentData.length) * 100;
}

/**
 * Calculate return over a period
 */
function calculateReturn(currentPrice, pastPrice) {
    if (!pastPrice || pastPrice === 0) return 0;
    return ((currentPrice - pastPrice) / pastPrice) * 100;
}

/**
 * Fetch 2 years of historical data for a stock
 */
export async function fetchStockData(symbol) {
    try {
        const endDate = new Date();
        const startDate = new Date();
        startDate.setFullYear(startDate.getFullYear() - 2);

        const result = await yahooFinance.historical(symbol, {
            period1: startDate,
            period2: endDate,
            interval: '1d'
        });

        return result;
    } catch (error) {
        console.error(`Error fetching data for ${symbol}:`, error.message);
        return null;
    }
}

/**
 * Apply momentum screening logic
 */
export function applyMomentumFilter(symbol, historicalData) {
    if (!historicalData || historicalData.length < 252) { // At least 1 year of data
        console.log(`${symbol}: Insufficient data (${historicalData?.length || 0} days)`);
        return null;
    }

    const closePrices = historicalData.map(d => d.close);
    const currentPrice = closePrices[closePrices.length - 1];

    // Calculate EMAs
    const ema100 = calculateEMA(closePrices, 100);
    const ema200 = calculateEMA(closePrices, 200);

    // A. Trend Alignment Check
    const trendAligned = currentPrice >= ema100 && ema100 >= ema200;

    // B. Proximity to 52-week high
    const last252Days = closePrices.slice(-252); // ~1 year
    const yearHigh = Math.max(...last252Days);
    const within25PctHigh = currentPrice >= (yearHigh * 0.75);

    // C. Green Days Percentage (last 6 months = ~126 trading days)
    const last126Days = Math.min(126, historicalData.length);
    const upDaysPct = calculateGreenDaysPercent(historicalData, last126Days);
    const consistentGreenDays = upDaysPct > 40;

    // D. One Year Return
    const priceOneYearAgo = closePrices[Math.max(0, closePrices.length - 252)];
    const oneYearReturn = calculateReturn(currentPrice, priceOneYearAgo);
    const minYearlyPerformance = oneYearReturn >= 6.5;

    // Debug logging
    console.log(`${symbol}:`, {
        dataPoints: historicalData.length,
        currentPrice: currentPrice.toFixed(2),
        ema100: ema100?.toFixed(2),
        ema200: ema200?.toFixed(2),
        trendAligned,
        yearHigh: yearHigh.toFixed(2),
        within25PctHigh,
        upDaysPct: upDaysPct.toFixed(2),
        consistentGreenDays,
        oneYearReturn: oneYearReturn.toFixed(2),
        minYearlyPerformance
    });

    // Check if all filters pass
    const passesFilter = trendAligned && within25PctHigh && consistentGreenDays && minYearlyPerformance;

    if (!passesFilter) {
        return null;
    }

    // Calculate returns for ranking
    const price6MonthsAgo = closePrices[Math.max(0, closePrices.length - 126)];
    const price9MonthsAgo = closePrices[Math.max(0, closePrices.length - 189)];
    const price12MonthsAgo = priceOneYearAgo;

    const return6M = calculateReturn(currentPrice, price6MonthsAgo);
    const return9M = calculateReturn(currentPrice, price9MonthsAgo);
    const return12M = calculateReturn(currentPrice, price12MonthsAgo);

    return {
        symbol: symbol.replace('.NS', ''),
        currentPrice: currentPrice.toFixed(2),
        ema100: ema100.toFixed(2),
        ema200: ema200.toFixed(2),
        yearHigh: yearHigh.toFixed(2),
        upDaysPct: upDaysPct.toFixed(2),
        oneYearReturn: oneYearReturn.toFixed(2),
        return6M: return6M.toFixed(2),
        return9M: return9M.toFixed(2),
        return12M: return12M.toFixed(2),
        // Metrics for display
        trendAligned,
        within25PctHigh,
        consistentGreenDays,
        minYearlyPerformance
    };
}

/**
 * Rank stocks and calculate final score
 */
export function rankStocks(stocks) {
    // Sort by 6-month return
    const sorted6M = [...stocks].sort((a, b) => parseFloat(b.return6M) - parseFloat(a.return6M));
    sorted6M.forEach((stock, index) => {
        stock.rank6M = index + 1;
    });

    // Sort by 12-month return
    const sorted12M = [...stocks].sort((a, b) => parseFloat(b.return12M) - parseFloat(a.return12M));
    sorted12M.forEach((stock, index) => {
        stock.rank12M = index + 1;
    });

    // Calculate final score
    stocks.forEach(stock => {
        stock.finalScore = stock.rank6M + stock.rank12M;
    });

    // Sort by final score (lower is better)
    return stocks.sort((a, b) => a.finalScore - b.finalScore);
}
