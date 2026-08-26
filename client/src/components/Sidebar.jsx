import React from 'react';
import { Link, useLocation } from 'react-router-dom';

export default function Sidebar() {
  const location = useLocation();

  const links = [
    { name: 'Dashboard', path: '/dashboard', icon: 'dashboard' },
    { name: 'My Applications', path: '/dashboard#applications', icon: 'description' },
    { name: 'Document Locker', path: '/documents', icon: 'folder_shared' },
    { name: 'Property Search', path: '/search', icon: 'travel_explore' },
    { name: 'e-KYC Verification', path: '/verify-identity', icon: 'badge' },
    { name: 'New Registration', path: '/register', icon: 'add_task' },
  ];

  return (
    <aside className="w-64 bg-surface-container-low border-r border-outline-variant flex flex-col p-4 gap-2 flex-shrink-0 min-h-[calc(100vh-5rem)] hidden md:flex">
      {/* User profile capsule */}
      <div className="flex items-center gap-3 p-3 bg-white rounded-lg border border-outline-variant mb-4 shadow-sm">
        <div className="w-10 h-10 rounded-full bg-secondary/15 text-secondary flex items-center justify-center font-bold text-sm">
          DV
        </div>
        <div className="overflow-hidden">
          <h3 className="font-bold text-sm text-on-surface truncate">Devin Vance</h3>
          <p className="text-[11px] text-slate-500 flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
            KYC Verified (Aadhaar)
          </p>
        </div>
      </div>

      {/* Nav List */}
      <div className="flex flex-col gap-1 flex-1">
        <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 px-3 py-1">Citizen Services</p>
        {links.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <Link
              key={item.name}
              to={item.path}
              className={`flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-sm font-medium transition-all ${
                isActive
                  ? 'bg-secondary text-white shadow-sm font-semibold'
                  : 'text-slate-700 hover:bg-surface-variant hover:text-secondary'
              }`}
            >
              <span className="material-symbols-outlined text-lg">{item.icon}</span>
              <span>{item.name}</span>
            </Link>
          );
        })}
      </div>

      {/* Security Info Card */}
      <div className="p-3.5 rounded-lg bg-surface-container border border-outline-variant text-xs space-y-2">
        <div className="flex items-center gap-1.5 text-secondary font-semibold">
          <span className="material-symbols-outlined text-sm">lock</span>
          <span>Encrypted Session</span>
        </div>
        <p className="text-[11px] text-slate-600 leading-relaxed">
          All filings are signed with 4096-bit digital certificates according to IT Act 2000.
        </p>
      </div>
    </aside>
  );
}
