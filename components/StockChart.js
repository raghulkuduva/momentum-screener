'use client';

import React, { useEffect, useRef, memo } from 'react';

function StockChart({ symbol }) {
    const container = useRef();

    useEffect(
        () => {
            if (!container.current) return;

            // Clear previous content
            container.current.innerHTML = '';

            const script = document.createElement("script");
            script.src = "https://s3.tradingview.com/external-embedding/embed-widget-mini-symbol-overview.js";
            script.type = "text/javascript";
            script.async = true;

            // Use createTextNode for more robust script content injection
            const widgetConfig = JSON.stringify({
                "symbol": `NSE:${symbol}`,
                "chartOnly": false,
                "dateRange": "12M",
                "noTimeScale": false,
                "colorTheme": "dark",
                "isTransparent": true,
                "locale": "en",
                "width": "100%",
                "autosize": true,
                "height": "100%"
            });

            script.appendChild(document.createTextNode(widgetConfig));

            // Create the widget container div that the script looks for
            const widgetDiv = document.createElement('div');
            widgetDiv.className = 'tradingview-widget-container__widget';

            container.current.appendChild(widgetDiv);
            container.current.appendChild(script);

            // Add copyright/branding as per user's code
            const copyrightDiv = document.createElement('div');
            copyrightDiv.className = 'tradingview-widget-copyright';
            copyrightDiv.innerHTML = `<a href="https://www.tradingview.com/symbols/NSE-${symbol}/" rel="noopener nofollow" target="_blank"><span class="blue-text">${symbol} stock price</span></a><span class="trademark"> by TradingView</span>`;
            container.current.appendChild(copyrightDiv);

        },
        [symbol]
    );

    return (
        <div className="tradingview-widget-container" ref={container} style={{ height: '100%', width: '100%' }}>
            {/* Content injected by useEffect */}
        </div>
    );
}

export default memo(StockChart);
