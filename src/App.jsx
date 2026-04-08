import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Topnav from './components/Topnav';
import Dashboard from './pages/Dashboard';
import MarketExplorer from './pages/MarketExplorer';
import Wallet from './pages/Wallet';
import Trade from './pages/Trade';
import Settings from './pages/Settings';
import Support from './pages/Support';
import History from './pages/History';

function App() {
  const [tickerData, setTickerData] = useState([]);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    // Fetch live market data for the footer ticker
    const fetchTicker = async () => {
      try {
        const res = await fetch('https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=10&page=1&sparkline=false');
        if (res.ok) {
          const data = await res.json();
          setTickerData(data);
        }
      } catch (e) {
        console.error("CoinGecko rate limit or error", e);
      }
    };
    fetchTicker();
    
    // Refresh ticker every 60 seconds
    const interval = setInterval(fetchTicker, 60000);
    return () => clearInterval(interval);
  }, []);

  return (
    <Router>
      <Sidebar isOpen={isMobileMenuOpen} onClose={() => setIsMobileMenuOpen(false)} />
      <main className="flex-1 lg:ml-64 min-h-screen flex flex-col transition-all">
        <Topnav onOpenMenu={() => setIsMobileMenuOpen(true)} />
        
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/market" element={<MarketExplorer />} />
          {/* Mapping Wallet and Assets to Wallet for simplicity as they share a design conceptually */}
          <Route path="/wallet" element={<Wallet />} />
          <Route path="/assets" element={<Wallet />} />
          <Route path="/trade" element={<Trade />} />
          <Route path="/history" element={<History />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="/support" element={<Support />} />
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
        
        {/* Dynamic Asset Ticker Footer */}
        <footer className="mt-auto h-12 shrink-0 bg-surface-container-lowest border-t border-outline-variant/10 relative overflow-hidden">
          <div className="absolute inset-0 flex items-center px-8">
            <div className="flex w-max items-center space-x-8 animate-marquee whitespace-nowrap">
              {tickerData.length > 0 ? (
                tickerData.map((coin) => (
                  <div key={coin.id} className="flex items-center space-x-2 shrink-0">
                    <span className="text-[10px] font-bold text-on-surface-variant uppercase">{coin.symbol}/USD</span>
                    <span className="text-[10px] tabular-nums font-medium">${coin.current_price.toLocaleString()}</span>
                    <span className={`text-[10px] ${coin.price_change_percentage_24h >= 0 ? 'text-secondary' : 'text-tertiary'}`}>
                      {coin.price_change_percentage_24h >= 0 ? '+' : ''}{coin.price_change_percentage_24h?.toFixed(2)}%
                    </span>
                  </div>
                ))
              ) : (
                <div className="text-[10px] font-bold text-on-surface-variant uppercase">Fetching Live Market Quotes...</div>
              )}
              
              {/* Duplicate for seamless scrolling illusion */}
              {tickerData.length > 0 && tickerData.map((coin) => (
                  <div key={`${coin.id}-dup`} className="flex items-center space-x-2 shrink-0">
                    <span className="text-[10px] font-bold text-on-surface-variant uppercase">{coin.symbol}/USD</span>
                    <span className="text-[10px] tabular-nums font-medium">${coin.current_price.toLocaleString()}</span>
                    <span className={`text-[10px] ${coin.price_change_percentage_24h >= 0 ? 'text-secondary' : 'text-tertiary'}`}>
                      {coin.price_change_percentage_24h >= 0 ? '+' : ''}{coin.price_change_percentage_24h?.toFixed(2)}%
                    </span>
                  </div>
              ))}
            </div>
          </div>
        </footer>
      </main>

      {/* FAB (Contextual) */}
      <button className="fixed bottom-16 lg:bottom-8 right-4 lg:right-8 w-14 h-14 signature-glow text-on-primary-container rounded-full shadow-2xl flex items-center justify-center hover:scale-110 active:scale-95 transition-all z-50">
        <span className="material-symbols-outlined text-3xl">add</span>
      </button>
    </Router>
  );
}

export default App;
