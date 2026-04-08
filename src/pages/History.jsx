import React from 'react';

export default function History() {
  const transactions = [
    { id: 'tx-81', type: 'Deposit', amount: '+ 0.50 BTC', usdValue: '+$34,500.00', date: '2026-04-07 14:32', status: 'Completed', logo: 'arrow_downward', color: 'text-secondary' },
    { id: 'tx-80', type: 'Trade', amount: '0.50 BTC -> 10 ETH', usdValue: '$34,500.00', date: '2026-04-06 09:15', status: 'Completed', logo: 'swap_horiz', color: 'text-primary' },
    { id: 'tx-79', type: 'Withdraw', amount: '- 2.0 ETH', usdValue: '-$6,900.00', date: '2026-04-04 18:45', status: 'Pending', logo: 'arrow_upward', color: 'text-tertiary' },
    { id: 'tx-78', type: 'Deposit', amount: '+ 10,000 USDT', usdValue: '+$10,000.00', date: '2026-04-01 10:00', status: 'Completed', logo: 'arrow_downward', color: 'text-secondary' },
    { id: 'tx-77', type: 'Reward', amount: '+ 150 ADA', usdValue: '+$75.00', date: '2026-03-28 00:00', status: 'Completed', logo: 'stars', color: 'text-yellow-400' },
  ];

  return (
    <div className="flex-1 overflow-x-hidden overflow-y-auto bg-surface-container relative pb-24 lg:pb-12 mt-15">
      <div className="max-w-6xl mx-auto p-4 lg:p-8 space-y-8">
        <header className="mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold tracking-tighter text-on-surface">Transaction History</h1>
            <p className="text-on-surface-variant font-medium mt-2">Track all your deposits, withdrawals, and trades.</p>
          </div>
          <div className="flex gap-2">
            <button className="px-4 py-2 bg-surface-container-high border border-outline-variant/10 text-on-surface rounded-lg font-bold text-sm hover:bg-surface-container-highest transition-colors flex items-center">
              <span className="material-symbols-outlined text-[18px] mr-2">filter_list</span> Filter
            </button>
            <button className="px-4 py-2 bg-surface-container-high border border-outline-variant/10 text-on-surface rounded-lg font-bold text-sm hover:bg-surface-container-highest transition-colors flex items-center">
              <span className="material-symbols-outlined text-[18px] mr-2">download</span> Export
            </button>
          </div>
        </header>

        <section className="bg-surface-container-low border border-outline-variant/10 rounded-2xl shadow-lg overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-surface-container-high border-b border-outline-variant/10">
                  <th className="px-6 py-4 text-xs tracking-wider uppercase font-bold text-on-surface-variant">Type</th>
                  <th className="px-6 py-4 text-xs tracking-wider uppercase font-bold text-on-surface-variant">Amount</th>
                  <th className="px-6 py-4 text-xs tracking-wider uppercase font-bold text-on-surface-variant">USD Value</th>
                  <th className="px-6 py-4 text-xs tracking-wider uppercase font-bold text-on-surface-variant">Date</th>
                  <th className="px-6 py-4 text-xs tracking-wider uppercase font-bold text-on-surface-variant text-right">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-outline-variant/5">
                {transactions.map((tx) => (
                  <tr key={tx.id} className="hover:bg-surface-container-highest/50 transition-colors group">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <div className={`w-8 h-8 rounded-full bg-surface-container-highest flex items-center justify-center mr-3 ${tx.color}`}>
                          <span className="material-symbols-outlined text-[18px]">{tx.logo}</span>
                        </div>
                        <span className="font-bold text-on-surface">{tx.type}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap font-medium text-on-surface">{tx.amount}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-on-surface-variant">{tx.usdValue}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-on-surface-variant tabular-nums">{tx.date}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-right">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold ${tx.status === 'Completed' ? 'bg-secondary/10 text-secondary' : 'bg-tertiary/10 text-tertiary'
                        }`}>
                        {tx.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {transactions.length === 0 && (
              <div className="p-12 text-center text-on-surface-variant">
                <span className="material-symbols-outlined text-4xl mb-3 opacity-50">history</span>
                <p>No transactions found.</p>
              </div>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}
