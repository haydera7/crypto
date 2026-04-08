import React from 'react';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

export default function Dashboard() {
  // Dummy historical portfolio data for the realistic chart
  const portfolioData = [
    { name: 'Jan', value: 85000 },
    { name: 'Feb', value: 92000 },
    { name: 'Mar', value: 88500 },
    { name: 'Apr', value: 105400 },
    { name: 'May', value: 112000 },
    { name: 'Jun', value: 108000 },
    { name: 'Jul', value: 115200 },
    { name: 'Aug', value: 124560.85 }
  ];

  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-surface-container-high border border-outline-variant/20 p-3 rounded-lg shadow-xl">
          <p className="text-on-surface-variant text-xs mb-1 font-bold">{payload[0].payload.name}</p>
          <p className="text-primary font-bold tabular-nums">${payload[0].value.toLocaleString()}</p>
        </div>
      );
    }
    return null;
  };

  return (
    <section className="mt-16 p-4 lg:p-8 flex-1 min-w-0">
      <div className="max-w-[1440px] mx-auto w-full space-y-6 lg:space-y-8">
      {/* Portfolio Overview Hero */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 min-w-0">
        <div className="col-span-12 lg:col-span-8 flex flex-col justify-between p-6 lg:p-8 rounded-xl bg-surface-container-low relative overflow-hidden min-w-0">
          <div className="relative z-10">
            <p className="text-xs lg:text-sm font-medium text-on-surface-variant uppercase tracking-widest mb-2">Total Portfolio Balance</p>
            <h2 className="text-4xl lg:text-5xl font-extrabold tracking-tight tabular-nums text-on-surface">$124,560.85</h2>
            <div className="mt-4 flex items-center space-x-3">
              <span className="px-2 py-1 bg-secondary/10 text-secondary text-xs font-bold rounded-sm flex items-center">
                <span className="material-symbols-outlined text-xs mr-1">trending_up</span> +12.4%
              </span>
              <span className="text-xs text-on-surface-variant">vs last month</span>
            </div>
          </div>
          {/* Chart Proxy */}
          <div className="mt-8 h-48 w-full relative z-10 ml-[-20px] min-w-0">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={portfolioData}>
                <defs>
                  <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#adc6ff" stopOpacity={0.4}/>
                    <stop offset="95%" stopColor="#adc6ff" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <Tooltip content={<CustomTooltip />} cursor={{ stroke: '#adc6ff', strokeWidth: 1, strokeDasharray: '4 4' }} />
                <Area 
                  type="monotone" 
                  dataKey="value" 
                  stroke="#adc6ff" 
                  strokeWidth={3}
                  fillOpacity={1} 
                  fill="url(#colorValue)" 
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
          {/* Decorative Radial Glow */}
          <div className="absolute -top-24 -right-24 w-64 h-64 bg-primary/10 rounded-full blur-[100px] pointer-events-none"></div>
        </div>
        {/* Side Stats */}
        <div className="col-span-1 lg:col-span-4 flex flex-col gap-6 lg:gap-8">
          <div className="p-6 rounded-xl bg-surface-container-high border-l-4 border-secondary/50">
            <p className="text-xs font-bold text-on-surface-variant uppercase tracking-widest mb-1">Total Profit/Loss</p>
            <div className="flex items-end justify-between">
              <h3 className="text-2xl font-bold tabular-nums text-secondary">+$18,240.12</h3>
              <span className="text-[10px] text-on-surface-variant tabular-nums mb-1">ALL TIME</span>
            </div>
          </div>
          <div className="p-6 rounded-xl bg-surface-container-high border-l-4 border-tertiary-container/50">
            <p className="text-xs font-bold text-on-surface-variant uppercase tracking-widest mb-1">Daily Gain</p>
            <div className="flex items-end justify-between">
              <h3 className="text-2xl font-bold tabular-nums text-tertiary-fixed-dim">-$450.20</h3>
              <span className="text-[10px] text-on-surface-variant tabular-nums mb-1">24H CHANGE</span>
            </div>
          </div>
          <div className="p-6 rounded-xl glass-panel relative group cursor-pointer overflow-hidden">
            <div className="flex justify-between items-center mb-4">
              <p className="text-xs font-bold text-primary uppercase tracking-widest">Active Stake</p>
              <span className="material-symbols-outlined text-primary scale-90">arrow_forward_ios</span>
            </div>
            <h3 className="text-2xl font-bold tabular-nums">4.20 ETH</h3>
            <p className="text-[10px] text-on-surface-variant mt-1 uppercase">Staked in Sovereign Pool #04</p>
          </div>
        </div>
      </div>
      {/* Market Bento Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Recently Traded */}
        <div className="col-span-1 lg:col-span-5 space-y-4">
          <div className="flex justify-between items-center px-1">
            <h3 className="text-lg font-bold text-on-surface">Recently Traded</h3>
            <button className="text-xs text-primary font-bold hover:underline">VIEW ALL</button>
          </div>
          <div className="space-y-3">
            {/* Trade Row 1 */}
            <div className="flex items-center justify-between p-4 rounded-xl bg-surface-container-low hover:bg-surface-container transition-all group">
              <div className="flex items-center">
                <div className="w-10 h-10 rounded-full bg-surface-container-highest flex items-center justify-center mr-4 text-primary">
                  <span className="material-symbols-outlined">currency_bitcoin</span>
                </div>
                <div>
                  <p className="text-sm font-bold">Bitcoin</p>
                  <p className="text-[10px] text-on-surface-variant uppercase">BTC/USD • 12:45 PM</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-sm font-bold tabular-nums">+0.0045 BTC</p>
                <p className="text-[10px] text-secondary font-bold uppercase">COMPLETED</p>
              </div>
            </div>
            {/* Trade Row 2 */}
            <div className="flex items-center justify-between p-4 rounded-xl bg-surface-container-low hover:bg-surface-container transition-all">
              <div className="flex items-center">
                <div className="w-10 h-10 rounded-full bg-surface-container-highest flex items-center justify-center mr-4 text-secondary">
                  <span className="material-symbols-outlined">shield</span>
                </div>
                <div>
                  <p className="text-sm font-bold">Solana</p>
                  <p className="text-[10px] text-on-surface-variant uppercase">SOL/USD • 09:12 AM</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-sm font-bold tabular-nums">-120.00 SOL</p>
                <p className="text-[10px] text-on-surface-variant font-bold uppercase">SWAP</p>
              </div>
            </div>
            {/* Trade Row 3 */}
            <div className="flex items-center justify-between p-4 rounded-xl bg-surface-container-low hover:bg-surface-container transition-all">
              <div className="flex items-center">
                <div className="w-10 h-10 rounded-full bg-surface-container-highest flex items-center justify-center mr-4 text-tertiary">
                  <span className="material-symbols-outlined">token</span>
                </div>
                <div>
                  <p className="text-sm font-bold">Ethereum</p>
                  <p className="text-[10px] text-on-surface-variant uppercase">ETH/USD • YESTERDAY</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-sm font-bold tabular-nums">+1.24 ETH</p>
                <p className="text-[10px] text-secondary font-bold uppercase">RECEIVED</p>
              </div>
            </div>
          </div>
        </div>
        {/* Featured Market */}
        <div className="col-span-1 lg:col-span-7 space-y-4">
          <div className="flex justify-between items-center px-1">
            <h3 className="text-lg font-bold text-on-surface">Featured Market</h3>
            <div className="flex bg-surface-container rounded-full p-1">
              <button className="px-3 py-1 text-[10px] font-bold bg-surface-container-highest text-primary rounded-full">TOP GAINERS</button>
              <button className="px-3 py-1 text-[10px] font-bold text-on-surface-variant hover:text-on-surface rounded-full">NEW</button>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Featured Card 1 */}
            <div className="p-5 lg:p-6 rounded-xl bg-surface-container-low border border-outline-variant/10 group cursor-pointer hover:border-primary/30 transition-all">
              <div className="flex justify-between items-start mb-6">
                <div className="flex items-center">
                  <img alt="Polkadot" className="w-10 h-10 rounded-full mr-3" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDhIh-zjpWcGsy4ikZ0FnbPds9qsU6XL9WH-Ch51DhzbDedOOXH7vohcqFXdGpvI-_wA4m0aRtAa1EjAVPaRFQHzB2MX6ZZooplWP34OvLR2eX0GwEUf_wuw1PuUCvO3IuoGA3FzVqOoRd_6x34X9mnLr8caNc3WIH7c84l0h0_ROgbRTTLAuxSXqjXqc2BNQJxT2Uhw1m2cjLc07yBlk39M9M_Gm_tOGiyCsbfzd4P9a9adHY3rOti7EH2ISKmYHpwEUnjSNTPwsk"/>
                  <div>
                    <h4 className="font-bold">Polkadot</h4>
                    <span className="text-[10px] text-on-surface-variant uppercase">DOT / USD</span>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-bold tabular-nums">$7.42</p>
                  <p className="text-[10px] text-secondary font-bold">+5.2%</p>
                </div>
              </div>
              <div className="h-12 w-full">
                <svg className="w-full h-full" viewBox="0 0 200 40">
                  <path d="M0,35 Q20,30 40,38 T80,20 T120,25 T160,10 T200,5" fill="none" stroke="#4edea3" strokeWidth="2"></path>
                </svg>
              </div>
            </div>
            {/* Featured Card 2 */}
            <div className="p-6 rounded-xl bg-surface-container-low border border-outline-variant/10 group cursor-pointer hover:border-primary/30 transition-all">
              <div className="flex justify-between items-start mb-6">
                <div className="flex items-center">
                  <img alt="Avalanche" className="w-10 h-10 rounded-full mr-3" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAZvPY1L27go7DZZKRjKtun7VE_nq1bsmLhg8Wok1uS_af1UvygJdQriFMqbxBlSzW9uKcbPO7CRf5XG--Kbaf72RAgTBKEz7dR-C5U2gDl0qpYFyHNUSyN-d_jD7_ck86n8m9qReFR3tXvqkCEbtzuC47iNc5gYjrPh7KcYMG6t4_fAv4hqAN-a2f5bueRsB7xZijbBh-lxn2usMmkpOfIe3mJsnVtl7j01n7nQ1mEHXZG3WXYJLuJTABAPezFyxLAy-pyk4NUlYU"/>
                  <div>
                    <h4 className="font-bold">Avalanche</h4>
                    <span className="text-[10px] text-on-surface-variant uppercase">AVAX / USD</span>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-bold tabular-nums">$32.18</p>
                  <p className="text-[10px] text-secondary font-bold">+8.9%</p>
                </div>
              </div>
              <div className="h-12 w-full">
                <svg className="w-full h-full" viewBox="0 0 200 40">
                  <path d="M0,38 Q30,35 60,39 T100,20 T140,15 T180,5 T200,8" fill="none" stroke="#4edea3" strokeWidth="2"></path>
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
      </div>
    </section>
  );
}
