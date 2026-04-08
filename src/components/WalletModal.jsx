import React, { useState } from 'react';
import { Link } from 'react-router-dom';

export default function WalletModal({ isOpen, onClose }) {
  const [connecting, setConnecting] = useState(null);

  if (!isOpen) return null;

  const handleConnect = (walletId) => {
    setConnecting(walletId);
    // Simulate connection delay
    setTimeout(() => {
      setConnecting(null);
      onClose();
    }, 2000);
  };

  const wallets = [
    {
      id: 'metamask',
      name: 'MetaMask',
      icon: 'https://upload.wikimedia.org/wikipedia/commons/3/36/MetaMask_Fox.svg',
      tag: 'Popular',
      color: 'bg-[#f6851b]/10 group-hover:bg-[#f6851b]/20',
      border: 'group-hover:border-[#f6851b]/50'
    },
    {
      id: 'walletconnect',
      name: 'WalletConnect',
      icon: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCEGq3DaBbYLhHo9aq0Owb5HXLQO0bEIpSkOY1qrGNr2ekTgkJZr_fhfwig4xqadhUrSpHVrDkFcHqNqzagkgfdz4Vm75oVcsxJ_ofCeq8X8tGH2aOcCwIwNdZtF1ZZ6KRWh409WmvKFQlNgoPiq-ldF_USaegAFI1hJ6ClB41arW2VmsMcIzlKzQfMVWVGqtLGT6vHt6K1UOmL1jsb1IroeK_fkNtA_lUD2yC85zkRzJGLQhOr0v8fenfbnuCBk754WYCWzJ2LuIc',
      tag: '',
      color: 'bg-[#3b99fc]/10 group-hover:bg-[#3b99fc]/20',
      border: 'group-hover:border-[#3b99fc]/50'
    },
    {
      id: 'coinbase',
      name: 'Coinbase Wallet',
      iconUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBCiU698bW5QyNqD3wN550p8_vP-V78u31Gv3fW_hVZyP_1g8aE8W2I5i9lW6UoV38R6YqgBwNj2O1tA1nZbqT4n7L4M7A028tS520N_97C_K-YQ3aF_P_K5N5kG', // fallback image or just use generic
      materialIcon: 'account_balance_wallet',
      tag: '',
      color: 'bg-[#0052ff]/10 group-hover:bg-[#0052ff]/20',
      border: 'group-hover:border-[#0052ff]/50'
    },
    {
      id: 'phantom',
      name: 'Phantom',
      materialIcon: 'visibility',
      tag: 'Solana',
      color: 'bg-[#ab9ff2]/10 group-hover:bg-[#ab9ff2]/20',
      border: 'group-hover:border-[#ab9ff2]/50'
    }
  ];

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      {/* Heavy Blur Backdrop */}
      <div
        className="absolute inset-0 bg-[#060e20]/60 backdrop-blur-md animate-fade-in transition-all"
        onClick={onClose}
      />

      {/* Modal Container */}
      <div className="bg-[#0b1326]/90 backdrop-blur-2xl border border-outline-variant/30 rounded-[28px] max-w-md w-full shadow-[0_0_80px_rgba(173,198,255,0.05)] animate-slide-up relative overflow-hidden z-10">

        {/* Glow Effects */}
        <div className="absolute -top-32 -left-32 w-64 h-64 bg-primary/20 rounded-full blur-[100px] pointer-events-none"></div>
        <div className="absolute -bottom-32 -right-32 w-64 h-64 bg-secondary/10 rounded-full blur-[100px] pointer-events-none"></div>

        {/* Header */}
        <div className="p-8 pb-4 relative z-10 border-b border-outline-variant/10">
          <div className="flex justify-between items-start mb-4">
            <div className="flex bg-surface-container-highest p-3 rounded-2xl shadow-inner mb-4">
              <span className="material-symbols-outlined text-primary text-3xl" style={{ fontVariationSettings: "'FILL' 1" }}>
                account_balance_wallet
              </span>
            </div>
            <button
              onClick={onClose}
              className="w-8 h-8 flex items-center justify-center rounded-full bg-surface-container hover:bg-surface-container-high text-on-surface-variant hover:text-on-surface transition-colors"
            >
              <span className="material-symbols-outlined text-[20px]">close</span>
            </button>
          </div>
          <h2 className="text-2xl font-extrabold text-on-surface tracking-tight mb-1">Connect Wallet</h2>
          <p className="text-sm text-on-surface-variant font-medium">Link your wallet to access trading, staking, and your portfolio.</p>
        </div>

        {/* Wallet List */}
        <div className="p-6 space-y-3 relative z-10 max-h-[60vh] overflow-y-auto custom-scrollbar">
          {wallets.map((wallet) => {
            const isConnecting = connecting === wallet.id;

            return (
              <button
                key={wallet.id}
                onClick={() => handleConnect(wallet.id)}
                disabled={connecting !== null}
                className={`w-full flex items-center justify-between p-4 rounded-2xl border border-outline-variant/15 bg-surface-container-low hover:bg-surface-container transition-all duration-300 group ${wallet.border} ${connecting !== null && !isConnecting ? 'opacity-50 grayscale' : ''} ${isConnecting ? 'scale-[0.98] ring-2 ring-primary/50' : 'hover:-translate-y-1 hover:shadow-xl'}`}
              >
                <div className="flex items-center gap-4">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center p-2 transition-colors duration-300 ${wallet.color}`}>
                    {wallet.icon ? (
                      <img src={wallet.icon} alt={wallet.name} className="w-8 h-8 object-contain" />
                    ) : (
                      <span className="material-symbols-outlined text-on-surface text-2xl">
                        {wallet.materialIcon}
                      </span>
                    )}
                  </div>
                  <div className="flex flex-col items-start">
                    <span className="font-bold text-on-surface text-base">{wallet.name}</span>
                    {isConnecting ? (
                      <span className="text-[10px] text-primary font-bold tracking-widest uppercase animate-pulse">Connecting...</span>
                    ) : (
                      <span className="text-[10px] text-on-surface-variant font-medium tracking-wide">Connect to your {wallet.name}</span>
                    )}
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  {wallet.tag && !isConnecting && (
                    <span className="px-2 py-1 bg-surface-container-highest text-on-surface-variant text-[9px] font-extrabold uppercase tracking-widest rounded-md">
                      {wallet.tag}
                    </span>
                  )}
                  {isConnecting ? (
                    <span className="material-symbols-outlined text-primary animate-spin">progress_activity</span>
                  ) : (
                    <span className="material-symbols-outlined text-on-surface-variant opacity-0 group-hover:opacity-100 transition-all -translate-x-2 group-hover:translate-x-0">chevron_right</span>
                  )}
                </div>
              </button>
            );
          })}
        </div>

        {/* Footer */}
        <div className="px-8 py-5 bg-surface-container-lowest/50 border-t border-outline-variant/10 text-center relative z-10">
          <p className="text-[11px] text-on-surface-variant font-medium">
            New to Web3? <Link to="/support" onClick={onClose} className="text-primary font-bold hover:underline transition-colors">Learn about wallets</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
