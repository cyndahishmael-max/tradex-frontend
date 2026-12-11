import { useEffect, useRef } from 'react';
import { createChart, ColorType, CrosshairMode } from 'lightweight-charts';
import { TrendingUp, TrendingDown, DollarSign, Activity } from 'lucide-react';

export default function WebTerminal() {
  const chartContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!chartContainerRef.current) return;

    const chart = createChart(chartContainerRef.current, {
      layout: {
        background: { type: ColorType.Solid, color: '#151a21' },
        textColor: '#9ca3af',
      },
      grid: {
        vertLines: { color: '#262f3b' },
        horzLines: { color: '#262f3b' },
      },
      width: chartContainerRef.current.clientWidth,
      height: 400,
      crosshair: {
        mode: CrosshairMode.Normal,
      },
      rightPriceScale: {
        borderColor: '#262f3b',
      },
      timeScale: {
        borderColor: '#262f3b',
        timeVisible: true,
      },
    });

    const candleSeries = chart.addCandlestickSeries({
      upColor: '#16c784',
      downColor: '#ea3943',
      borderDownColor: '#ea3943',
      borderUpColor: '#16c784',
      wickDownColor: '#ea3943',
      wickUpColor: '#16c784',
    });

    // FIX: Using string dates ('YYYY-MM-DD') instead of numbers to fix TypeScript error
    const data = [
      { time: '2024-11-01', open: 180.00, high: 182.00, low: 179.00, close: 181.00 },
      { time: '2024-11-02', open: 181.00, high: 183.00, low: 180.00, close: 182.50 },
      { time: '2024-11-03', open: 182.50, high: 184.00, low: 181.50, close: 183.00 },
      { time: '2024-11-04', open: 183.00, high: 183.50, low: 181.00, close: 181.50 },
      { time: '2024-11-05', open: 181.50, high: 182.00, low: 179.50, close: 180.00 },
      { time: '2024-11-06', open: 180.00, high: 181.00, low: 178.00, close: 179.00 },
      { time: '2024-11-07', open: 179.00, high: 180.50, low: 178.50, close: 180.00 },
      { time: '2024-11-08', open: 180.00, high: 182.50, low: 179.50, close: 182.00 },
      { time: '2024-11-09', open: 182.00, high: 184.00, low: 181.50, close: 183.50 },
      { time: '2024-11-10', open: 183.50, high: 185.00, low: 183.00, close: 184.50 },
      { time: '2024-11-11', open: 184.50, high: 186.00, low: 184.00, close: 185.50 },
      { time: '2024-11-12', open: 185.50, high: 187.00, low: 185.00, close: 186.50 },
    ];

    candleSeries.setData(data);
    chart.timeScale().fitContent();

    const handleResize = () => {
      if (chartContainerRef.current) {
        chart.applyOptions({ width: chartContainerRef.current.clientWidth });
      }
    };
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      chart.remove();
    };
  }, []);

  return (
    <div className="max-w-7xl mx-auto p-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-[#ffde02] flex items-center justify-center font-bold text-black">
            X
          </div>
          <div>
            <h1 className="text-xl font-bold text-white">BTC/USD</h1>
            <p className="text-xs text-gray-400">Bitcoin / US Dollar</p>
          </div>
        </div>
        <div className="text-right">
          <p className="text-2xl font-bold text-white">$43,250.00</p>
          <p className="text-sm text-[#16c784] flex items-center justify-end gap-1">
            <TrendingUp size={14} /> +2.45%
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
        <div className="lg:col-span-3 bg-[#151a21] border border-[#262f3b] rounded-xl p-4">
          <div ref={chartContainerRef} className="w-full" />
        </div>

        <div className="bg-[#151a21] border border-[#262f3b] rounded-xl p-4 flex flex-col gap-4">
          <div className="grid grid-cols-2 gap-2">
            <div className="bg-[#0b0e11] rounded-lg p-3">
              <p className="text-[10px] text-gray-400 uppercase flex items-center gap-1"><DollarSign size={10} /> 24h High</p>
              <p className="text-sm font-bold text-white">$44,100</p>
            </div>
            <div className="bg-[#0b0e11] rounded-lg p-3">
              <p className="text-[10px] text-gray-400 uppercase flex items-center gap-1"><DollarSign size={10} /> 24h Low</p>
              <p className="text-sm font-bold text-white">$42,800</p>
            </div>
            <div className="bg-[#0b0e11] rounded-lg p-3">
              <p className="text-[10px] text-gray-400 uppercase flex items-center gap-1"><Activity size={10} /> Volume</p>
              <p className="text-sm font-bold text-white">1.2B</p>
            </div>
            <div className="bg-[#0b0e11] rounded-lg p-3">
              <p className="text-[10px] text-gray-400 uppercase flex items-center gap-1"><TrendingDown size={10} /> 24h Change</p>
              <p className="text-sm font-bold text-[#16c784]">+2.45%</p>
            </div>
          </div>

          <div className="flex flex-col gap-2 mt-2">
            <button className="w-full bg-[#16c784] text-white py-3 rounded-lg font-bold hover:brightness-110 transition">
              Buy / Long
            </button>
            <button className="w-full bg-[#ea3943] text-white py-3 rounded-lg font-bold hover:brightness-110 transition">
              Sell / Short
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}