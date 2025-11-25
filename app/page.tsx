'use client';

import { useState } from 'react';
import IndexSelector from '@/components/IndexSelector';
import ResultsTable from '@/components/ResultsTable';
import styles from './page.module.css';

import LogicModal from '@/components/LogicModal';

export default function Home() {
  const [selectedIndex, setSelectedIndex] = useState('');
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState(null);
  const [error, setError] = useState<string | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleScreen = async () => {
    if (!selectedIndex) {
      setError('Please select an index');
      return;
    }

    setLoading(true);
    setError(null);
    setResults(null);

    try {
      const response = await fetch('/api/screen', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ indexKey: selectedIndex, topN: 45 }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to screen stocks');
      }

      setResults(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.page}>
      <div className="container">
        <header className={styles.header}>
          <h1 className={styles.title}>
            <span className="gradient-text">Momentum</span> Stock Screener
          </h1>
          <p className={styles.subtitle}>
            Advanced NSE stock screening based on trend alignment, price strength, and momentum metrics
          </p>
          <button
            onClick={() => setIsModalOpen(true)}
            className={styles.logicLink}
          >
            View Screener Logic
          </button>
        </header>

        <div className={styles.controls}>
          <IndexSelector
            selectedIndex={selectedIndex}
            onIndexChange={setSelectedIndex}
            disabled={loading}
          />
          <button
            onClick={handleScreen}
            disabled={loading || !selectedIndex}
            className="btn btn-primary"
          >
            {loading ? 'Screening...' : 'Screen Stocks'}
          </button>
        </div>

        <LogicModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />

        {error && (
          <div className={styles.error}>
            <p>⚠️ {error}</p>
          </div>
        )}

        {selectedIndex && !loading && !results && !error && (
          <div className={styles.info}>
            <h3>Screening Criteria</h3>
            <ul>
              <li><strong>Trend Alignment:</strong> Price ≥ EMA 100 ≥ EMA 200</li>
              <li><strong>Price Strength:</strong> Within 25% of 52-week high</li>
              <li><strong>Consistency:</strong> &gt;40% green days in last 6 months</li>
              <li><strong>Performance:</strong> Minimum 6.5% yearly return</li>
            </ul>
            <p className={styles.infoNote}>
              Stocks are ranked by combined 6-month and 12-month returns. Top 45 displayed.
            </p>
          </div>
        )}

        {(results || loading) && (
          <div className={styles.results}>
            <ResultsTable results={results} loading={loading} />
          </div>
        )}
      </div>
    </div>
  );
}
