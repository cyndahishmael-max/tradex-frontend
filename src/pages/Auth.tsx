import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Mail, Lock, User, Phone, ArrowRight, Eye, EyeOff } from 'lucide-react';

export default function Auth({ mode }: { mode: 'login' | 'register' }) {
  const navigate = useNavigate();
  const [isLogin, setIsLogin] = useState(mode === 'login');
  const [showPass, setShowPass] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const API_URL = 'https://tradex-backend-1.onrender.com/api/auth';

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    console.log("👉 Button was clicked! Mode:", isLogin ? "Login" : "Register");
    setError('');
    setLoading(true);

    try {
      if (isLogin) {
        console.log("Sending login request to Java...");
        const response = await fetch(`${API_URL}/login`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email, password })
        });
        const data = await response.json();
        console.log("Login response from Java:", data);

        if (data.error) {
          setError(data.error);
        } else {
          localStorage.setItem('isAuth', 'true');
          localStorage.setItem('userName', data.fullName || email);
          localStorage.setItem('token', data.token); // ✅ Saves the JWT!
          navigate('/');
        }
      } else {
        console.log("Sending register request to Java...");
        const response = await fetch(`${API_URL}/register`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email, password, fullName: name, phoneNumber: phone })
        });
        const data = await response.json();
        console.log("Register response from Java:", data);

        if (data.error) {
          setError(data.error);
        } else {
          alert("Account created! Please log in.");
          setIsLogin(true);
        }
      }
    } catch (err) {
      console.error("❌ Network Error:", err);
      setError("Cannot connect to backend. Make sure Java is running on port 8080!");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex h-screen bg-[#0b0e11]">
      <div className="w-full lg:w-1/2 flex flex-col justify-center px-8 md:px-16 lg:px-24">
        <div className="max-w-md w-full mx-auto">
          <div className="flex items-center gap-2 mb-10">
            <div className="w-10 h-10 bg-[#ffde02] rounded flex items-center justify-center font-black text-black text-xl">T</div>
            <span className="text-2xl font-bold text-white">TradeX</span>
          </div>

          <h1 className="text-3xl font-bold text-white mb-2">
            {isLogin ? 'Welcome back' : 'Create your account'}
          </h1>
          <p className="text-gray-400 mb-8">
            {isLogin ? 'Enter your details to access your trading portal.' : 'Start trading in minutes with our secure platform.'}
          </p>

          {error && (
            <div className="bg-[#ea3943]/10 border border-[#ea3943] text-[#ea3943] px-4 py-2 rounded-lg mb-4 text-sm">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            {!isLogin && (
              <div className="relative">
                <User size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
                <input type="text" placeholder="Full Name" value={name} onChange={e => setName(e.target.value)} required className="w-full bg-[#151a21] border border-[#262f3b] rounded-lg pl-10 pr-4 py-3 text-white focus:border-[#ffde02] focus:outline-none transition" />
              </div>
            )}
            <div className="relative">
              <Mail size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
              <input type="email" placeholder="Email address" value={email} onChange={e => setEmail(e.target.value)} required className="w-full bg-[#151a21] border border-[#262f3b] rounded-lg pl-10 pr-4 py-3 text-white focus:border-[#ffde02] focus:outline-none transition" />
            </div>
            {!isLogin && (
              <div className="relative">
                <Phone size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
                <input type="tel" placeholder="Phone number (e.g. 2547...)" value={phone} onChange={e => setPhone(e.target.value)} required className="w-full bg-[#151a21] border border-[#262f3b] rounded-lg pl-10 pr-4 py-3 text-white focus:border-[#ffde02] focus:outline-none transition" />
              </div>
            )}
            <div className="relative">
              <Lock size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
              <input type={showPass ? 'text' : 'password'} placeholder="Password" value={password} onChange={e => setPassword(e.target.value)} required className="w-full bg-[#151a21] border border-[#262f3b] rounded-lg pl-10 pr-10 py-3 text-white focus:border-[#ffde02] focus:outline-none transition" />
              <button type="button" onClick={() => setShowPass(!showPass)} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-white">
                {showPass ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>

            <button type="submit" disabled={loading} className="w-full bg-[#ffde02] text-black py-3 rounded-lg font-bold hover:brightness-95 transition flex items-center justify-center gap-2 mt-6 disabled:opacity-50">
              {loading ? 'Processing...' : (isLogin ? 'Log In' : 'Create Account')} <ArrowRight size={18} />
            </button>
          </form>
          <div className="mt-8 text-center text-sm text-gray-400">
            {isLogin ? "Don't have an account? " : "Already have an account? "}
            <button type="button" onClick={() => { setIsLogin(!isLogin); setError(''); }} className="text-[#ffde02] font-semibold hover:underline">
              {isLogin ? 'Sign up' : 'Log in'}
            </button>
          </div>
        </div>
      </div>
      <div className="hidden lg:flex w-1/2 bg-[#151a21] relative overflow-hidden items-center justify-center">
        <div className="absolute inset-0 bg-gradient-to-br from-[#ffde02]/10 to-transparent" />
        <div className="relative z-10 text-center px-12">
          <h2 className="text-4xl font-bold text-white mb-4">Trade with confidence</h2>
          <p className="text-lg text-gray-400 max-w-md mx-auto">Access global markets, instant M-Pesa deposits, and professional trading tools all in one place.</p>
        </div>
      </div>
    </div>
  );
}