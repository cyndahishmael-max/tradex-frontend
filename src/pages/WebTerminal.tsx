 import { useEffect, useRef, useState } from 'react';
import { createChart, ColorType, CrosshairMode } from 'lightweight-charts';
import { TrendingUp, TrendingDown, Search, Settings, Maximize2 } from 'lucide-react';

const generateData = () => {
  const data = [];
  let price = 1.0850;
  let time = Math.floor(new Date('2024-01-01').getTime() / 1000);
  for (let i = 0; i < 200; i++) {
    const open = price;
    const close = price + (Math.random() - 0.5) * 0.0020;
    const high = Math.max(open, close) + Math.random() * 0.0010;
    const low = Math.min(open, close) - Math.random() * 0.0010;
    data.push({ time: time + i * 86400, open, high, low, close });
    price = close;
  }
  return data;
};

const ASSETS = [
  { symbol: 'EUR/USD', price: 1.0854, change: 0.12 },
  { symbol: 'GBP/USD', price: 1.2640, change: -0.05 },
  { symbol: 'USD/JPY', price: 149.20, change: 0.34 },
  { symbol: 'XAU/USD', price: 2035.50, change: 1.20 },
  { symbol: 'BTC/USD', price: 43250.00, change: 2.50 },
  { symbol: 'ETH/USD', price: 2280.00, change: -1.10 },
];

export default function WebTerminal() {
  const chartContainerRef = useRef<HTMLDivElement>(null);
  const [selectedAsset, setSelectedAsset] = useState('EUR/USD');
  const [lotSize, setLotSize] = useState('0.01');
  const [sl, setSl] = useState('');
  const [tp, setTp] = useState('');

  useEffect(() => {
    if (!chartContainerRef.current) return;
    const container = chartContainerRef.current;
    container.innerHTML = '';
    const chart = createChart(container, {
      width: container.clientWidth,
      height: container.clientHeight,
      layout: { background: { type: ColorType.Solid, color: '#0b0e11' }, textColor: '#9ca3af' },
      grid: { vertLines: { color: '#1d242e' }, horzLines: { color: '#1d242e' } },
      crosshair: { mode: CrosshairMode.Normal },
      rightPriceScale: { borderColor: '#262f3b' },
      timeScale: { borderColor: '#262f3b' },
    });
    const candleSeries = chart.addCandlestickSeries({ upColor: '#16c784', downColor: '#ea3943', borderVisible: false, wickUpColor: '#16c784', wickDownColor: '#ea3943' });
    candleSeries.setData(generateData());
    chart.timeScale().fitContent();
    const handleResize = () => { chart.applyOptions({ width: container.clientWidth, height: container.clientHeight }); };
    window.addEventListener('resize', handleResize);
    return () => { window.removeEventListener('resize', handleResize); chart.remove(); };
  }, [selectedAsset]);

  return (
    <div className="flex flex-col h-full w-full bg-[#0b0e11]">
      <div className="h-12 flex items-center justify-between bg-[#151a21] border-b border-[#262f3b] px-4 shrink-0">
        <div className="flex items-center gap-4">
          <h2 className="text-lg font-bold text-white flex items-center gap-2">{selectedAsset} <span className="text-[#16c784] text-sm font-normal">1.0854</span></h2>
          <div className="flex gap-2 text-xs"><span className="bg-[#1d242e] px-2 py-1 rounded text-gray-400">Spread: 0.6</span><span className="bg-[#1d242e] px-2 py-1 rounded text-gray-400">Leverage: 1:2000</span></div>
        </div>
        <div className="flex items-center gap-2">
          <button className="p-2 text-gray-400 hover:text-white"><Search size={16} /></button>
          <button className="p-2 text-gray-400 hover:text-white"><Settings size={16} /></button>
          <button className="p-2 text-gray-400 hover:text-white"><Maximize2 size={16} /></button>
        </div>
      </div>
      <div className="flex flex-1 overflow-hidden">
        <div className="w-64 bg-[#151a21] border-r border-[#262f3b] flex flex-col shrink-0">
          <div className="p-3 border-b border-[#262f3b]">
            <div className="relative">
              <Search size={14} className="absolute left-2 top-1/2 -translate-y-1/2 text-gray-500" />
              <input type="text" placeholder="Search symbol..." className="w-full bg-[#0b0e11] border border-[#262f3b] rounded pl-7 pr-2 py-1.5 text-xs text-white focus:outline-none focus:border-[#ffde02]" />
            </div>
          </div>
          <div className="flex-1 overflow-y-auto">
            {ASSETS.map(asset => (
              <div key={asset.symbol} onClick={() => setSelectedAsset(asset.symbol)} className={`flex justify-between items-center p-3 border-b border-[#262f3b] cursor-pointer hover:bg-[#1d242e] ${selectedAsset === asset.symbol ? 'bg-[#ffde02]/10 border-l-2 border-l-[#ffde02]' : ''}`}>
                <div><p className="text-sm font-semibold text-white">{asset.symbol}</p><p className="text-[10px] text-gray-500">Forex</p></div>
                <div className="text-right">
                  <p className="text-sm font-mono text-white">{asset.price}</p>
                  <p className={`text-[10px] flex items-center justify-end gap-1 ${asset.change >= 0 ? 'text-[#16c784]' : 'text-[#ea3943]'}`}>{asset.change >= 0 ? <TrendingUp size={10} /> : <TrendingDown size={10} />}{Math.abs(asset.change)}%</p>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="flex-1 bg-[#0b0e11] relative flex flex-col min-h-0 p-2">
          <div ref={chartContainerRef} className="w-full h-[500px] bg-[#0b0e11] rounded-lg border border-[#262f3b]" />
        </div>
        <div className="w-72 bg-[#151a21] border-l border-[#262f3b] flex flex-col p-4 shrink-0">
          <h3 className="text-sm font-bold text-white mb-4">New Order</h3>
          <div className="space-y-3">
            <div>
              <label className="block text-[10px] text-gray-400 uppercase mb-1">Volume (Lots)</label>
              <div className="flex items-center bg-[#0b0e11] border border-[#262f3b] rounded">
                <button onClick={() => setLotSize(prev => (parseFloat(prev) - 0.01).toFixed(2))} className="px-3 py-2 text-gray-400 hover:text-white">-</button>
                <input type="text" value={lotSize} onChange={e => setLotSize(e.target.value)} className="flex-1 bg-transparent text-center text-white text-sm font-bold focus:outline-none" />
                <button onClick={() => setLotSize(prev => (parseFloat(prev) + 0.01).toFixed(2))} className="px-3 py-2 text-gray-400 hover:text-white">+</button>
              </div>
            </div>
            <div><label className="block text-[10px] text-gray-400 uppercase mb-1">Stop Loss</label><input type="number" value={sl} onChange={e => setSl(e.target.value)} placeholder="0.0000" className="w-full bg-[#0b0e11] border border-[#262f3b] rounded px-3 py-2 text-sm text-white focus:border-[#ffde02] focus:outline-none" /></div>
            <div><label className="block text-[10px] text-gray-400 uppercase mb-1">Take Profit</label><input type="number" value={tp} onChange={e => setTp(e.target.value)} placeholder="0.0000" className="w-full bg-[#0b0e11] border border-[#262f3b] rounded px-3 py-2 text-sm text-white focus:border-[#ffde02] focus:outline-none" /></div>
          </div>
          <div className="mt-6 space-y-2">
            <button className="w-full bg-[#ea3943] hover:brightness-110 text-white py-3 rounded-lg font-bold flex flex-col items-center transition"><span className="text-[10px] uppercase opacity-80">Sell</span><span className="text-lg font-mono">1.0852</span></button>
            <button className="w-full bg-[#16c784] hover:brightness-110 text-white py-3 rounded-lg font-bold flex flex-col items-center transition"><span className="text-[10px] uppercase opacity-80">Buy</span><span className="text-lg font-mono">1.0856</span></button>
          </div>
          <div className="mt-auto pt-4 border-t border-[#262f3b]"><p className="text-[10px] text-gray-500 text-center">Margin required: $5.42</p></div>
        </div>
      </div>
      <div className="h-48 bg-[#151a21] border-t border-[#262f3b] overflow-y-auto shrink-0">
        <div className="flex border-b border-[#262f3b] text-[10px] uppercase text-gray-400 font-semibold">
          <div className="px-4 py-2">Ticket</div><div className="px-4 py-2">Symbol</div><div className="px-4 py-2">Type</div><div className="px-4 py-2">Volume</div><div className="px-4 py-2">Open Price</div><div className="px-4 py-2">Current</div><div className="px-4 py-2">SL</div><div className="px-4 py-2">TP</div><div className="px-4 py-2 text-right">Profit</div>
        </div>
        <div className="text-xs text-gray-300">
          <div className="flex border-b border-[#262f3b]/50 hover:bg-[#1d242e]">
            <div className="px-4 py-2 text-gray-500">#27194830</div><div className="px-4 py-2 font-semibold text-white">EUR/USD</div><div className="px-4 py-2 text-[#16c784]">Buy</div><div className="px-4 py-2">0.01</div><div className="px-4 py-2">1.0845</div><div className="px-4 py-2">1.0854</div><div className="px-4 py-2 text-gray-500">-</div><div className="px-4 py-2 text-gray-500">-</div><div className="px-4 py-2 text-right text-[#16c784] font-bold">+$0.90</div>
          </div>
          <div className="flex border-b border-[#262f3b]/50 hover:bg-[#1d242e]">
            <div className="px-4 py-2 text-gray-500">#27194831</div><div className="px-4 py-2 font-semibold text-white">XAU/USD</div><div className="px-4 py-2 text-[#ea3943]">Sell</div><div className="px-4 py-2">0.02</div><div className="px-4 py-2">2040.00</div><div className="px-4 py-2">2035.50</div><div className="px-4 py-2">2050.00</div><div className="px-4 py-2">2020.00</div><div className="px-4 py-2 text-right text-[#16c784] font-bold">+$9.00</div>
          </div>
        </div>
      </div>
    </div>
  );
}