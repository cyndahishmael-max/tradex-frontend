 import { useState } from 'react';
import { X, Shield, Zap, TrendingUp, Eye, EyeOff } from 'lucide-react';

export default function OpenAccountModal({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const [type, setType] = useState('Standard');
  const [currency, setCurrency] = useState('USD');
  const [leverage, setLeverage] = useState('1:2000');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [success, setSuccess] = useState(false);

  if (!isOpen) return null;

  const accountTypes = [
    { id: 'Standard', icon: Shield, desc: 'Best for beginners. No commission.' },
    { id: 'Pro', icon: TrendingUp, desc: 'Fixed spreads. Market execution.' },
    { id: 'Raw Spread', icon: Zap, desc: 'Raw spreads from 0.0 pips.' },
  ];
  const currencies = ['USD', 'KES', 'EUR', 'GBP'];
  const leverages = ['1:500', '1:1000', '1:2000', 'Unlimited'];

  function handleCreate() {
    if (!password) { alert("Please enter a trading password first!"); return; }
    setSuccess(true);
    setTimeout(() => { setSuccess(false); onClose(); setPassword(''); }, 3000); 
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4">
      <div className="bg-[#151a21] border border-[#262f3b] rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-2xl">
        <div className="flex justify-between items-center p-6 border-b border-[#262f3b]">
          <h2 className="text-xl font-bold text-white">Open new account</h2>
          <button onClick={onClose} className="p-2 rounded-lg hover:bg-[#1d242e] text-gray-400 hover:text-white"><X size={20} /></button>
        </div>
        {success ? (
          <div className="p-12 text-center">
            <div className="w-16 h-16 bg-[#16c784]/15 rounded-full flex items-center justify-center mx-auto mb-4"><Shield size={32} className="text-[#16c784]" /></div>
            <h3 className="text-xl font-bold text-white mb-2">Account Created!</h3>
            <p className="text-sm text-gray-400">Your new {type} account ({currency}) is ready to trade.</p>
          </div>
        ) : (
          <div className="p-6 space-y-6">
            <div>
              <label className="block text-xs font-semibold text-gray-400 uppercase mb-3">1. Account Type</label>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                {accountTypes.map(t => {
                  const Icon = t.icon; const active = type === t.id;
                  return (
                    <button key={t.id} onClick={() => setType(t.id)} className={`p-4 rounded-xl border text-left transition ${active ? 'border-[#ffde02] bg-[#ffde02]/5' : 'border-[#262f3b] bg-[#0b0e11] hover:border-gray-600'}`}>
                      <Icon size={20} className={active ? 'text-[#ffde02]' : 'text-gray-400'} />
                      <p className="text-sm font-bold text-white mt-2">{t.id}</p>
                      <p className="text-[11px] text-gray-400 mt-1">{t.desc}</p>
                    </button>
                  );
                })}
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-xs font-semibold text-gray-400 uppercase mb-3">2. Currency</label>
                <div className="grid grid-cols-2 gap-2">
                  {currencies.map(c => (<button key={c} onClick={() => setCurrency(c)} className={`py-2.5 rounded-lg text-sm font-bold transition ${currency === c ? 'bg-[#ffde02] text-black' : 'bg-[#0b0e11] text-gray-400 border border-[#262f3b] hover:text-white'}`}>{c}</button>))}
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-400 uppercase mb-3">3. Leverage</label>
                <div className="grid grid-cols-2 gap-2">
                  {leverages.map(l => (<button key={l} onClick={() => setLeverage(l)} className={`py-2.5 rounded-lg text-sm font-bold transition ${leverage === l ? 'bg-[#ffde02] text-black' : 'bg-[#0b0e11] text-gray-400 border border-[#262f3b] hover:text-white'}`}>{l}</button>))}
                </div>
              </div>
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-400 uppercase mb-3">4. Trading Password</label>
              <div className="relative">
                <input type={showPass ? 'text' : 'password'} value={password} onChange={e => setPassword(e.target.value)} placeholder="Enter a strong password (Required)" className="w-full bg-[#0b0e11] border border-[#262f3b] rounded-lg px-4 py-3 text-white focus:border-[#ffde02] focus:outline-none" />
                <button type="button" onClick={() => setShowPass(!showPass)} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white">{showPass ? <EyeOff size={18} /> : <Eye size={18} />}</button>
              </div>
              <p className="text-[11px] text-gray-500 mt-2">This password will be used to log in to MetaTrader 4/5.</p>
            </div>
            <div className="flex gap-3 pt-4 border-t border-[#262f3b]">
              <button onClick={onClose} className="flex-1 bg-[#1d242e] text-white py-3 rounded-lg font-bold hover:bg-[#262f3b]">Cancel</button>
              <button onClick={handleCreate} className="flex-1 bg-[#ffde02] text-black py-3 rounded-lg font-bold hover:brightness-95">Create Account</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}