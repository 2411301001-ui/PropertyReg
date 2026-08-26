import React from 'react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-primary text-slate-300 border-t border-slate-800 text-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 mb-12">
          {/* Col 1: Brand & Seal */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-secondary flex items-center justify-center text-white shadow">
                <span className="material-symbols-outlined fill text-2xl">account_balance</span>
              </div>
              <span className="font-bold text-2xl text-white tracking-tight">PropertyReg</span>
            </div>
            <p className="text-slate-400 text-sm max-w-sm leading-relaxed">
              Unified digital infrastructure for real-time property title management, blockchain-verified registration, and citizen encumbrance records.
            </p>
            <div className="flex items-center gap-3 text-xs text-slate-400 pt-2">
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-slate-800 border border-slate-700 text-emerald-400 font-medium">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
                API Server Active
              </span>
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-slate-800 border border-slate-700 text-blue-300">
                256-Bit SSL Encrypted
              </span>
            </div>
          </div>

          {/* Col 2: Citizen Services */}
          <div>
            <h4 className="font-semibold text-white uppercase text-xs tracking-wider mb-4">Citizen Services</h4>
            <ul className="space-y-2.5 text-xs text-slate-400">
              <li><Link to="/register" className="hover:text-white transition-colors">New Property Registration</Link></li>
              <li><Link to="/search" className="hover:text-white transition-colors">Search Land Records</Link></li>
              <li><Link to="/documents" className="hover:text-white transition-colors">Encumbrance Certificate (EC)</Link></li>
              <li><Link to="/verify-identity" className="hover:text-white transition-colors">e-KYC & Biometric Verify</Link></li>
              <li><Link to="/dashboard" className="hover:text-white transition-colors">Track Application Status</Link></li>
            </ul>
          </div>

          {/* Col 3: Guidelines & Legal */}
          <div>
            <h4 className="font-semibold text-white uppercase text-xs tracking-wider mb-4">Legal & Policy</h4>
            <ul className="space-y-2.5 text-xs text-slate-400">
              <li><a href="#rules" className="hover:text-white transition-colors">Registration Act, 1908</a></li>
              <li><a href="#stamp" className="hover:text-white transition-colors">State Stamp Duty Schedule</a></li>
              <li><a href="#rera" className="hover:text-white transition-colors">RERA Compliance Portal</a></li>
              <li><a href="#privacy" className="hover:text-white transition-colors">Data Privacy & Security</a></li>
              <li><a href="#dispute" className="hover:text-white transition-colors">Land Dispute Redressal</a></li>
            </ul>
          </div>

          {/* Col 4: Support & Contact */}
          <div>
            <h4 className="font-semibold text-white uppercase text-xs tracking-wider mb-4">Help & Support</h4>
            <div className="space-y-3 text-xs text-slate-400">
              <p className="flex items-center gap-2">
                <span className="material-symbols-outlined text-sm text-secondary">call</span>
                <span>Toll-Free: 1800-425-9999</span>
              </p>
              <p className="flex items-center gap-2">
                <span className="material-symbols-outlined text-sm text-secondary">mail</span>
                <span>support@propertyreg.gov.in</span>
              </p>
              <p className="flex items-center gap-2">
                <span className="material-symbols-outlined text-sm text-secondary">schedule</span>
                <span>Mon-Sat: 09:00 AM - 06:00 PM</span>
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} National Land Information & Digital Registration System. All Rights Reserved.</p>
          <div className="flex items-center gap-6">
            <a href="#terms" className="hover:text-slate-400 transition-colors">Terms of Service</a>
            <a href="#security" className="hover:text-slate-400 transition-colors">Security Policy</a>
            <a href="#accessibility" className="hover:text-slate-400 transition-colors">Accessibility</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
