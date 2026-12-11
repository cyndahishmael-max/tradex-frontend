 import { useState } from 'react';
import { Plus, ArrowDownToLine, ArrowUpFromLine } from 'lucide-react';
import OpenAccountModal from '../components/OpenAccountModal';

const accounts = [
  { id: 1, name: 'Standard USD', type: 'Real', balance: 1250.75, equity: 1302.40, leverage: '1:2000' },
  { id: 2, name: 'Raw Spread', type: 'Real', balance: 430.00, equity: 412.65, leverage: '1:500' },
  { id: 3, name: 'Demo Practice', type: 'Demo', balance: 10000.00, equity: 10000.00, leverage: '1:1000' },
];

function AccountCard({ acc }: { acc: typeof accounts[0] }) {
  const isDemo = acc.type === 'Demo';
  return (
    <div className="bg-[#151a21] border border-[#262f3b] rounded-xl p-5 hover:border-gray-600 transition">
      <div className="flex justify-between items-start mb-4">
        <div>
          <div className="flex items-center gap-2">
            <h3 className="text-white font-semibold">{acc.name}</h3>
            <span className={`text-[10px] px-2 py-0.5 rounded font-bold uppercase ${isDemo ? 'bg-gray-700 text-gray-300' : 'bg-[#ffde02]/20 text-[#ffde02]'}`}>{acc.type}</span>
          </div>
          <p className="text-xs text-gray-400 mt-1">{acc.leverage} Leverage</p>
        </div>
      </div>
      <div className="mb-4">
        <p className="text-xs text-gray-400">Equity</p>
        <p className="text-2xl font-bold text-white">${acc.equity.toLocaleString()}</p>
      </div>
      <div className="flex gap-2">
        <button className="flex-1 bg-[#ffde02] text-black py-2 rounded-lg text-sm font-bold flex items-center justify-center gap-2 hover:brightness-95"><ArrowDownToLine size={14} /> Deposit</button>
        <button className="flex-1 bg-[#1d242e] text-white py-2 rounded-lg text-sm font-bold border border-[#262f3b] flex items-center justify-center gap-2 hover:bg-[#262f3b]"><ArrowUpFromLine size={14} /> Withdraw</button>
      </div>
    </div>
  );
}

export default function Dashboard() {
  const [showModal, setShowModal] = useState(false);

  return (
    <div className="max-w-6xl mx-auto p-6">
      <div className="flex justify-between items-center mb-6">
        <div>
          {/* FIXED: Just says Welcome back */}
          <h1 className="text-2xl font-bold text-white">Welcome back</h1>
          <p className="text-sm text-gray-400">Manage your accounts and funds.</p>
        </div>
        <button onClick={() => setShowModal(true)} className="bg-[#ffde02] text-black px-4 py-2 rounded-lg text-sm font-bold flex items-center gap-2 hover:brightness-95 cursor-pointer">
          <Plus size={16} /> Open new account
        </button>
      </div>
      <h2 className="text-sm font-semibold uppercase tracking-wide text-gray-400 mb-4">Your Accounts</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {accounts.map(acc => <AccountCard key={acc.id} acc={acc} />)}
      </div>
      <OpenAccountModal isOpen={showModal} onClose={() => setShowModal(false)} />
    </div>
  );
}