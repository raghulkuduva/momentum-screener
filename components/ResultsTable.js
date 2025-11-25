'use client';

import { useState } from 'react';
import styles from './ResultsTable.module.css';
import ChartModal from './ChartModal';

export default function ResultsTable({ results, loading }) {
    const [selectedStock, setSelectedStock] = useState(null);

    if (loading) {
        return (
            <div className={styles.loadingContainer}>
                <div className={styles.spinner}></div>
                <p className={styles.loadingText}>Screening stocks... This may take a few minutes.</p>
            </div>
        );
    }

    if (!results || results.topStocks.length === 0) {
        return (
            <div className={styles.emptyState}>
                <p>No stocks passed the momentum filter criteria.</p>
            </div>
        );
    }

    return (
        <div className={styles.resultsContainer}>
            <div className={styles.summary}>
                <div className={styles.stat}>
                    <span className={styles.statLabel}>Total Scanned</span>
                    <span className={styles.statValue}>{results.totalScanned}</span>
                </div>
                <div className={styles.stat}>
                    <span className={styles.statLabel}>Passed Filter</span>
                    <span className={styles.statValue}>{results.totalPassed}</span>
                </div>
                <div className={styles.stat}>
                    <span className={styles.statLabel}>Top Picks</span>
                    <span className={styles.statValue}>{results.topStocks.length}</span>
                </div>
            </div>

            <div className={styles.tableWrapper}>
                <table className={styles.table}>
                    <thead>
                        <tr>
                            <th>Rank</th>
                            <th>Symbol</th>
                            <th style={{ textAlign: 'right' }}>Price</th>
                            <th style={{ textAlign: 'right' }}>6M Return</th>
                            <th style={{ textAlign: 'right' }}>12M Return</th>
                            <th style={{ textAlign: 'right' }}>Final Score</th>
                            <th style={{ textAlign: 'right' }}>EMA 100</th>
                            <th style={{ textAlign: 'right' }}>EMA 200</th>
                            <th style={{ textAlign: 'right' }}>Green Days %</th>
                            <th style={{ textAlign: 'center' }}>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {results.topStocks.map((stock, index) => (
                            <tr key={stock.symbol} className={styles.row}>
                                <td>
                                    <span className={styles.rank}>#{index + 1}</span>
                                </td>
                                <td className={styles.symbol}>{stock.symbol}</td>
                                <td style={{ textAlign: 'right' }}>₹{stock.currentPrice}</td>
                                <td style={{ textAlign: 'right' }} className={styles.positive}>+{stock.return6M}%</td>
                                <td style={{ textAlign: 'right' }} className={styles.positive}>+{stock.return12M}%</td>
                                <td style={{ textAlign: 'right' }} className={styles.score}>{stock.finalScore}</td>
                                <td style={{ textAlign: 'right', color: 'var(--text-muted)' }}>₹{stock.ema100}</td>
                                <td style={{ textAlign: 'right', color: 'var(--text-muted)' }}>₹{stock.ema200}</td>
                                <td style={{ textAlign: 'right' }}>{stock.upDaysPct}%</td>
                                <td style={{ textAlign: 'center' }}>
                                    <button
                                        className={styles.chartButton}
                                        onClick={() => setSelectedStock(stock.symbol)}
                                    >
                                        View Chart
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            <ChartModal
                isOpen={!!selectedStock}
                symbol={selectedStock}
                onClose={() => setSelectedStock(null)}
            />
        </div>
    );
}
