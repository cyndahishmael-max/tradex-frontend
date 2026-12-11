import { useState } from 'react';
import { User, TrendingUp, Copy, Star, ArrowUpRight, ArrowDownRight, Shield, Search } from 'lucide-react';

const TRADERS = [
  { id: 1, name: 'Alex Crypto King', roi: 145.2, winRate: 78, copiers: 1240, profit: 45200, risk: 'Medium', avatar: 'AK' },
  { id: 2, name: 'Sarah Forex Pro', roi: 89.5, winRate: 82, copiers: 890, profit: 28100, risk: 'Low', avatar: 'SF' },
  { id: 3, name: 'Michael Scalper', roi: 210.8, winRate: 65, copiers: 2100, profit: 67500, risk: 'High', avatar: 'MS' },
  { id: 4, name: 'Elena Swing Trader', roi: 112.4, winRate: 71, copiers: 560, profit: 19800, risk: 'Low', avatar: 'ES' },
  { id: 5, name: 'David Day Trader', roi: 178.9, winRate: 74, copiers: 1500, profit: 52300, risk: 'Medium', avatar: 'DD' },
  { id: 6, name: 'Nina Gold Master', roi: 95.1, winRate: 85, copiers: 720, profit: 31200, risk: 'Low', avatar: 'NG' },
];

export default function CopyTrading() {
  const [search, setSearch] = useState('');
  const [copiedIds, setCopiedIds] = useState<number[]>([]);

  const filteredTraders = TRADERS.filter(t => t.name.toLowerCase().includes(search.toLowerCase()));

  function handleCopy(id: number) {
    if (copiedIds.includes(id)) {
      setCopiedIds(copiedIds.filter(i => i !== id));
    } else {
      setCopiedIds([...copiedIds, id]);
    }
  }

  return (
    <div className="max-w-7xl mx-auto p-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white flex items-center gap-2">
            <Copy size={24} className="text-[#ffde02]" /> Copy Trading
          </h1>
          <p className="text-sm text-gray-400 mt-1">Automatically copy the strategies of top-performing traders.</p>
        </div>
        <div className="relative w-full md:w-72">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
          <input 
            type="text" 
            value={search} 
            onChange={(e) => setSearch(e.target.value)} 
            placeholder="Search traders..." 
            className="w-full bg-[#151a21] border border-[#262f3b] rounded-lg pl-9 pr-3 py-2 text-sm text-white focus:border-[#ffde02] focus:outline-none"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredTraders.map(trader => {
          const isCopying = copiedIds.includes(trader.id);
          const isPositive = trader.roi > 0;
          
          return (
            <div key={trader.id} className="bg-[#151a21] border border-[#262f3b] rounded-xl p-5 hover:border-[#ffde02]/50 transition">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-[#ffde02]/10 flex items-center justify-center text-[#ffde02] font-bold text-sm">
                    {trader.avatar}
                  </div>
                  <div>
                    <h3 className="text-white font-semibold text-sm">{trader.name}</h3>
                    <div className="flex items-center gap-1 text-xs text-gray-400">
                      <Shield size={10} className="text-[#16c784]" /> {trader.risk} Risk
                    </div>
                  </div>
                </div>
                <button 
                  onClick={() => handleCopy(trader.id)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition ${
                    isCopying ? 'bg-[#16c784] text-white' : 'bg-[#262f3b] text-white hover:bg-[#323d4f]'
                  }`}
                >
                  {isCopying ? 'Copying' : 'Copy'}
                </button>
              </div>

              <div className="grid grid-cols-3 gap-2 mb-4">
                <div className="bg-[#0b0e11] rounded-lg p-2">
                  <p className="text-[10px] text-gray-400 uppercase">ROI (30d)</p>
                  <p className={`text-sm font-bold flex items-center gap-1 ${isPositive ? 'text-[#16c784]' : 'text-[#ea3943]'}`}>
                    {isPositive ? <ArrowUpRight size={12} /> : <ArrowDownRight size={12} />}
                    {trader.roi}%
                  </p>
                </div>
                <div className="bg-[#0b0e11] rounded-lg p-2">
                  <p className="text-[10px] text-gray-400 uppercase">Win Rate</p>
                  <p className="text-sm font-bold text-white">{trader.winRate}%</p>
                </div>
                <div className="bg-[#0b0e11] rounded-lg p-2">
                  <p className="text-[10px] text-gray-400 uppercase">Copiers</p>
                  <p className="text-sm font-bold text-white flex items-center gap-1">
                    <User size={10} /> {trader.copiers}
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between pt-3 border-t border-[#262f3b]">
                <div className="flex items-center gap-1 text-xs text-gray-400">
                  <Star size={12} className="text-[#ffde02] fill-[#ffde02]" />
                  <span>Top Rated</span>
                </div>
                <div className="text-xs text-gray-400">
                  Total Profit: <span className="text-[#16c784] font-bold">${trader.profit.toLocaleString()}</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}