import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronDown, Bell, LogOut, CheckCircle, AlertCircle, Info } from 'lucide-react';

const NOTIFICATIONS = [
  { id: 1, type: 'success', title: 'Deposit Successful', msg: 'KES 5,000 added to your account.' },
  { id: 2, type: 'info', title: 'New Login', msg: 'Logged in from Nairobi, Kenya.' },
  { id: 3, type: 'warning', title: 'Verification Pending', msg: 'Please upload your ID to unlock withdrawals.' },
];

export default function Topbar() {
  const navigate = useNavigate();
  const [userName, setUserName] = useState('Trader');
  const [realBalance, setRealBalance] = useState(0);
  const [showNotifs, setShowNotifs] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      fetch('https://tradex-backend-1.onrender.com/api/user/me', {
        headers: { 'Authorization': 'Bearer ' + token }
      })
      .then(res => res.json())
      .then(data => {
        if (data.fullName) setUserName(data.fullName);
        if (data.balance !== undefined) setRealBalance(data.balance);
      })
      .catch(err => console.error("Error fetching profile:", err));
    } else {
      const savedName = localStorage.getItem('userName');
      if (savedName) setUserName(savedName);
    }
  }, []);

  async function handleDeposit() {
    const amount = prompt("How much would you like to deposit? (Enter number)");
    if (!amount || isNaN(Number(amount))) return;
    const token = localStorage.getItem('token');
    try {
      const response = await fetch('https://tradex-backend-1.onrender.com/api/user/deposit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + token },
        body: JSON.stringify({ amount: Number(amount) })
      });
      const data = await response.json();
      if (data.newBalance !== undefined) {
        setRealBalance(data.newBalance);
        alert(`Success! New Balance: $${data.newBalance}`);
      } else { alert("Deposit failed: " + data.error); }
    } catch (err) { alert("Could not connect to the backend."); }
  }

  // NEW: The Withdrawal Function
  async function handleWithdraw() {
    const amount = prompt(`How much would you like to withdraw? (Max: $${realBalance})`);
    if (!amount || isNaN(Number(amount))) return;
    const token = localStorage.getItem('token');
    try {
      const response = await fetch('https://tradex-backend-1.onrender.com/api/user/withdraw', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + token },
        body: JSON.stringify({ amount: Number(amount) })
      });
      const data = await response.json();
      if (data.newBalance !== undefined) {
        setRealBalance(data.newBalance);
        alert(`Success! New Balance: $${data.newBalance}`);
      } else { 
        // This is where the "Insufficient funds" error will show up!
        alert("Withdrawal failed: " + data.error); 
      }
    } catch (err) { alert("Could not connect to the backend."); }
  }

  function handleLogout() {
    localStorage.removeItem('isAuth');
    localStorage.removeItem('userName');
    localStorage.removeItem('token');
    navigate('/login');
  }

  const initials = userName.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);

  return (
    <div className="h-16 bg-[#151a21] border-b border-[#262f3b] flex items-center justify-between px-6">
      <div className="flex items-center gap-4">
        <p className="text-xs text-gray-400">Total Balance</p>
        <p className="text-lg font-bold text-white">${realBalance.toLocaleString()}</p>
      </div>
      <div className="flex items-center gap-6">
        <button onClick={handleDeposit} className="bg-[#ffde02] text-black px-4 py-2 rounded-lg font-bold text-sm hover:brightness-95 transition">Deposit</button>
        
        {/* UPDATED: Withdraw button now has the onClick handler */}
        <button onClick={handleWithdraw} className="bg-[#262f3b] text-white px-4 py-2 rounded-lg font-bold text-sm hover:bg-[#323d4f] transition">Withdraw</button>
        
        <div className="relative">
          <button onClick={() => setShowNotifs(!showNotifs)} className="relative text-gray-400 hover:text-white transition">
            <Bell size={20} />
            <span className="absolute -top-1 -right-1 w-2 h-2 bg-[#ffde02] rounded-full"></span>
          </button>
          {showNotifs && (
            <div className="absolute right-0 top-12 w-80 bg-[#1e2329] border border-[#262f3b] rounded-lg shadow-xl z-50 overflow-hidden">
              <div className="p-3 border-b border-[#262f3b] flex justify-between items-center">
                <span className="text-white font-bold text-sm">Notifications</span>
                <button onClick={() => setShowNotifs(false)} className="text-gray-500 hover:text-white text-xs">Close</button>
              </div>
              <div className="max-h-80 overflow-y-auto">
                {NOTIFICATIONS.map(n => (
                  <div key={n.id} className="p-3 border-b border-[#262f3b] last:border-0 hover:bg-[#262f3b] transition cursor-pointer">
                    <div className="flex items-start gap-2">
                      {n.type === 'success' && <CheckCircle size={16} className="text-green-500 mt-0.5" />}
                      {n.type === 'info' && <Info size={16} className="text-blue-500 mt-0.5" />}
                      {n.type === 'warning' && <AlertCircle size={16} className="text-yellow-500 mt-0.5" />}
                      <div>
                        <p className="text-white text-sm font-semibold">{n.title}</p>
                        <p className="text-gray-400 text-xs mt-0.5">{n.msg}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
        <div className="flex items-center gap-2 cursor-pointer group">
          <div className="w-8 h-8 rounded-full bg-[#ffde02] flex items-center justify-center text-black font-bold text-xs">{initials}</div>
          <span className="text-white text-sm font-medium group-hover:text-[#ffde02] transition">{userName}</span>
          <ChevronDown size={16} className="text-gray-400" />
        </div>
        <button onClick={handleLogout} className="text-gray-400 hover:text-[#ea3943] transition"><LogOut size={20} /></button>
      </div>
    </div>
  );
}