import React, { useState, useEffect } from 'react';

export default function Trade() {
  const [orderTab, setOrderTab] = useState('open-orders');
  const [tradeType, setTradeType] = useState('buy'); // 'buy' or 'sell'
  const [price, setPrice] = useState('0.00');
  const [amount, setAmount] = useState('');
  const [total, setTotal] = useState(0);
  const [marketStats, setMarketStats] = useState({ price: 0, change: 0, vol: 0 });

  useEffect(() => {
    // Fetch live trade pair data (BTC/USDT)
    const fetchPair = async () => {
      try {
        const res = await fetch('https://api.coingecko.com/api/v3/simple/price?ids=bitcoin&vs_currencies=usd&include_24hr_vol=true&include_24hr_change=true');
        if (res.ok) {
          const data = await res.json();
          const btc = data.bitcoin;
          setMarketStats({ price: btc.usd, change: btc.usd_24h_change, vol: btc.usd_24h_vol });
          setPrice(btc.usd.toString());
        }
      } catch (e) {
        console.error("Trade API Error", e);
        // Fallbacks
        setMarketStats({ price: 64284.50, change: 2.14, vol: 1200000000 });
        setPrice('64284.50');
      }
    };
    fetchPair();
    const interval = setInterval(fetchPair, 30000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const p = parseFloat(price.replace(/,/g, '')) || 0;
    const a = parseFloat(amount) || 0;
    setTotal(p * a);
  }, [price, amount]);

  return (
    <div className="flex-1 pt-24 px-4 lg:px-8 pb-12 min-h-screen">
      <div className="max-w-[1440px] mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
        <div className="col-span-1 lg:col-span-8 space-y-6 lg:space-y-8">
        <section className="bg-surface-container-low rounded-xl p-1 overflow-hidden relative border border-outline-variant/10 shadow-lg">
          <div className="p-5 flex justify-between items-center bg-surface-container/50 border-b border-outline-variant/5">
            <div className="flex items-center gap-4">
              <h2 className="text-lg font-bold tracking-tight">BTC/USDT <span className="text-on-surface-variant font-normal text-xs ml-2">Bitcoin / Tether</span></h2>
              <div className="flex items-center bg-surface-container-highest rounded-md p-0.5">
                <button className="px-3 py-1 text-[10px] font-bold bg-surface-variant rounded shadow-sm">1H</button>
                <button className="px-3 py-1 text-[10px] font-bold text-on-surface-variant hover:text-on-surface">4H</button>
                <button className="px-3 py-1 text-[10px] font-bold text-on-surface-variant hover:text-on-surface">1D</button>
                <button className="px-3 py-1 text-[10px] font-bold text-on-surface-variant hover:text-on-surface">1W</button>
              </div>
            </div>
            <div className="flex gap-4 text-xs tabular-nums items-center">
              {marketStats.change !== 0 && (
                <div className={`flex items-center gap-1 font-bold ${marketStats.change > 0 ? 'text-secondary' : 'text-tertiary'}`}>
                  {marketStats.change > 0 ? '+' : ''}{marketStats.change.toFixed(2)}%
                </div>
              )}
              <div className="flex flex-col"><span className="text-[9px] uppercase text-on-surface-variant">Live Price</span><span className="font-bold text-on-surface">${marketStats.price.toLocaleString()}</span></div>
              <div className="flex flex-col hidden sm:flex"><span className="text-[9px] uppercase text-on-surface-variant">Vol (24h)</span><span className="font-bold">${(marketStats.vol / 1e9).toFixed(2)}B</span></div>
            </div>
          </div>
          <div className="h-[480px] w-full relative bg-[#0b1326] p-6 flex items-end justify-between gap-1">
            <div className="flex-1 flex flex-col justify-end items-center group cursor-crosshair">
              <div className="w-[2px] h-12 bg-outline opacity-40"></div>
              <div className="w-2 h-20 bg-secondary rounded-sm shadow-[0_0_15px_rgba(78,222,163,0.2)]"></div>
              <div className="w-[2px] h-8 bg-outline opacity-40"></div>
            </div>
            <div className="flex-1 flex flex-col justify-end items-center">
              <div className="w-[2px] h-16 bg-outline opacity-40"></div>
              <div className="w-2 h-24 bg-secondary rounded-sm"></div>
              <div className="w-[2px] h-10 bg-outline opacity-40"></div>
            </div>
            <div className="flex-1 flex flex-col justify-end items-center">
              <div className="w-[2px] h-8 bg-outline opacity-40"></div>
              <div className="w-2 h-16 bg-tertiary-container rounded-sm shadow-[0_0_15px_rgba(255,84,81,0.2)]"></div>
              <div className="w-[2px] h-14 bg-outline opacity-40"></div>
            </div>
            <div className="flex-1 flex flex-col justify-end items-center"><div className="w-[2px] h-10 bg-outline opacity-20"></div><div className="w-2 h-32 bg-secondary rounded-sm"></div><div className="w-[2px] h-8 bg-outline opacity-20"></div></div>
            <div className="flex-1 flex flex-col justify-end items-center"><div className="w-[2px] h-20 bg-outline opacity-20"></div><div className="w-2 h-12 bg-tertiary-container rounded-sm"></div><div className="w-[2px] h-12 bg-outline opacity-20"></div></div>
            <div className="flex-1 flex flex-col justify-end items-center"><div className="w-[2px] h-14 bg-outline opacity-20"></div><div className="w-2 h-40 bg-secondary rounded-sm shadow-[0_0_20px_rgba(78,222,163,0.3)]"></div><div className="w-[2px] h-10 bg-outline opacity-20"></div></div>
            <div className="flex-1 flex flex-col justify-end items-center"><div className="w-[2px] h-12 bg-outline opacity-20"></div><div className="w-2 h-20 bg-secondary rounded-sm"></div><div className="w-[2px] h-8 bg-outline opacity-20"></div></div>
            <div className="flex-1 flex flex-col justify-end items-center"><div className="w-[2px] h-16 bg-outline opacity-20"></div><div className="w-2 h-24 bg-secondary rounded-sm"></div><div className="w-[2px] h-10 bg-outline opacity-20"></div></div>
            <div className="flex-1 flex flex-col justify-end items-center"><div className="w-[2px] h-8 bg-outline opacity-20"></div><div className="w-2 h-16 bg-tertiary-container rounded-sm"></div><div className="w-[2px] h-14 bg-outline opacity-20"></div></div>
            <div className="flex-1 flex flex-col justify-end items-center"><div className="w-[2px] h-10 bg-outline opacity-20"></div><div className="w-2 h-32 bg-secondary rounded-sm"></div><div className="w-[2px] h-8 bg-outline opacity-20"></div></div>
            <div className="flex-1 flex flex-col justify-end items-center"><div className="w-[2px] h-20 bg-outline opacity-20"></div><div className="w-2 h-12 bg-tertiary-container rounded-sm"></div><div className="w-[2px] h-12 bg-outline opacity-20"></div></div>
            <div className="flex-1 flex flex-col justify-end items-center"><div className="w-[2px] h-14 bg-outline opacity-20"></div><div className="w-2 h-40 bg-secondary rounded-sm"></div><div className="w-[2px] h-10 bg-outline opacity-20"></div></div>
            <div className="absolute inset-0 pointer-events-none flex flex-col justify-between p-6 opacity-5">
              <div className="border-t border-on-surface w-full"></div>
              <div className="border-t border-on-surface w-full"></div>
              <div className="border-t border-on-surface w-full"></div>
              <div className="border-t border-on-surface w-full"></div>
            </div>
          </div>
        </section>
        <section className="bg-surface-container-low rounded-xl overflow-hidden border border-outline-variant/10 shadow-lg">
          <div className="flex border-b border-outline-variant/10 px-4">
            <button 
              onClick={() => setOrderTab('open-orders')}
              className={`px-6 py-4 text-xs font-bold uppercase tracking-widest border-b-2 transition-colors ${orderTab === 'open-orders' ? 'border-primary text-primary' : 'border-transparent text-on-surface-variant hover:text-on-surface'}`}>
              Open Orders (2)
            </button>
            <button 
              onClick={() => setOrderTab('history')}
              className={`px-6 py-4 text-xs font-bold uppercase tracking-widest border-b-2 transition-colors ${orderTab === 'history' ? 'border-primary text-primary' : 'border-transparent text-on-surface-variant hover:text-on-surface'}`}>
              Trade History
            </button>
            <button 
              onClick={() => setOrderTab('funds')}
              className={`px-6 py-4 text-xs font-bold uppercase tracking-widest border-b-2 transition-colors ${orderTab === 'funds' ? 'border-primary text-primary' : 'border-transparent text-on-surface-variant hover:text-on-surface'}`}>
              Funds
            </button>
          </div>
          <div className="p-0">
            {orderTab === 'open-orders' && (
            <table className="w-full text-left text-xs tabular-nums">
              <thead>
                <tr className="text-[10px] uppercase tracking-wider text-on-surface-variant/60 border-b border-outline-variant/5">
                  <th className="px-6 py-4 font-bold">Time</th>
                  <th className="px-6 py-4 font-bold">Pair</th>
                  <th className="px-6 py-4 font-bold">Side</th>
                  <th className="px-6 py-4 font-bold">Price</th>
                  <th className="px-6 py-4 font-bold">Amount</th>
                  <th className="px-6 py-4 font-bold">Filled</th>
                  <th className="px-6 py-4 font-bold text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-outline-variant/5">
                <tr className="hover:bg-surface-container transition-colors">
                  <td className="px-6 py-4 text-on-surface-variant">14:23:12</td>
                  <td className="px-6 py-4 font-bold">BTC/USDT</td>
                  <td className="px-6 py-4 text-secondary font-bold">BUY</td>
                  <td className="px-6 py-4">64,120.00</td>
                  <td className="px-6 py-4">0.150000</td>
                  <td className="px-6 py-4">0%</td>
                  <td className="px-6 py-4 text-right">
                    <button className="text-tertiary hover:underline font-bold">Cancel</button>
                  </td>
                </tr>
                <tr className="hover:bg-surface-container transition-colors">
                  <td className="px-6 py-4 text-on-surface-variant">12:10:45</td>
                  <td className="px-6 py-4 font-bold">BTC/USDT</td>
                  <td className="px-6 py-4 text-tertiary-container font-bold">SELL</td>
                  <td className="px-6 py-4">65,500.00</td>
                  <td className="px-6 py-4">0.050000</td>
                  <td className="px-6 py-4">12%</td>
                  <td className="px-6 py-4 text-right">
                    <button className="text-tertiary hover:underline font-bold">Cancel</button>
                  </td>
                </tr>
              </tbody>
            </table>
            )}
            {orderTab === 'history' && (
              <div className="p-8 text-center text-on-surface-variant text-sm">No recent trades in your history.</div>
            )}
            {orderTab === 'funds' && (
              <div className="p-8 text-center text-on-surface-variant text-sm">Balances are updated locally.</div>
            )}
          </div>
        </section>
      </div>
      <aside className="col-span-1 lg:col-span-4 space-y-6 lg:space-y-8">
        <section className="bg-surface-container rounded-xl border border-outline-variant/15 shadow-2xl sticky top-24">
          <div className="flex p-2 gap-2">
            <button 
              onClick={() => setTradeType('buy')}
              className={`flex-1 py-3 text-xs font-bold uppercase tracking-widest rounded-lg transition-all ${tradeType === 'buy' ? 'bg-secondary text-on-secondary shadow-inner' : 'text-on-surface-variant hover:bg-surface-container-high'}`}>
              Buy
            </button>
            <button 
              onClick={() => setTradeType('sell')}
              className={`flex-1 py-3 text-xs font-bold uppercase tracking-widest rounded-lg transition-all ${tradeType === 'sell' ? 'bg-tertiary text-on-secondary shadow-inner' : 'text-on-surface-variant hover:bg-surface-container-high'}`}>
              Sell
            </button>
          </div>
          <div className="p-6 space-y-6">
            <div className="flex justify-between items-end">
              <span className="text-[10px] uppercase font-bold tracking-widest text-on-surface-variant">Limit Order</span>
              <span className="text-[10px] text-on-surface-variant">Available: <span className="text-on-surface font-bold tabular-nums">12,450.00 USDT</span></span>
            </div>
            <div className="space-y-2">
              <label className="text-[10px] uppercase font-bold tracking-widest text-on-surface-variant ml-1">Price (USDT)</label>
              <div className="relative group">
                <input 
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                  className="w-full bg-transparent border border-outline-variant/20 rounded-xl py-4 px-4 text-lg font-bold tabular-nums focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/30 transition-all" 
                  type="text" 
                />
                <div className="absolute right-4 top-1/2 -translate-y-1/2 flex flex-col gap-1 opacity-40 group-focus-within:opacity-100">
                  <button onClick={() => setPrice((parseFloat(price.replace(/,/g, '')) + 10).toString())} className="material-symbols-outlined text-xs cursor-pointer hover:text-primary">expand_less</button>
                  <button onClick={() => setPrice((parseFloat(price.replace(/,/g, '')) - 10).toString())} className="material-symbols-outlined text-xs cursor-pointer hover:text-primary">expand_more</button>
                </div>
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-[10px] uppercase font-bold tracking-widest text-on-surface-variant ml-1">Amount (BTC)</label>
              <div className="relative">
                <input 
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  className="w-full bg-transparent border border-outline-variant/20 rounded-xl py-4 px-4 text-lg font-bold tabular-nums focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/30 transition-all" 
                  placeholder="0.00" 
                  type="number"
                  step="0.01"
                />
                <span className="absolute right-4 top-1/2 -translate-y-1/2 text-[10px] font-bold text-on-surface-variant">BTC</span>
              </div>
              <div className="flex justify-between pt-2">
                <button onClick={() => setAmount(((12450 * 0.25) / parseFloat(price.replace(/,/g, ''))).toFixed(4))} className="w-12 h-6 border border-outline-variant/20 rounded-full text-[9px] font-bold hover:bg-surface-variant transition-colors">25%</button>
                <button onClick={() => setAmount(((12450 * 0.50) / parseFloat(price.replace(/,/g, ''))).toFixed(4))} className="w-12 h-6 border border-outline-variant/20 rounded-full text-[9px] font-bold hover:bg-surface-variant transition-colors">50%</button>
                <button onClick={() => setAmount(((12450 * 0.75) / parseFloat(price.replace(/,/g, ''))).toFixed(4))} className="w-12 h-6 border border-outline-variant/20 rounded-full text-[9px] font-bold hover:bg-surface-variant transition-colors">75%</button>
                <button onClick={() => setAmount(((12450 * 1.00) / parseFloat(price.replace(/,/g, ''))).toFixed(4))} className="w-12 h-6 border border-outline-variant/20 rounded-full text-[9px] font-bold hover:bg-surface-variant transition-colors">100%</button>
              </div>
            </div>
            <div className="bg-surface-container-lowest/50 rounded-xl p-4 space-y-2 border border-outline-variant/5">
              <div className="flex justify-between text-[10px]">
                <span className="text-on-surface-variant uppercase font-bold tracking-tight">Total</span>
                <span className="text-on-surface font-bold tabular-nums">{(total || 0).toLocaleString()} USDT</span>
              </div>
              <div className="flex justify-between text-[10px]">
                <span className="text-on-surface-variant uppercase font-bold tracking-tight">Fee (0.1%)</span>
                <span className="text-on-surface font-bold tabular-nums">{((total || 0) * 0.001).toLocaleString()} USDT</span>
              </div>
            </div>
            <button className={`w-full py-4 text-on-primary-container rounded-xl font-extrabold tracking-tight text-sm shadow-lg hover:brightness-110 transition-all scale-98 active:opacity-80 ${tradeType === 'buy' ? 'bg-gradient-to-r from-primary to-primary-container shadow-primary-container/20' : 'bg-gradient-to-r from-tertiary to-[#d92c2c] shadow-tertiary/20'}`}>
              PLACE {tradeType.toUpperCase()} ORDER
            </button>
          </div>
        </section>
        <section className="bg-surface-container-low rounded-xl border border-outline-variant/10 p-5 space-y-4">
          <h3 className="text-[10px] uppercase font-bold tracking-widest text-on-surface-variant">Order Book</h3>
          <div className="space-y-1">
            {/* Dynamic Sell Orders (Red) generated around live price */}
            {[5, 4, 3].map((multiplier) => {
              const askPrice = marketStats.price * (1 + (multiplier * 0.0001));
              return (
                <div key={askPrice} onClick={() => setPrice(askPrice.toFixed(2))} className="flex justify-between text-[11px] tabular-nums text-tertiary-container group hover:bg-surface-container/50 p-1 rounded transition-colors relative overflow-hidden cursor-pointer">
                  <div className={`absolute inset-y-0 right-0 bg-tertiary-container/10 pointer-events-none w-[${multiplier * 15}%]`}></div>
                  <span className="relative z-10">{askPrice.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}</span>
                  <span className="relative z-10 text-on-surface-variant">{(multiplier * 0.42).toFixed(4)}</span>
                </div>
              )
            })}
            
            <div className="py-3 text-center border-y border-outline-variant/10 my-2">
              <span className={`text-lg font-extrabold tabular-nums ${marketStats.change >= 0 ? 'text-secondary' : 'text-tertiary'}`}>
                {marketStats.price ? marketStats.price.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2}) : '0.00'}
              </span>
              <span className="text-[9px] block text-on-surface-variant mt-1">MARKET PRICE</span>
            </div>

            {/* Dynamic Buy Orders (Green) generated around live price */}
            {[1, 2, 4].map((multiplier) => {
              const bidPrice = marketStats.price * (1 - (multiplier * 0.0001));
              return (
                <div key={bidPrice} onClick={() => setPrice(bidPrice.toFixed(2))} className="flex justify-between text-[11px] tabular-nums text-secondary group hover:bg-surface-container/50 p-1 rounded transition-colors relative overflow-hidden cursor-pointer">
                  <div className={`absolute inset-y-0 right-0 bg-secondary/10 pointer-events-none w-[${multiplier * 20}%]`}></div>
                  <span className="relative z-10">{bidPrice.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}</span>
                  <span className="relative z-10 text-on-surface-variant">{(multiplier * 1.15).toFixed(4)}</span>
                </div>
              )
            })}
          </div>
        </section>
      </aside>
      </div>
    </div>
  );
}
