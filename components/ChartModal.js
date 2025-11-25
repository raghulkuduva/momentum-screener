import { useEffect } from 'react';
import StockChart from './StockChart';
import styles from './LogicModal.module.css'; // Reusing modal styles

export default function ChartModal({ isOpen, onClose, symbol }) {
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

    if (!isOpen || !symbol) return null;

    return (
        <div className={styles.overlay} onClick={onClose}>
            <div className={styles.modal} onClick={e => e.stopPropagation()} style={{ height: '600px', maxWidth: '1000px' }}>
                <div className={styles.header}>
                    <h2 className={styles.title}>{symbol} Overview</h2>
                    <button className={styles.closeButton} onClick={onClose}>&times;</button>
                </div>

                <div className={styles.content} style={{ height: 'calc(100% - 70px)', padding: 0, overflow: 'hidden' }}>
                    <StockChart key={symbol} symbol={symbol} />
                </div>
            </div>
        </div>
    );
}
