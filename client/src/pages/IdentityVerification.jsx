import React, { useState } from 'react';
import { verifyIdentity } from '../services/api';

export default function IdentityVerification() {
  const [aadhaarNumber, setAadhaarNumber] = useState('5421 8890 4102');
  const [fullName, setFullName] = useState('Devin Vance');
  const [dob, setDob] = useState('1988-06-14');
  const [otp, setOtp] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const [verifying, setVerifying] = useState(false);
  const [verificationResult, setVerificationResult] = useState(null);

  const handleSendOtp = () => {
    if (aadhaarNumber.replace(/\s/g, '').length === 12) {
      setOtpSent(true);
      setOtp('894102'); // Simulated OTP
    } else {
      alert('Please enter a valid 12-digit Aadhaar number');
    }
  };

  const handleVerify = async (e) => {
    e.preventDefault();
    try {
      setVerifying(true);
      const res = await verifyIdentity({
        aadhaarNumber,
        fullName,
        dob,
        otp
      });
      if (res.success) {
        setVerificationResult(res.data);
      }
    } catch (err) {
      alert('Verification Error: ' + err.message);
    } finally {
      setVerifying(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Header */}
      <div className="text-center space-y-2">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-secondary/10 text-secondary text-xs font-bold">
          <span className="material-symbols-outlined text-sm">badge</span>
          UIDAI Aadhaar e-KYC Gateway
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
          Citizen Identity & Biometric Verification
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 max-w-xl mx-auto">
          Authenticate your identity for seamless property registration, digital deed execution, and title ownership transfers.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
        {/* Verification Form (Col 7) */}
        <div className="md:col-span-7 bg-white p-6 sm:p-8 rounded-xl border border-outline-variant shadow-sm space-y-6">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <h3 className="font-bold text-base text-slate-900">Aadhaar Authentication Form</h3>
            <span className="text-[11px] font-semibold text-emerald-600 flex items-center gap-1">
              <span className="material-symbols-outlined text-xs">lock</span> Direct UIDAI Link
            </span>
          </div>

          <form onSubmit={handleVerify} className="space-y-4 text-xs">
            <div>
              <label className="block font-semibold text-slate-700 mb-1">Full Legal Name (as on Aadhaar)</label>
              <input
                type="text"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="w-full h-11 px-3 bg-slate-50 border border-slate-300 rounded-lg text-sm"
              />
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-1">Date of Birth</label>
              <input
                type="date"
                required
                value={dob}
                onChange={(e) => setDob(e.target.value)}
                className="w-full h-11 px-3 bg-slate-50 border border-slate-300 rounded-lg text-sm"
              />
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-1">12-Digit Aadhaar Number / VID</label>
              <div className="flex gap-2">
                <input
                  type="text"
                  required
                  value={aadhaarNumber}
                  onChange={(e) => setAadhaarNumber(e.target.value)}
                  placeholder="XXXX XXXX XXXX"
                  className="flex-1 h-11 px-3 bg-slate-50 border border-slate-300 rounded-lg font-mono text-sm tracking-wider"
                />
                <button
                  type="button"
                  onClick={handleSendOtp}
                  className="px-4 bg-slate-100 border border-slate-300 hover:bg-slate-200 text-slate-700 font-semibold rounded-lg shrink-0 text-xs"
                >
                  {otpSent ? 'Resend OTP' : 'Send OTP'}
                </button>
              </div>
            </div>

            {otpSent && (
              <div className="p-4 bg-blue-50 border border-blue-200 rounded-xl space-y-2 animate-in fade-in">
                <div className="flex justify-between items-center">
                  <span className="font-semibold text-blue-900">Enter OTP sent to registered mobile:</span>
                  <span className="text-[10px] text-blue-700 font-mono">Demo OTP: 894102</span>
                </div>
                <input
                  type="text"
                  value={otp}
                  onChange={(e) => setOtp(e.target.value)}
                  placeholder="6-Digit OTP"
                  className="w-full h-11 px-3 bg-white border border-blue-300 rounded-lg font-mono text-sm tracking-widest text-center"
                />
              </div>
            )}

            <button
              type="submit"
              disabled={verifying || !otpSent}
              className="w-full py-3 bg-secondary text-white font-bold rounded-lg hover:bg-secondary-container transition-all flex items-center justify-center gap-2 shadow disabled:opacity-50 text-sm"
            >
              {verifying ? (
                <>
                  <span className="material-symbols-outlined text-sm animate-spin">progress_activity</span>
                  <span>Verifying with UIDAI Central Vault...</span>
                </>
              ) : (
                <>
                  <span className="material-symbols-outlined text-sm">fingerprint</span>
                  <span>Verify Identity & Authenticate</span>
                </>
              )}
            </button>
          </form>
        </div>

        {/* Status / Output Preview (Col 5) */}
        <div className="md:col-span-5 space-y-4">
          <div className="bg-primary text-white p-6 rounded-xl space-y-4 shadow-lg">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center text-white">
                <span className="material-symbols-outlined text-xl">security</span>
              </div>
              <div>
                <h4 className="font-bold text-sm">Security & Privacy</h4>
                <p className="text-[11px] text-slate-300">Biometric Tokenization</p>
              </div>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">
              In accordance with Aadhaar Act Regulations, biometric fingerprints and iris data are never stored locally. Only a cryptographic compliance token is issued.
            </p>
          </div>

          {verificationResult && (
            <div className="bg-emerald-50 border border-emerald-300 p-6 rounded-xl space-y-3 animate-in zoom-in-95 duration-200">
              <div className="flex items-center gap-2 text-emerald-800 font-bold text-sm">
                <span className="material-symbols-outlined text-xl text-emerald-600">verified</span>
                <span>e-KYC Successfully Verified!</span>
              </div>

              <div className="space-y-1.5 text-xs text-slate-700 pt-2 border-t border-emerald-200">
                <p className="flex justify-between">
                  <span className="text-slate-500">UIDAI Ref:</span>
                  <span className="font-mono font-bold">{verificationResult.verificationId}</span>
                </p>
                <p className="flex justify-between">
                  <span className="text-slate-500">Name Match:</span>
                  <span className="font-semibold">{verificationResult.nameMatched}</span>
                </p>
                <p className="flex justify-between">
                  <span className="text-slate-500">Aadhaar Token:</span>
                  <span className="font-mono">{verificationResult.aadhaarMasked}</span>
                </p>
                <p className="flex justify-between">
                  <span className="text-slate-500">Match Confidence:</span>
                  <span className="font-bold text-emerald-700">{verificationResult.biometricMatchScore}</span>
                </p>
              </div>

              <div className="pt-2 text-[10px] text-slate-500 font-mono break-all">
                Hash Seal: {verificationResult.certificateHash}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
