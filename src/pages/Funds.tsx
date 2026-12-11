import { useState, useEffect } from 'react';
import {
  Smartphone, CreditCard, Bitcoin, Landmark, Wallet, Banknote,
  Copy, Check, Phone, ShieldCheck, ArrowDownLeft, ArrowUpRight, Clock, X,
} from 'lucide-react';

// YOUR REAL M-PESA DETAILS
const MPESA = { paybill: '522522', account: '1265253162' };
const METHODS = [
  { id: 'mpesa',  name: 'M-Pesa',            icon: Smartphone,  currency: 'KES', time: 'Instant' },
  { id: 'card',   name: 'Visa / Mastercard', icon: CreditCard,  currency: 'USD', time: 'Instant' },
  { id: 'crypto', name: 'USDT (TRC-20)',     icon: Bitcoin,     currency: 'USDT',time: '~5 min'  },
  { id: 'bank',   name: 'Bank Transfer',     icon: Landmark,    currency: 'KES', time: '1-2 hrs' },
  { id: 'ewallet',name: 'Skrill / Neteller', icon: Wallet,      currency: 'USD', time: 'Instant' },
  { id: 'airtel', name: 'Airtel Money',      icon: Banknote,    currency: 'KES', time: 'Instant' },
];

function CopyBtn({ value }: { value: string }) {
  const [done, setDone] = useState(false);
  return (
    <button
      onClick={() => { navigator.clipboard?.writeText(value); setDone(true); setTimeout(() => setDone(false), 1500); }}
      className="text-[#ffde02] hover:text-white transition"
      title="Copy"
    >
      {done ? <Check size={16} /> : <Copy size={16} />}
    </button>
  );
}

function StatusBadge({ s }: { s: string }) {
  const c = s === 'Completed' ? 'bg-[#16c784]/15 text-[#16c784]'
    : s === 'Pending'   ? 'bg-[#ffde02]/15 text-[#ffde02]'
    : 'bg-[#ea3943]/15 text-[#ea3943]';
  return <span className={`text-[10px] px-2 py-1 rounded font-bold uppercase ${c}`}>{s}</span>;
}

export default function Funds() {
  const [tab, setTab] = useState<'deposit' | 'withdraw'>('deposit');
  const [methodId, setMethodId] = useState('mpesa');
  const [amount, setAmount] = useState('');
  const [phone, setPhone] = useState('');
  const [step, setStep] = useState<'form' | 'stk' | 'success'>('form');
  const [error, setError] = useState('');
  const [transactions, setTransactions] = useState<any[]>([]);

  const method = METHODS.find(m => m.id === methodId)!;
  const amt = parseFloat(amount) || 0;
  const isMpesa = methodId === 'mpesa';

  // Fetch real transactions from Java
  const fetchTransactions = () => {
    const token = localStorage.getItem('token');
    fetch('https://tradex-backend-1.onrender.com/api/user/transactions', {
      headers: { 'Authorization': 'Bearer ' + token }
    })
    .then(res => res.json())
    .then(data => setTransactions(data))
    .catch(err => console.error("Error fetching transactions:", err));
  };

  useEffect(() => {
    fetchTransactions();
  }, []);

  function validate() {
    if (amt <= 0) return 'Enter a valid amount';
    if (isMpesa && !/^254[17]\d{8}$/.test(phone)) return 'Enter a valid Safaricom number (e.g. 254712345678)';
    return '';
  }

  async function proceed() {
    const e = validate();
    if (e) { setError(e); return; }
    setError('');
    setStep('stk');

    const token = localStorage.getItem('token');
    const endpoint = tab === 'deposit' ? '/api/user/deposit' : '/api/user/withdraw';

    try {
      const response = await fetch(`https://tradex-backend-1.onrender.com${endpoint}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': 'Bearer ' + token
        },
        body: JSON.stringify({ amount: amt })
      });
      const data = await response.json();

      if (data.newBalance !== undefined) {
        setStep('success');
        fetchTransactions(); // Refresh the table instantly!
      } else {
        setError(data.error || 'Transaction failed');
        setStep('form');
      }
    } catch (err) {
      setError('Could not connect to backend');
      setStep('form');
    }
  }

  return (
    <div className="max-w-6xl mx-auto p-6">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-white">Deposit / Withdraw</h1>
        <p className="text-sm text-gray-400 mt-1">Instant transactions via M-Pesa, cards & crypto.</p>
      </div>
      <div className="flex gap-2 mb-6">
        {(['deposit', 'withdraw'] as const).map(t => (
          <button key={t} onClick={() => { setTab(t); setStep('form'); setError(''); }}
            className={`px-5 py-2 rounded-lg text-sm font-semibold capitalize ${
              tab === t ? 'bg-[#ffde02] text-black' : 'bg-[#151a21] text-gray-400 border border-[#262f3b]'}`}>
            {t}
          </button>
        ))}
      </div>
      {step === 'success' ? (
        <div className="bg-[#151a21] border border-[#262f3b] rounded-xl p-10 text-center max-w-md mx-auto">
          <div className="w-16 h-16 bg-[#16c784]/15 rounded-full flex items-center justify-center mx-auto mb-4">
            <Check size={32} className="text-[#16c784]" />
          </div>
          <h2 className="text-xl font-bold text-white mb-2">
            {tab === 'deposit' ? 'Deposit Successful!' : 'Withdrawal Successful!'}
          </h2>
          <p className="text-sm text-gray-400 mb-6">
            {amt.toLocaleString()} {method.currency} has been {tab === 'deposit' ? 'added to' : 'removed from'} your account.
          </p>
          <button onClick={() => { setStep('form'); setAmount(''); }} className="bg-[#ffde02] text-black px-6 py-2 rounded-lg font-bold">Done</button>
        </div>
      ) : step === 'stk' ? (
         <div className="bg-[#151a21] border border-[#262f3b] rounded-xl p-8 max-w-md mx-auto text-center">
           <div className="w-16 h-16 bg-[#ffde02]/15 rounded-full flex items-center justify-center mx-auto mb-4 animate-pulse">
             <Phone size={32} className="text-[#ffde02]" />
           </div>
           <h2 className="text-xl font-bold text-white mb-2">Processing {tab === 'deposit' ? 'Deposit' : 'Withdrawal'}...</h2>
           <p className="text-sm text-gray-400 mb-6">
             {isMpesa && tab === 'deposit' ? `Check your phone (${phone}) for the M-Pesa prompt.` : 'Please wait while we process your request.'}
           </p>
         </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* LEFT: Method Selection */}
          <div>
            <h3 className="text-sm font-semibold text-gray-400 uppercase mb-3">1. Choose method</h3>
            <div className="grid grid-cols-2 gap-3">
              {METHODS.map(m => {
                const Icon = m.icon; const active = m.id === methodId;
                return (
                  <button key={m.id} onClick={() => { setMethodId(m.id); setStep('form'); setError(''); }}
                    className={`p-4 rounded-xl border text-left transition ${
                      active ? 'border-[#ffde02] bg-[#ffde02]/5' : 'border-[#262f3b] bg-[#151a21] hover:border-gray-600'}`}>
                    <Icon size={22} className={active ? 'text-[#ffde02]' : 'text-gray-400'} />
                    <p className="text-sm font-semibold text-white mt-2">{m.name}</p>
                    <p className="text-xs text-gray-400 mt-1">{m.time}</p>
                  </button>
                );
              })}
            </div>
          </div>
          
          {/* RIGHT: Form */}
          <div className="bg-[#151a21] border border-[#262f3b] rounded-xl p-5">
            <h3 className="text-sm font-semibold text-gray-400 uppercase mb-4">2. {tab === 'deposit' ? 'Deposit' : 'Withdraw'} details</h3>
            
            {isMpesa && tab === 'deposit' && (
              <div className="bg-[#0b0e11] border border-[#262f3b] rounded-lg p-4 mb-4">
                <p className="text-xs text-gray-400 mb-2 flex items-center gap-1">
                  <ShieldCheck size={12} className="text-[#16c784]" /> Pay via M-Pesa Paybill
                </p>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-xs text-gray-400">Paybill Number</span>
                  <span className="flex items-center gap-2">
                    <b className="text-white text-lg tracking-wider">{MPESA.paybill}</b>
                    <CopyBtn value={MPESA.paybill} />
                  </span>
                </div>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-xs text-gray-400">Account Number</span>
                  <span className="flex items-center gap-2">
                    <b className="text-[#ffde02] text-lg tracking-wider">{MPESA.account}</b>
                    <CopyBtn value={MPESA.account} />
                  </span>
                </div>
              </div>
            )}
            
            <label className="block text-xs text-gray-400 mb-1">Amount ({method.currency})</label>
            <input type="number" value={amount} onChange={e => setAmount(e.target.value)} placeholder="0.00"
              className="w-full bg-[#0b0e11] border border-[#262f3b] rounded-lg px-3 py-3 text-lg font-bold text-white focus:border-[#ffde02] focus:outline-none mb-2" />
            
            <div className="flex gap-2 mb-4">
              {[100, 500, 1000, 5000].map(v => (
                <button key={v} onClick={() => setAmount(String(v))}
                  className="flex-1 bg-[#1d242e] text-gray-300 text-xs py-1.5 rounded hover:bg-[#262f3b]">{v}</button>
              ))}
            </div>
            
            {isMpesa && (
              <>
                <label className="block text-xs text-gray-400 mb-1">M-Pesa Phone Number</label>
                <div className="relative mb-3">
                  <Phone size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
                  <input value={phone} onChange={e => setPhone(e.target.value)} placeholder="254712345678"
                    className="w-full bg-[#0b0e11] border border-[#262f3b] rounded-lg pl-9 pr-3 py-2.5 text-sm text-white focus:border-[#ffde02] focus:outline-none" />
                </div>
              </>
            )}
            
            {error && <div className="flex items-center gap-2 text-xs text-[#ea3943] mb-3"><X size={14} /> {error}</div>}
            
            <div className="bg-[#0b0e11] rounded-lg p-3 mb-4 text-xs flex justify-between">
              <span className="text-gray-400 flex items-center gap-1"><Clock size={12} /> Processing</span>
              <span className="text-white">{method.time}</span>
            </div>
            
            <button onClick={proceed} disabled={!amount}
              className="w-full bg-[#ffde02] text-black py-3 rounded-lg font-bold disabled:opacity-40 hover:brightness-95">
              {isMpesa && tab === 'deposit' ? 'Request M-Pesa Payment' : `Continue to ${tab}`}
            </button>
          </div>
        </div>
      )}
      
      {/* REAL TRANSACTIONS TABLE */}
      <div className="mt-8">
        <h3 className="text-sm font-semibold text-gray-400 uppercase mb-3">Recent transactions</h3>
        <div className="bg-[#151a21] border border-[#262f3b] rounded-xl overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-[#1d242e] text-gray-400 text-xs uppercase">
              <tr>
                <th className="text-left px-4 py-3">ID</th>
                <th className="text-left px-4 py-3">Type</th>
                <th className="text-left px-4 py-3">Method</th>
                <th className="text-right px-4 py-3">Amount</th>
                <th className="text-left px-4 py-3">Status</th>
                <th className="text-left px-4 py-3">Date</th>
              </tr>
            </thead>
            <tbody>
              {transactions.length === 0 ? (
                <tr>
                  <td colSpan={6} className="text-center py-6 text-gray-500">No transactions yet. Make a deposit to see it here!</td>
                </tr>
              ) : (
                transactions.map((h: any) => (
                  <tr key={h.id} className="border-t border-[#262f3b] hover:bg-[#1d242e]/50">
                    <td className="px-4 py-3 text-gray-400 font-mono text-xs">TX-{h.id}</td>
                    <td className="px-4 py-3 text-white flex items-center gap-2">
                      {h.type === 'Deposit' ? <ArrowDownLeft size={14} className="text-[#16c784]" /> : <ArrowUpRight size={14} className="text-[#ea3943]" />}
                      {h.type}
                    </td>
                    <td className="px-4 py-3 text-gray-300">{h.method}</td>
                    <td className="px-4 py-3 text-right text-white font-semibold">{h.amount.toLocaleString()}</td>
                    <td className="px-4 py-3"><StatusBadge s={h.status} /></td>
                    <td className="px-4 py-3 text-gray-400 text-xs">
                      {h.date ? h.date.replace('T', ' ').substring(0, 16) : ''}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}