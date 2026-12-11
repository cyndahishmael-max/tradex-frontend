import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Wallet, ArrowLeftRight, LineChart, Users, ShieldCheck, Settings } from 'lucide-react';

const links = [
  { to: '/', label: 'Overview', icon: LayoutDashboard, end: true },
  { to: '/accounts', label: 'My Accounts', icon: Wallet },
  { to: '/funds', label: 'Deposit / Withdraw', icon: ArrowLeftRight },
  { to: '/trade', label: 'Web Terminal', icon: LineChart },
  { to: '/copy', label: 'Copy Trading', icon: Users },
  { to: '/verification', label: 'Verification', icon: ShieldCheck },
  { to: '/settings', label: 'Settings', icon: Settings },
];

export default function Sidebar() {
  return (
    <div className="w-64 bg-[#151a21] border-r border-[#262f3b] flex flex-col h-full p-4 shrink-0">
      <div className="flex items-center gap-2 mb-8">
        <div className="w-8 h-8 bg-[#ffde02] rounded flex items-center justify-center font-black text-black">T</div>
        <span className="text-xl font-bold text-white">TradeX</span>
      </div>
      <nav className="space-y-2">
        {links.map(({ to, label, icon: Icon, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            className={({ isActive }) =>
              `flex items-center gap-3 p-3 rounded-lg cursor-pointer transition ${
                isActive ? 'bg-[#ffde02]/10 text-[#ffde02]' : 'text-gray-400 hover:bg-[#1d242e]'
              }`
            }
          >
            <Icon size={18} />
            <span className="text-sm font-medium">{label}</span>
          </NavLink>
        ))}
      </nav>
      <div className="mt-auto pt-4 text-[10px] text-gray-500 leading-relaxed">
        Trading CFDs carries high risk. 74% of retail accounts lose money.
      </div>
    </div>
  );
}