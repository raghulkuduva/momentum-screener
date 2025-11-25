'use client';

import { useState, useEffect, useRef } from 'react';
import { INDICES } from '@/lib/indices';
import styles from './IndexSelector.module.css';

export default function IndexSelector({ selectedIndex, onIndexChange, disabled }) {
    const [isOpen, setIsOpen] = useState(false);
    const [searchTerm, setSearchTerm] = useState('');
    const wrapperRef = useRef(null);

    // Close dropdown when clicking outside
    useEffect(() => {
        function handleClickOutside(event) {
            if (wrapperRef.current && !wrapperRef.current.contains(event.target)) {
                setIsOpen(false);
            }
        }
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    // Update search term when selectedIndex changes externally
    useEffect(() => {
        if (selectedIndex && INDICES[selectedIndex]) {
            setSearchTerm(INDICES[selectedIndex].name);
        } else if (!selectedIndex) {
            setSearchTerm('');
        }
    }, [selectedIndex]);

    const handleSelect = (key) => {
        onIndexChange(key);
        setSearchTerm(INDICES[key].name);
        setIsOpen(false);
    };

    const handleInputChange = (e) => {
        setSearchTerm(e.target.value);
        setIsOpen(true);
        if (e.target.value === '') {
            onIndexChange('');
        }
    };

    const handleInputFocus = () => {
        setIsOpen(true);
        // If we have a selection, clear the search term to allow fresh search? 
        // Or keep it? Let's keep it but select all text so user can easily type over.
    };

    // Filter indices based on search term
    const filteredGroups = [
        { label: 'Broad Market', keys: ['NIFTY_50', 'NIFTY_NEXT_50', 'NIFTY_MIDCAP_50', 'NIFTY_SMALLCAP_50'] },
        { label: 'Sectoral', keys: ['NIFTY_BANK', 'NIFTY_IT', 'NIFTY_PHARMA', 'NIFTY_AUTO', 'NIFTY_FMCG', 'NIFTY_METAL', 'NIFTY_ENERGY', 'NIFTY_REALTY', 'NIFTY_MEDIA', 'NIFTY_PSU_BANK'] },
        { label: 'Thematic', keys: ['NIFTY_INFRASTRUCTURE', 'NIFTY_CONSUMPTION'] }
    ].map(group => ({
        ...group,
        keys: group.keys.filter(key => {
            const index = INDICES[key];
            const search = searchTerm.toLowerCase();
            return index.name.toLowerCase().includes(search) ||
                index.description.toLowerCase().includes(search);
        })
    })).filter(group => group.keys.length > 0);

    return (
        <div className={styles.selectorContainer} ref={wrapperRef}>
            <label className={styles.label}>Select Index</label>
            <div className={styles.combobox}>
                <div className={styles.inputWrapper}>
                    <input
                        type="text"
                        value={searchTerm}
                        onChange={handleInputChange}
                        onFocus={handleInputFocus}
                        placeholder="Search indices..."
                        disabled={disabled}
                        className={styles.input}
                    />
                    <svg
                        className={`${styles.chevron} ${isOpen ? styles.open : ''}`}
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    >
                        <path d="m6 9 6 6 6-6" />
                    </svg>
                </div>

                {isOpen && !disabled && (
                    <div className={styles.dropdown}>
                        {filteredGroups.length > 0 ? (
                            filteredGroups.map(group => (
                                <div key={group.label}>
                                    <div className={styles.groupLabel}>{group.label}</div>
                                    {group.keys.map(key => {
                                        const index = INDICES[key];
                                        return (
                                            <div
                                                key={key}
                                                className={`${styles.option} ${selectedIndex === key ? styles.selected : ''}`}
                                                onClick={() => handleSelect(key)}
                                            >
                                                <span className={styles.optionName}>{index.name} ({index.stocks.length})</span>
                                                <span className={styles.optionDesc}>{index.description}</span>
                                            </div>
                                        );
                                    })}
                                </div>
                            ))
                        ) : (
                            <div className={styles.noResults}>No indices found</div>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
}
