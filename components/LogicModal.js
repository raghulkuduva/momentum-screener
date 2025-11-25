'use client';

import { useEffect } from 'react';
import styles from './LogicModal.module.css';

export default function LogicModal({ isOpen, onClose }) {
    // Prevent scrolling on body when modal is open
    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }
        return () => {
            document.body.style.overflow = 'unset';
        };
    }, [isOpen]);

    if (!isOpen) return null;

    return (
        <div className={styles.overlay} onClick={onClose}>
            <div className={styles.modal} onClick={e => e.stopPropagation()}>
                <div className={styles.header}>
                    <h2 className={styles.title}>Screener Logic</h2>
                    <button className={styles.closeButton} onClick={onClose}>&times;</button>
                </div>

                <div className={styles.content}>
                    <div className={styles.section}>
                        <h3 className={styles.sectionTitle}>1. Data Preparation</h3>
                        <ul className={styles.list}>
                            <li className={styles.listItem}>
                                <strong className="text-white">Scope:</strong> Analyzes the list of stocks from the selected stock universe/index.
                            </li>
                            <li className={styles.listItem}>
                                <strong className="text-white">History:</strong> Fetches the last 2 years of daily price data for each stock.
                            </li>
                        </ul>
                    </div>

                    <div className={styles.section}>
                        <h3 className={styles.sectionTitle}>2. The Core Filtering Logic</h3>
                        <p className="mb-4">A stock is rejected unless it meets <strong>ALL</strong> of the following four criteria simultaneously:</p>

                        <div className={styles.subSection}>
                            <span className={styles.subTitle}>A. Trend Alignment (Long-Term Uptrend)</span>
                            <p className="mb-2">Condition: <span className={styles.code}>Current Price {'>='} EMA 100 {'>='} EMA 200</span></p>
                            <p>Ensures the stock is in a confirmed, long-term uptrend, filtering out downtrending or chopping stocks.</p>
                        </div>

                        <div className={styles.subSection}>
                            <span className={styles.subTitle}>B. Proximity to Highs (Price Strength)</span>
                            <p className="mb-2">Condition: Current price must be within <strong>25%</strong> of the 52-week high.</p>
                            <p>Filters out "beaten down" stocks to focus on momentum plays near their peaks.</p>
                        </div>

                        <div className={styles.subSection}>
                            <span className={styles.subTitle}>C. Price Consistency (Green Days)</span>
                            <p className="mb-2">Condition: <span className={styles.code}>up_days_pct {'>'} 40%</span> in the last 6 months.</p>
                            <p>Demands consistent buying interest rather than just one or two lucky spikes.</p>
                        </div>

                        <div className={styles.subSection}>
                            <span className={styles.subTitle}>D. Minimum Yearly Performance</span>
                            <p className="mb-2">Condition: <span className={styles.code}>one_year_return {'>='} 6.5%</span></p>
                            <p>Ensures the stock has mathematically demonstrated positive growth over the last year.</p>
                        </div>
                    </div>

                    <div className={styles.section}>
                        <h3 className={styles.sectionTitle}>3. The Ranking Logic</h3>
                        <p className="mb-4">Stocks passing the filters are shortlisted and ranked to find the "Top 45":</p>
                        <ul className={styles.list}>
                            <li className={styles.listItem}>
                                <strong className="text-white">Calculate Returns:</strong> For 6 Months, 12 Months, and 9 Months.
                            </li>
                            <li className={styles.listItem}>
                                <strong className="text-white">Assign Ranks:</strong> Stocks are ranked against peers for 6-month and 12-month returns (1 is best).
                            </li>
                            <li className={styles.listItem}>
                                <strong className="text-white">Final Score:</strong> <span className={styles.code}>Rank_6M + Rank_12M + (0 * Rank_9M)</span>
                            </li>
                            <li className={styles.listItem}>
                                <strong className="text-white">Selection:</strong> Stocks with the lowest combined score (highest returns) are selected.
                            </li>
                        </ul>
                    </div>

                    <div className={styles.summary}>
                        <strong className="text-white block mb-2">Summary</strong>
                        The script looks for stocks that are already winning (trending up, near highs), have consistent buying pressure, and then picks the fastest movers among them based on a combination of half-yearly and yearly performance.
                    </div>
                </div>
            </div>
        </div>
    );
}
