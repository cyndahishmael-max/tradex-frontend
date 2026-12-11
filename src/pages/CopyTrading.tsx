import { useState } from 'react';
import { Users, Copy, Star, Check } from 'lucide-react';

const TRADERS = [
  { id: 1, name: 'Alex Mwangi', strategy: 'Scalping EUR/USD', roi: 145.2, winRate: 82, copiers: 1240, rating: 4.9 },
  { id: 2, name: 'Sarah Jenkins', strategy: 'Swing Trading Gold', roi: 89.5, winRate: 75, copiers: 850, rating: 4.7 },
  { id: 3, name: 'David Chen', strategy: 'Crypto Momentum', roi: 210.8, winRate: 68, copiers: 2100, rating: 4.8 },
  { id: 4, name: 'Fatima Ali', strategy: 'Conservative Forex', roi: 45.0, winRate: 91, copiers: 3400, rating: 5.0 },
];

export default function CopyTrading() {
  const [copiedId, setCopiedId] = useState<number | null>(null);

  function handleCopy(id: number) {
    setCopiedId(id);
    // In a real app, this would send an API request
    setTimeout(() => {
        alert(`You are now copying ${TRADERS.find(t => t.id === id)?.name}!`);
        setCopiedId(null);
    }, 1000);
  }

  return (
    <div className="max-w-6xl mx-auto p-6">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold text-white">Copy Trading</h1>
          <p className="text-gray-400 mt-1">Automatically copy the strategies of top-performing traders.</p>
        </div>
        <div className="bg-[#151a21] border border-[#262f3b] rounded-lg p-4 text-right">
          <p className="text-xs text-gray-400">Total Copied</p>
          <p className="text-xl font-bold text-white">$4,500.00</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {TRADERS.map(trader => (
          <div key={trader.id} className="bg-[#151a21] border border-[#262f3b] rounded-xl p-5 hover:border-gray-600 transition">
            <div className="flex justify-between items-start mb-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-gradient-to-br from-[#ffde02] to-orange-500 rounded-full flex items-center justify-center text-black font-bold text-lg">
                  {trader.name.split(' ').map(n => n[0]).join('')}
                </div>
                <div>
                  <h3 className="text-white font-bold flex items-center gap-1">{trader.name} <Star size={14} className="text-[#ffde02] fill-[#ffde02]" /> {trader.rating}</h3>
                  <p className="text-xs text-gray-400">{trader.strategy}</p>
                </div>
              </div>
            </div>
            
            <div className="grid grid-cols-3 gap-2 mb-4 text-center">
              <div className="bg-[#0b0e11] p-2 rounded-lg">
                <p className="text-[10px] text-gray-500 uppercase">ROI</p>
                <p className="text-sm font-bold text-[#16c784]">+{trader.roi}%</p>
              </div>
              <div className="bg-[#0b0e11] p-2 rounded-lg">
                <p className="text-[10px] text-gray-500 uppercase">Win Rate</p>
                <p className="text-sm font-bold text-white">{trader.winRate}%</p>
              </div>
              <div className="bg-[#0b0e11] p-2 rounded-lg">
                <p className="text-[10px] text-gray-500 uppercase">Copiers</p>
                <p className="text-sm font-bold text-white flex items-center justify-center gap-1"><Users size={12} /> {trader.copiers}</p>
              </div>
            </div>

            <button 
              onClick={() => handleCopy(trader.id)} 
              disabled={copiedId === trader.id}
              className={`w-full py-2 rounded-lg text-sm font-bold flex items-center justify-center gap-2 transition ${
                copiedId === trader.id 
                ? 'bg-[#16c784] text-white cursor-not-allowed' 
                : 'bg-[#ffde02] text-black hover:brightness-95'
              }`}
            >
              {copiedId === trader.id ? (
                <>
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div> Copying...
                </>
              ) : (
                <>
                  <Copy size={14} /> Copy Trader
                </>
              )}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}