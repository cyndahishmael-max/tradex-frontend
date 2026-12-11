import { useState } from 'react';
import { User, Lock, Bell, Save, Check } from 'lucide-react';

export default function Settings() {
  const [activeTab, setActiveTab] = useState('profile');
  const [saveState, setSaveState] = useState('idle'); // idle, saving, saved

  function handleSave() {
    setSaveState('saving');
    setTimeout(() => {
      setSaveState('saved');
      setTimeout(() => setSaveState('idle'), 2000); // Reset after 2 seconds
    }, 1000);
  }

  return (
    <div className="max-w-5xl mx-auto p-6">
      <h1 className="text-2xl font-bold text-white mb-6">Settings</h1>
      
      <div className="flex flex-col md:flex-row gap-6">
        <div className="w-full md:w-64 space-y-2">
          <button onClick={() => setActiveTab('profile')} className={`w-full flex items-center gap-3 p-3 rounded-lg text-left transition ${activeTab === 'profile' ? 'bg-[#ffde02]/10 text-[#ffde02]' : 'text-gray-400 hover:bg-[#1d242e]'}`}>
            <User size={18} /> Profile Info
          </button>
          <button onClick={() => setActiveTab('security')} className={`w-full flex items-center gap-3 p-3 rounded-lg text-left transition ${activeTab === 'security' ? 'bg-[#ffde02]/10 text-[#ffde02]' : 'text-gray-400 hover:bg-[#1d242e]'}`}>
            <Lock size={18} /> Security
          </button>
          <button onClick={() => setActiveTab('notifications')} className={`w-full flex items-center gap-3 p-3 rounded-lg text-left transition ${activeTab === 'notifications' ? 'bg-[#ffde02]/10 text-[#ffde02]' : 'text-gray-400 hover:bg-[#1d242e]'}`}>
            <Bell size={18} /> Notifications
          </button>
        </div>

        <div className="flex-1 bg-[#151a21] border border-[#262f3b] rounded-xl p-6">
          {activeTab === 'profile' && (
            <div>
              <h2 className="text-xl font-bold text-white mb-4">Personal Information</h2>
              <div className="space-y-4">
                <div><label className="block text-xs text-gray-400 mb-1">Full Name</label><input type="text" defaultValue="Ismael Sinda" className="w-full bg-[#0b0e11] border border-[#262f3b] rounded-lg px-4 py-2 text-white focus:border-[#ffde02] focus:outline-none" /></div>
                <div><label className="block text-xs text-gray-400 mb-1">Email Address</label><input type="email" defaultValue="cyndahishmael@gmail.com" className="w-full bg-[#0b0e11] border border-[#262f3b] rounded-lg px-4 py-2 text-white focus:border-[#ffde02] focus:outline-none" /></div>
                <div><label className="block text-xs text-gray-400 mb-1">Phone Number</label><input type="tel" defaultValue="+254741419160" className="w-full bg-[#0b0e11] border border-[#262f3b] rounded-lg px-4 py-2 text-white focus:border-[#ffde02] focus:outline-none" /></div>
                
                <button onClick={handleSave} disabled={saveState !== 'idle'} className={`px-6 py-2 rounded-lg text-sm font-bold flex items-center gap-2 transition ${
                  saveState === 'saved' ? 'bg-[#16c784] text-white' : 
                  saveState === 'saving' ? 'bg-gray-600 text-white cursor-not-allowed' : 
                  'bg-[#ffde02] text-black hover:brightness-95'
                }`}>
                  {saveState === 'saving' && <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>}
                  {saveState === 'saved' && <Check size={16} />}
                  {saveState === 'idle' && <Save size={16} />}
                  {saveState === 'idle' ? 'Save Changes' : saveState === 'saving' ? 'Saving...' : 'Saved!'}
                </button>
              </div>
            </div>
          )}
          {activeTab === 'security' && (
            <div>
              <h2 className="text-xl font-bold text-white mb-4">Change Password</h2>
              <div className="space-y-4">
                <div><label className="block text-xs text-gray-400 mb-1">Current Password</label><input type="password" className="w-full bg-[#0b0e11] border border-[#262f3b] rounded-lg px-4 py-2 text-white focus:border-[#ffde02] focus:outline-none" /></div>
                <div><label className="block text-xs text-gray-400 mb-1">New Password</label><input type="password" className="w-full bg-[#0b0e11] border border-[#262f3b] rounded-lg px-4 py-2 text-white focus:border-[#ffde02] focus:outline-none" /></div>
                <button className="bg-[#ffde02] text-black px-6 py-2 rounded-lg text-sm font-bold hover:brightness-95">Update Password</button>
              </div>
            </div>
          )}
          {activeTab === 'notifications' && (
            <div>
              <h2 className="text-xl font-bold text-white mb-4">Notification Preferences</h2>
              <div className="space-y-4">
                {['Email Alerts', 'SMS Alerts', 'Push Notifications', 'Marketing Emails'].map(item => (
                  <div key={item} className="flex justify-between items-center p-3 bg-[#0b0e11] rounded-lg border border-[#262f3b]">
                    <span className="text-white text-sm">{item}</span>
                    <input type="checkbox" defaultChecked className="w-5 h-5 rounded bg-[#1d242e] border-[#262f3b] text-[#ffde02] focus:ring-0" />
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}