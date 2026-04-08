import { Link } from 'react-router-dom';

export default function Topnav({ onOpenMenu }) {
  return (
    <header className="fixed top-0 right-0 left-0 lg:left-64 z-30 flex justify-between items-center px-4 lg:px-8 bg-[#0b1326]/80 backdrop-blur-xl h-16 border-b border-[#424754]/15 shadow-xl shadow-[#060e20]/40">
      <div className="flex items-center w-full lg:w-1/3 gap-3">
        <button onClick={onOpenMenu} className="lg:hidden material-symbols-outlined text-primary hover:bg-white/10 p-1 rounded-lg">menu</button>
        <div className="relative w-full max-w-md focus-within:ring-1 focus-within:ring-[#adc6ff] rounded-full transition-all hidden sm:block">
          <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant">search</span>
          <input className="w-full bg-surface-container-low border-none rounded-full py-2 pl-10 pr-4 text-sm text-on-surface focus:ring-0 placeholder:text-outline" placeholder="Search markets, assets..." type="text"/>
        </div>
        <button className="sm:hidden material-symbols-outlined text-on-surface-variant p-2">search</button>
      </div>
      <div className="flex items-center space-x-2 sm:space-x-4">
        <button className="material-symbols-outlined text-[#adc6ff] hover:text-[#dae2fd] hover:bg-[#222a3d]/50 rounded-full p-2 transition-all">notifications</button>
        <div className="h-8 w-[1px] bg-outline-variant/30 hidden sm:block"></div>
        <Link to="/settings" className="flex items-center space-x-3 hover:opacity-80 transition-opacity">
          <img alt="User Profile Avatar" className="w-8 h-8 rounded-full border border-primary/20" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDiVuahk73XXdlCPjJni7YsBuCbygAGg_JkBlXGuuQGT4TmXgIRibF6nDfwiekwd_gSlKod_6DfV7E0mrgffzVDpwQuAodg6uv4hC_YXHfNLYhEWaNQyssRNtk352LERLarG9rQuoJ9h7NDB1xgtISklBxZXVm3i6OK92inUmQlfFChO0XUQiRuDiQHgFmy-FKNjjQlq3U3FjpqRXhR6DojwUmrFQPN7R-6uiUc9SaMVKQtEXFSb5nxowPQr1ZMoPZzWXPQGz_32_A"/>
          <div className="flex flex-col hidden sm:flex">
            <span className="text-xs font-bold text-on-surface">Alex Sovereign</span>
            <span className="text-[10px] text-on-surface-variant uppercase tracking-tighter">Gold Tier</span>
          </div>
        </Link>
      </div>
    </header>
  );
}
