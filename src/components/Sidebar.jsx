import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import WalletModal from './WalletModal';

export default function Sidebar({ isOpen, onClose }) {
  const [isWalletModalOpen, setIsWalletModalOpen] = useState(false);

  const linkBase = "flex items-center px-4 py-3 font-inter text-sm tracking-wide uppercase font-medium rounded-lg mx-2 transition-all duration-200";
  const linkNormal = `${linkBase} text-[#c2c6d6] hover:text-[#dae2fd] hover:bg-[#222a3d]`;
  const linkActive = `${linkBase} bg-[#2d3449] text-[#adc6ff] active:opacity-80`;

  return (
    <>
      {/* Mobile Backdrop */}
      <div 
        className={`fixed inset-0 bg-[#060e20]/80 z-40 backdrop-blur-sm transition-opacity lg:hidden ${isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`} 
        onClick={onClose}
      />
      <aside className={`fixed left-0 top-0 h-full flex flex-col w-64 border-r border-outline-variant/15 bg-[#0b1326] z-50 transition-transform duration-300 ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}`}>
      <div className="p-6">
        <h1 className="text-xl font-bold tracking-tighter text-[#dae2fd]">Sovereign Vault</h1>
        <p className="text-[10px] font-inter text-sm tracking-wide uppercase font-medium text-on-surface-variant mt-1">Verified Entity</p>
      </div>
      <nav className="flex-1 px-2 space-y-1 mt-4">
        <NavLink to="/" className={({isActive}) => isActive ? linkActive : linkNormal}>
          <span className="material-symbols-outlined mr-3">dashboard</span>
          Dashboard
        </NavLink>
        <NavLink to="/market" className={({isActive}) => isActive ? linkActive : linkNormal}>
          <span className="material-symbols-outlined mr-3">explore</span>
          Market Explorer
        </NavLink>
        <NavLink to="/wallet" className={({isActive}) => isActive ? linkActive : linkNormal}>
          <span className="material-symbols-outlined mr-3">account_balance_wallet</span>
          Wallet
        </NavLink>
        <NavLink to="/assets" className={({isActive}) => isActive ? linkActive : linkNormal}>
          <span className="material-symbols-outlined mr-3">toll</span>
          Assets
        </NavLink>
        <NavLink to="/trade" className={({isActive}) => isActive ? linkActive : linkNormal}>
          <span className="material-symbols-outlined mr-3">swap_horiz</span>
          Trade
        </NavLink>
        <NavLink to="/history" className={({isActive}) => isActive ? linkActive : linkNormal}>
          <span className="material-symbols-outlined mr-3">history</span>
          History
        </NavLink>
      </nav>
      <div className="px-4 py-6 border-t border-outline-variant/15">
        <button 
          onClick={() => setIsWalletModalOpen(true)}
          className="w-full py-3 signature-glow text-on-primary-container font-bold rounded-full text-sm mb-6 transition-transform active:scale-95"
        >
          Connect Wallet
        </button>
        <div className="space-y-1">
          <NavLink to="/settings" className={({isActive}) => isActive ? 'flex items-center px-4 py-2 text-[#dae2fd] text-sm font-medium uppercase tracking-wider' : 'flex items-center px-4 py-2 text-[#c2c6d6] hover:text-[#dae2fd] transition-colors text-sm font-medium uppercase tracking-wider'}>
            <span className="material-symbols-outlined mr-3 text-lg">settings</span>
            Settings
          </NavLink>
          <NavLink to="/support" className={({isActive}) => isActive ? 'flex items-center px-4 py-2 text-[#dae2fd] text-sm font-medium uppercase tracking-wider' : 'flex items-center px-4 py-2 text-[#c2c6d6] hover:text-[#dae2fd] transition-colors text-sm font-medium uppercase tracking-wider'}>
            <span className="material-symbols-outlined mr-3 text-lg">help</span>
            Support
          </NavLink>
        </div>
      </div>
      </aside>
      <WalletModal 
        isOpen={isWalletModalOpen} 
        onClose={() => setIsWalletModalOpen(false)} 
      />
    </>
  );
}
