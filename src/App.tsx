import { BrowserRouter, Routes, Route, Outlet, Navigate } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Topbar from './components/Topbar';
import Dashboard from './pages/Dashboard';
import Funds from './pages/Funds'; // <--- NEW IMPORT
import WebTerminal from './pages/WebTerminal';
import Auth from './pages/Auth';
import Verification from './pages/Verification';
import Settings from './pages/Settings';
import CopyTrading from './pages/CopyTrading';

// 1. The Layout with Sidebar & Topbar (Only for logged-in users)
function DashboardLayout() {
  return (
    <div className="flex h-screen bg-[#0b0e11]">
      <Sidebar />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Topbar />
        <main className="flex-1 overflow-y-auto bg-[#0b0e11]">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

// 2. The Security Guard (Checks if user is logged in)
function ProtectedRoute() {
  const isAuth = localStorage.getItem('isAuth');
  if (!isAuth) {
    return <Navigate to="/login" replace />;
  }
  return <DashboardLayout />;
}

// 3. The Public Route (For Login/Register)
function PublicRoute() {
  const isAuth = localStorage.getItem('isAuth');
  if (isAuth) {
    return <Navigate to="/" replace />;
  }
  return <Outlet />;
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public Routes (Login/Register) */}
        <Route element={<PublicRoute />}>
          <Route path="/login" element={<Auth mode="login" />} />
          <Route path="/register" element={<Auth mode="register" />} />
        </Route>

        {/* Protected Routes (Dashboard, Funds, Terminal, etc.) */}
        <Route element={<ProtectedRoute />}>
          <Route path="/" element={<Dashboard />} />
          <Route path="/funds" element={<Funds />} /> {/* <--- NEW ROUTE */}
          <Route path="/trade" element={<WebTerminal />} />
          <Route path="/verification" element={<Verification />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="/copy" element={<CopyTrading />} />
          <Route path="/accounts" element={<Dashboard />} /> 
        </Route>
      </Routes>
    </BrowserRouter>
  );
}