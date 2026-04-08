import React, { useState } from 'react';

export default function Wallet() {
  const [assetFilter, setAssetFilter] = useState('all'); // all, tokens, staking

  return (
    <div className="flex-1 pt-24 px-4 lg:px-8 pb-12 kinetic-glow min-h-screen">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Hero Stats & Allocation */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Portfolio Balance */}
          <div className="lg:col-span-8 bg-surface-container-low rounded-xl p-8 flex flex-col justify-between border border-outline-variant/10">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-on-surface-variant mb-2">Total Net Worth</p>
              <h2 className="text-6xl font-bold tabular-nums tracking-tight text-on-surface">$1,248,392.<span className="text-primary/60 text-4xl">45</span></h2>
              <div className="flex items-center gap-2 mt-4">
                <span className="flex items-center gap-1 text-secondary text-sm font-bold bg-secondary/10 px-2 py-0.5 rounded-sm tabular-nums">
                  <span className="material-symbols-outlined text-xs">trending_up</span>
                  +4.82%
                </span>
                <span className="text-on-surface-variant text-sm">vs last month</span>
              </div>
            </div>
            <div className="mt-12 grid grid-cols-2 sm:grid-cols-3 gap-6 sm:gap-8 border-t border-outline-variant/10 pt-6">
              <div>
                <p className="text-[10px] font-medium text-on-surface-variant uppercase tracking-wider mb-1">Available Cash</p>
                <p className="text-lg sm:text-xl font-bold tabular-nums text-on-surface">$42,910.00</p>
              </div>
              <div>
                <p className="text-[10px] font-medium text-on-surface-variant uppercase tracking-wider mb-1">Staked Assets</p>
                <p className="text-lg sm:text-xl font-bold tabular-nums text-on-surface">$890,200.12</p>
              </div>
              <div className="hidden sm:block">
                <p className="text-[10px] font-medium text-on-surface-variant uppercase tracking-wider mb-1">Pending Rewards</p>
                <p className="text-lg sm:text-xl font-bold tabular-nums text-secondary">+$1,402.50</p>
              </div>
            </div>
          </div>
          {/* Allocation Donut */}
          <div className="lg:col-span-4 bg-surface-container-high rounded-xl p-8 border border-outline-variant/10 relative overflow-hidden">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-on-surface-variant mb-6">Asset Allocation</p>
            <div className="flex items-center justify-center relative py-4">
              {/* Custom SVG Donut Chart */}
              <svg className="w-48 h-48 transform -rotate-90">
                <circle className="text-outline-variant" cx="96" cy="96" fill="transparent" r="80" stroke="currentColor" strokeWidth="12"></circle>
                <circle className="text-primary" cx="96" cy="96" fill="transparent" r="80" stroke="currentColor" strokeDasharray="502" strokeDashoffset="150" strokeWidth="12"></circle>
                <circle className="text-secondary" cx="96" cy="96" fill="transparent" r="80" stroke="currentColor" strokeDasharray="502" strokeDashoffset="400" strokeWidth="12"></circle>
                <circle className="text-tertiary" cx="96" cy="96" fill="transparent" r="80" stroke="currentColor" strokeDasharray="502" strokeDashoffset="470" strokeWidth="12"></circle>
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-xs font-medium text-on-surface-variant">Top Asset</span>
                <span className="text-2xl font-bold">ETH</span>
              </div>
            </div>
            <div className="mt-6 space-y-3">
              <div className="flex justify-between items-center text-xs">
                <div className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-primary"></div><span>Ethereum (ETH)</span></div>
                <span className="font-bold tabular-nums text-on-surface">65.2%</span>
              </div>
              <div className="flex justify-between items-center text-xs">
                <div className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-secondary"></div><span>Bitcoin (BTC)</span></div>
                <span className="font-bold tabular-nums text-on-surface">24.8%</span>
              </div>
              <div className="flex justify-between items-center text-xs">
                <div className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-tertiary"></div><span>Others</span></div>
                <span className="font-bold tabular-nums text-on-surface">10.0%</span>
              </div>
            </div>
          </div>
        </div>
        {/* Asset List */}
        <section className="bg-surface-container rounded-xl border border-outline-variant/10 overflow-hidden">
          <div className="p-6 border-b border-outline-variant/10 flex justify-between items-center">
            <h3 className="text-lg font-bold text-on-surface">Individual Holdings</h3>
            <div className="flex gap-2">
              <button onClick={() => setAssetFilter('all')} className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${assetFilter === 'all' ? 'bg-surface-variant text-primary border border-primary/20' : 'text-on-surface-variant hover:bg-surface-variant border border-transparent'}`}>All Assets</button>
              <button onClick={() => setAssetFilter('tokens')} className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${assetFilter === 'tokens' ? 'bg-surface-variant text-primary border border-primary/20' : 'text-on-surface-variant hover:bg-surface-variant border border-transparent'}`}>Tokens</button>
              <button onClick={() => setAssetFilter('staking')} className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${assetFilter === 'staking' ? 'bg-surface-variant text-primary border border-primary/20' : 'text-on-surface-variant hover:bg-surface-variant border border-transparent'}`}>Staking</button>
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-surface-container-lowest/50 text-[10px] uppercase tracking-widest text-on-surface-variant font-bold">
                  <th className="px-6 py-4">Asset</th>
                  <th className="px-6 py-4">Balance</th>
                  <th className="px-6 py-4">Market Price</th>
                  <th className="px-6 py-4">Total Value</th>
                  <th className="px-6 py-4">P/L Unrealized</th>
                  <th className="px-6 py-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-outline-variant/10">
                {(assetFilter === 'all' || assetFilter === 'tokens') && (
                  <tr className="hover:bg-surface-container-high/50 transition-colors group animate-fade-in">
                  <td className="px-6 py-5">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-surface-variant flex items-center justify-center text-primary font-bold">₿</div>
                      <div>
                        <p className="font-bold text-on-surface">Bitcoin</p>
                        <p className="text-xs text-on-surface-variant">BTC</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-5">
                    <p className="font-medium tabular-nums">4.24810 BTC</p>
                  </td>
                  <td className="px-6 py-5">
                    <p className="font-medium tabular-nums">$67,241.90</p>
                  </td>
                  <td className="px-6 py-5">
                    <p className="font-bold tabular-nums">$285,650.41</p>
                  </td>
                  <td className="px-6 py-5">
                    <p className="text-secondary font-bold tabular-nums">+$12,401.90</p>
                    <p className="text-[10px] text-secondary/70">+4.5%</p>
                  </td>
                  <td className="px-6 py-5 text-right">
                    <button className="material-symbols-outlined text-on-surface-variant hover:text-primary transition-colors">more_vert</button>
                  </td>
                  </tr>
                )}
                {(assetFilter === 'all' || assetFilter === 'staking') && (
                  <tr className="hover:bg-surface-container-high/50 transition-colors animate-fade-in">
                  <td className="px-6 py-5">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-surface-variant flex items-center justify-center text-primary font-bold">Ξ</div>
                      <div>
                        <p className="font-bold text-on-surface">Ethereum Stacked</p>
                        <p className="text-xs text-on-surface-variant">stETH</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-5">
                    <p className="font-medium tabular-nums">241.902 ETH</p>
                  </td>
                  <td className="px-6 py-5">
                    <p className="font-medium tabular-nums">$3,501.12</p>
                  </td>
                  <td className="px-6 py-5">
                    <p className="font-bold tabular-nums">$846,922.30</p>
                  </td>
                  <td className="px-6 py-5">
                    <p className="text-secondary font-bold tabular-nums">+$98,120.11</p>
                    <p className="text-[10px] text-secondary/70">+13.1%</p>
                  </td>
                  <td className="px-6 py-5 text-right">
                    <button className="material-symbols-outlined text-on-surface-variant hover:text-primary transition-colors">more_vert</button>
                  </td>
                  </tr>
                )}
                {(assetFilter === 'all' || assetFilter === 'tokens') && (
                  <tr className="hover:bg-surface-container-high/50 transition-colors animate-fade-in">
                  <td className="px-6 py-5">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-surface-variant flex items-center justify-center text-primary font-bold">◎</div>
                      <div>
                        <p className="font-bold text-on-surface">Solana</p>
                        <p className="text-xs text-on-surface-variant">SOL</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-5">
                    <p className="font-medium tabular-nums">512.45 SOL</p>
                  </td>
                  <td className="px-6 py-5">
                    <p className="font-medium tabular-nums">$142.10</p>
                  </td>
                  <td className="px-6 py-5">
                    <p className="font-bold tabular-nums">$72,819.14</p>
                  </td>
                  <td className="px-6 py-5">
                    <p className="text-tertiary font-bold tabular-nums">-$2,109.42</p>
                    <p className="text-[10px] text-tertiary/70">-2.8%</p>
                  </td>
                  <td className="px-6 py-5 text-right">
                    <button className="material-symbols-outlined text-on-surface-variant hover:text-primary transition-colors">more_vert</button>
                  </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>
        {/* Transaction History */}
        <section className="bg-surface-container rounded-xl border border-outline-variant/10 overflow-hidden">
          <div className="p-6 border-b border-outline-variant/10 flex justify-between items-center">
            <h3 className="text-lg font-bold text-on-surface">Transaction History</h3>
            <button className="text-sm font-bold text-primary hover:underline">View All History</button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-surface-container-lowest/50 text-[10px] uppercase tracking-widest text-on-surface-variant font-bold">
                  <th className="px-6 py-4">Type</th>
                  <th className="px-6 py-4">Description</th>
                  <th className="px-6 py-4">Amount</th>
                  <th className="px-6 py-4">Status</th>
                  <th className="px-6 py-4">Timestamp</th>
                  <th className="px-6 py-4 text-right">TxID</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-outline-variant/10 text-sm">
                <tr className="hover:bg-surface-container-high/50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2 text-secondary font-bold">
                      <span className="material-symbols-outlined text-lg">call_made</span>
                      <span>Trade</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-on-surface font-medium">Sell 0.5 BTC for USDC</td>
                  <td className="px-6 py-4 tabular-nums">$33,620.00</td>
                  <td className="px-6 py-4">
                    <span className="px-2 py-0.5 rounded-sm bg-secondary/10 text-secondary text-[10px] font-bold uppercase tracking-wider">Completed</span>
                  </td>
                  <td className="px-6 py-4 text-on-surface-variant tabular-nums">Oct 24, 2023 · 14:22</td>
                  <td className="px-6 py-4 text-right font-mono text-primary text-xs">0x4a2...9b1f</td>
                </tr>
                <tr className="hover:bg-surface-container-high/50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2 text-primary font-bold">
                      <span className="material-symbols-outlined text-lg">call_received</span>
                      <span>Deposit</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-on-surface font-medium">Incoming ETH Transfer</td>
                  <td className="px-6 py-4 tabular-nums">1.500 ETH</td>
                  <td className="px-6 py-4">
                    <span className="px-2 py-0.5 rounded-sm bg-secondary/10 text-secondary text-[10px] font-bold uppercase tracking-wider">Completed</span>
                  </td>
                  <td className="px-6 py-4 text-on-surface-variant tabular-nums">Oct 23, 2023 · 09:15</td>
                  <td className="px-6 py-4 text-right font-mono text-primary text-xs">0x7d1...4e8a</td>
                </tr>
                <tr className="hover:bg-surface-container-high/50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2 text-tertiary font-bold">
                      <span className="material-symbols-outlined text-lg">keyboard_double_arrow_right</span>
                      <span>Withdraw</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-on-surface font-medium">To Cold Storage</td>
                  <td className="px-6 py-4 tabular-nums">10,000 USDC</td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-on-surface-variant">
                      <div className="w-1.5 h-1.5 rounded-full bg-primary-container animate-pulse"></div>
                      Processing
                    </div>
                  </td>
                  <td className="px-6 py-4 text-on-surface-variant tabular-nums">Oct 23, 2023 · 08:02</td>
                  <td className="px-6 py-4 text-right font-mono text-primary text-xs">0xbc3...d221</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </div>
  );
}
