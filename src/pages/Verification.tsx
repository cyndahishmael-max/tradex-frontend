import { useState } from 'react';
import { Upload, CheckCircle, Clock, AlertCircle, FileText, Shield, Camera } from 'lucide-react';

export default function Verification() {
  const [selfieStatus, setSelfieStatus] = useState('idle'); // idle, loading, success

  function handleSelfie() {
    setSelfieStatus('loading');
    setTimeout(() => setSelfieStatus('success'), 2000); // Simulates camera opening
  }

  function handleUpload() {
    alert("This would open your file explorer to select a document!");
  }

  return (
    <div className="max-w-4xl mx-auto p-6">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-white flex items-center gap-2"><Shield size={24} className="text-[#ffde02]" /> Identity Verification</h1>
        <p className="text-gray-400 mt-2">Complete your KYC to unlock full trading features and higher withdrawal limits.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* ID Verification */}
        <div className="bg-[#151a21] border border-[#262f3b] rounded-xl p-6">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-bold text-white">1. Identity Document</h3>
            <span className="flex items-center gap-1 text-xs font-bold text-[#16c784] bg-[#16c784]/10 px-2 py-1 rounded"><CheckCircle size={12} /> Verified</span>
          </div>
          <p className="text-sm text-gray-400 mb-4">Upload a clear photo of your National ID or Passport.</p>
          <div className="border-2 border-dashed border-[#16c784]/30 bg-[#16c784]/5 rounded-lg p-6 text-center">
            <FileText size={32} className="mx-auto text-[#16c784] mb-2" />
            <p className="text-sm text-white font-semibold">ID_Passport.jpg</p>
            <p className="text-xs text-gray-500 mt-1">Uploaded on 08 Dec 2026</p>
          </div>
        </div>

        {/* Address Verification */}
        <div className="bg-[#151a21] border border-[#262f3b] rounded-xl p-6">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-bold text-white">2. Proof of Address</h3>
            <span className="flex items-center gap-1 text-xs font-bold text-[#ffde02] bg-[#ffde02]/10 px-2 py-1 rounded"><Clock size={12} /> Pending</span>
          </div>
          <p className="text-sm text-gray-400 mb-4">Upload a utility bill or bank statement (less than 3 months old).</p>
          <div onClick={handleUpload} className="border-2 border-dashed border-[#262f3b] rounded-lg p-6 text-center hover:border-[#ffde02] transition cursor-pointer bg-[#0b0e11]">
            <Upload size={32} className="mx-auto text-gray-500 mb-2" />
            <p className="text-sm text-white font-semibold">Click to upload</p>
            <p className="text-xs text-gray-500 mt-1">PDF, JPG or PNG (Max 5MB)</p>
          </div>
        </div>
      </div>

      {/* Selfie Verification */}
      <div className="mt-6 bg-[#151a21] border border-[#262f3b] rounded-xl p-6">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-bold text-white">3. Selfie Verification</h3>
          {selfieStatus === 'success' ? (
             <span className="flex items-center gap-1 text-xs font-bold text-[#16c784] bg-[#16c784]/10 px-2 py-1 rounded"><CheckCircle size={12} /> Completed</span>
          ) : (
             <span className="flex items-center gap-1 text-xs font-bold text-gray-400 bg-gray-700/20 px-2 py-1 rounded"><AlertCircle size={12} /> Not Started</span>
          )}
        </div>
        <p className="text-sm text-gray-400 mb-4">Take a clear selfie holding your ID document next to your face.</p>
        
        {selfieStatus === 'idle' && (
          <button onClick={handleSelfie} className="bg-[#ffde02] text-black px-6 py-2 rounded-lg text-sm font-bold hover:brightness-95 flex items-center gap-2">
            <Camera size={16} /> Start Selfie Verification
          </button>
        )}
        {selfieStatus === 'loading' && (
          <button disabled className="bg-gray-600 text-white px-6 py-2 rounded-lg text-sm font-bold flex items-center gap-2 cursor-not-allowed">
            <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div> Opening Camera...
          </button>
        )}
        {selfieStatus === 'success' && (
          <button disabled className="bg-[#16c784] text-white px-6 py-2 rounded-lg text-sm font-bold flex items-center gap-2 cursor-not-allowed">
            <CheckCircle size={16} /> Verification Complete
          </button>
        )}
      </div>
    </div>
  );
}