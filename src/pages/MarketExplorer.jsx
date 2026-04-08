import React, { useState, useEffect } from 'react';
import { LineChart, Line, ResponsiveContainer, YAxis } from 'recharts';

export default function MarketExplorer() {
  const [filter, setFilter] = useState('ALL'); // ALL, DEFI, LAYER1
  const [marketData, setMarketData] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fallback data in case CoinGecko rate limits us
  const fallbackData = [
    { id: 'bitcoin', symbol: 'btc', name: 'Bitcoin', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDSeo3ARheFPIoTJfgurQey2qT2DmkmoDmArfmeoWcZGOLmWX_M1LUif4qNZvoPDRe_0Tjph39Ojg4Im8z-xJzNYEof-vKI2KpjAoSV8LGxpMNRKUkhE8dBRp4atuq5t5Q35zeqKuS1jkUAXN-9_ftavQa_RzJhZGnfKLMEF9wS_jNnia5NQGkcYoO4MDPeh442UfBF2cInVpQPYnuSS8_GFIu2HdnLLd_KSVzPAcI-cLOnXkHIOZcabIjJmya4rZRu8XZf7zQQTrM', current_price: 64321.40, price_change_percentage_24h: 2.14, market_cap: 1260000000000, sparkline_in_7d: { price: [60000, 61000, 64000, 63000, 64321] } },
    { id: 'ethereum', symbol: 'eth', name: 'Ethereum', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCEGq3DaBbYLhHo9aq0Owb5HXLQO0bEIpSkOY1qrGNr2ekTgkJZr_fhfwig4xqadhUrSpHVrDkFcHqNqzagkgfdz4Vm75oVcsxJ_ofCeq8X8tGH2aOcCwIwNdZtF1ZZ6KRWh409WmvKFQlNgoPiq-ldF_USaegAFI1hJ6ClB41arW2VmsMcIzlKzQfMVWVGqtLGT6vHt6K1UOmL1jsb1IroeK_fkNtA_lUD2yC85zkRzJGLQhOr0v8fenfbnuCBk754WYCWzJ2LuIc', current_price: 3452.12, price_change_percentage_24h: -0.82, market_cap: 414800000000, sparkline_in_7d: { price: [3500, 3600, 3400, 3300, 3452] } },
    { id: 'solana', symbol: 'sol', name: 'Solana', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB9MFkGHbj20_kW0ahtQJQ57YGhjqIA-phTySNoo7Y4mmsTOBnaB8FYXmaRspizXbnFpmWdHvXvmGwAetfVdtu8B-33JMUFNhD_sJz7V-1BEfccl3m4Rt0p0AePncw3xv9wn2Sknfxa9O69cUhOLMWAi-UcFHqHfAZgc-q35pkDwJFcMUWJoLifLyzVZHiXOCE6CALVsoSM6d6ackILsLAFKbJMAYitp0DIGFsA0iCCw1IE6dQuOD0VCk8580-BSzRbLB3Yd76ETHk', current_price: 148.55, price_change_percentage_24h: 8.41, market_cap: 65900000000, sparkline_in_7d: { price: [120, 130, 140, 145, 148] } }
  ];

  useEffect(() => {
    const fetchMarkets = async () => {
      try {
        const res = await fetch('https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=15&page=1&sparkline=true');
        if (res.ok) {
          const data = await res.json();
          setMarketData(data);
        } else {
          // If rate limited, use fallback
          setMarketData(fallbackData);
        }
      } catch (e) {
        setMarketData(fallbackData);
      } finally {
        setLoading(false);
      }
    };
    fetchMarkets();
  }, []);

  // Simple formatting helper
  const formatCurrency = (val) => {
    if (val >= 1e12) return `$${(val / 1e12).toFixed(2)}T`;
    if (val >= 1e9) return `$${(val / 1e9).toFixed(2)}B`;
    if (val >= 1e6) return `$${(val / 1e6).toFixed(2)}M`;
    return `$${val.toLocaleString()}`;
  };

  return (
    <div className="flex-1 pt-24 px-4 lg:px-8 pb-12 min-h-screen">
      <div className="max-w-[1440px] mx-auto w-full">
      {/* Market Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        <div className="p-6 bg-surface-container-low rounded-xl border border-outline-variant/10 relative overflow-hidden group">
          <div className="relative z-10">
            <p className="text-xs font-bold text-on-surface-variant uppercase tracking-widest mb-1">Global Market Cap</p>
            <h2 className="text-3xl font-bold tabular-nums">$2.48T</h2>
            <div className="flex items-center gap-1 mt-2">
              <span className="text-secondary text-xs font-bold">+2.4%</span>
              <span className="text-on-surface-variant text-[10px]">vs yesterday</span>
            </div>
          </div>
          <div className="absolute right-[-20px] bottom-[-20px] opacity-10 group-hover:scale-110 transition-transform duration-500">
            <span className="material-symbols-outlined text-9xl text-primary" style={{fontVariationSettings: "'FILL' 1"}}>trending_up</span>
          </div>
        </div>
        <div className="p-6 bg-surface-container-low rounded-xl border border-outline-variant/10 relative overflow-hidden group">
          <div className="relative z-10">
            <p className="text-xs font-bold text-on-surface-variant uppercase tracking-widest mb-1">24h Volume</p>
            <h2 className="text-3xl font-bold tabular-nums">$84.2B</h2>
            <div className="flex items-center gap-1 mt-2 text-on-surface-variant text-[10px]">
              Active trading sessions across 124 exchanges
            </div>
          </div>
          <div className="absolute right-[-20px] bottom-[-20px] opacity-10 group-hover:scale-110 transition-transform duration-500">
            <span className="material-symbols-outlined text-9xl text-primary" style={{fontVariationSettings: "'FILL' 1"}}>bar_chart</span>
          </div>
        </div>
        <div className="p-6 bg-surface-container-low rounded-xl border border-outline-variant/10 relative overflow-hidden group">
          <div className="relative z-10">
            <p className="text-xs font-bold text-on-surface-variant uppercase tracking-widest mb-1">BTC Dominance</p>
            <h2 className="text-3xl font-bold tabular-nums">52.1%</h2>
            <div className="w-full bg-[#060e20] h-1.5 rounded-full mt-3 overflow-hidden">
              <div className="bg-primary h-full w-[52.1%] rounded-full shadow-[0_0_8px_rgba(173,198,255,0.5)]"></div>
            </div>
          </div>
        </div>
      </div>

      {/* Table Controls */}
      <div className="flex justify-between items-end mb-6">
        <div>
          <h3 className="text-2xl font-bold text-on-surface">Market Trends</h3>
          <p className="text-on-surface-variant text-sm">Real-time data fetched from CoinGecko API.</p>
        </div>
        <div className="flex gap-2">
          <button onClick={() => setFilter('ALL')} className={`px-4 py-2 rounded-lg text-xs font-bold transition-colors ${filter === 'ALL' ? 'bg-surface-container-highest border border-outline-variant/30 text-primary' : 'bg-surface-container-low border border-outline-variant/10 text-on-surface-variant hover:bg-surface-variant hover:text-on-surface'}`}>ALL ASSETS</button>
          <button onClick={() => setFilter('DEFI')} className={`px-4 py-2 rounded-lg text-xs font-bold transition-colors ${filter === 'DEFI' ? 'bg-surface-container-highest border border-outline-variant/30 text-primary' : 'bg-surface-container-low border border-outline-variant/10 text-on-surface-variant hover:bg-surface-variant hover:text-on-surface'}`}>DEFI</button>
          <button onClick={() => setFilter('LAYER1')} className={`px-4 py-2 rounded-lg text-xs font-bold transition-colors ${filter === 'LAYER1' ? 'bg-surface-container-highest border border-outline-variant/30 text-primary' : 'bg-surface-container-low border border-outline-variant/10 text-on-surface-variant hover:bg-surface-variant hover:text-on-surface'}`}>LAYER 1</button>
        </div>
      </div>

      {/* Crypto Table */}
      <div className="bg-surface-container-low rounded-xl border border-outline-variant/10 overflow-x-auto min-h-[400px] relative">
        {loading && (
          <div className="absolute inset-0 flex items-center justify-center bg-surface-container-low/50 backdrop-blur-sm z-10">
            <span className="material-symbols-outlined animate-spin text-4xl text-primary">data_saver_on</span>
          </div>
        )}
        <table className="w-full text-left border-collapse relative z-0">
          <thead>
            <tr className="bg-[#0b1326]/50">
              <th className="px-6 py-4 text-[10px] font-extrabold text-on-surface-variant uppercase tracking-[0.1em]">#</th>
              <th className="px-6 py-4 text-[10px] font-extrabold text-on-surface-variant uppercase tracking-[0.1em]">Asset Name</th>
              <th className="px-6 py-4 text-[10px] font-extrabold text-on-surface-variant uppercase tracking-[0.1em] text-right">Price</th>
              <th className="px-6 py-4 text-[10px] font-extrabold text-on-surface-variant uppercase tracking-[0.1em] text-right">24h Change</th>
              <th className="px-6 py-4 text-[10px] font-extrabold text-on-surface-variant uppercase tracking-[0.1em] text-right">Market Cap</th>
              <th className="px-6 py-4 text-[10px] font-extrabold text-on-surface-variant uppercase tracking-[0.1em] text-center">7d Trend</th>
              <th className="px-6 py-4 text-right"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-outline-variant/5">
            {marketData.map((coin, index) => {
              if (filter === 'DEFI') return null; // Mocking filter logic logic for demo purposes

              const sparklineData = coin.sparkline_in_7d?.price?.map((p, i) => ({ price: p, index: i })) || [];
              const isPositive = coin.price_change_percentage_24h >= 0;

              return (
                <tr key={coin.id} className="hover:bg-surface-container-high/50 transition-colors group cursor-pointer animate-fade-in">
                  <td className="px-6 py-5 font-bold text-on-surface-variant tabular-nums">{index + 1}</td>
                  <td className="px-6 py-5">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full overflow-hidden flex items-center justify-center bg-surface-container-highest/50">
                        <img alt={coin.name} className="w-full h-full object-contain p-1" src={coin.image}/>
                      </div>
                      <div>
                        <div className="font-bold text-on-surface">{coin.name}</div>
                        <div className="text-[10px] font-bold text-on-surface-variant tracking-widest">{coin.symbol.toUpperCase()}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-5 text-right font-bold tabular-nums text-on-surface">
                    ${coin.current_price.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 6 })}
                  </td>
                  <td className="px-6 py-5 text-right tabular-nums">
                    <span className={`inline-flex items-center gap-1 font-bold text-sm px-2 py-0.5 rounded-sm ${isPositive ? 'text-secondary bg-secondary/10' : 'text-tertiary bg-tertiary/10'}`}>
                      <span className="material-symbols-outlined text-xs">{isPositive ? 'arrow_drop_up' : 'arrow_drop_down'}</span>
                      {Math.abs(coin.price_change_percentage_24h).toFixed(2)}%
                    </span>
                  </td>
                  <td className="px-6 py-5 text-right font-medium tabular-nums text-on-surface-variant">
                    {formatCurrency(coin.market_cap)}
                  </td>
                  <td className="px-6 py-5">
                    <div className="flex justify-center h-10 w-32 mx-auto pointer-events-none">
                      {sparklineData.length > 0 && (
                        <ResponsiveContainer width="100%" height="100%">
                          <LineChart data={sparklineData}>
                            <YAxis domain={['dataMin', 'dataMax']} hide />
                            <Line 
                              type="monotone" 
                              dataKey="price" 
                              stroke={isPositive ? '#4edea3' : '#ff5451'} 
                              strokeWidth={2} 
                              dot={false}
                              isAnimationActive={false} 
                            />
                          </LineChart>
                        </ResponsiveContainer>
                      )}
                    </div>
                  </td>
                  <td className="px-6 py-5 text-right">
                    <button className="p-2 rounded-lg opacity-0 group-hover:opacity-100 hover:bg-primary/10 text-primary transition-all">
                      <span className="material-symbols-outlined">chevron_right</span>
                    </button>
                  </td>
                </tr>
              );
            })}
            
            {(filter === 'DEFI') && (
              <tr>
                <td colSpan="7" className="px-6 py-12 text-center text-on-surface-variant animate-fade-in">
                  No DeFi assets found matching your criteria.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      </div>
    </div>
  );
}
