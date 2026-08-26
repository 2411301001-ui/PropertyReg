import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

export default function Navbar({ onOpenCalculator }) {
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Citizen Dashboard', path: '/dashboard' },
    { name: 'Property Search', path: '/search' },
    { name: 'Document Center', path: '/documents' },
    { name: 'e-KYC Verify', path: '/verify-identity' },
  ];

  return (
    <header className="bg-surface-container-lowest border-b border-outline-variant sticky top-0 z-50 transition-all duration-200">
      {/* Top Govt. Trust Bar */}
      <div className="bg-primary text-white text-xs py-1 px-4 sm:px-8 flex justify-between items-center tracking-wide">
        <div className="flex items-center gap-2">
          <span className="material-symbols-outlined text-sm text-tertiary-fixed">verified_user</span>
          <span className="font-medium">Official Digital Land Records & Property Registration Portal</span>
        </div>
        <div className="hidden sm:flex items-center gap-4 text-[11px] text-slate-300">
          <span>24/7 Helpline: 1800-425-9999</span>
          <span className="text-slate-500">|</span>
          <span>UIDAI & CERSAI Integrated</span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex justify-between items-center">
        {/* Brand */}
        <Link to="/" className="flex items-center gap-3 group">
          <div className="w-10 h-10 rounded-lg bg-secondary/10 border border-secondary/20 flex items-center justify-center text-secondary group-hover:bg-secondary group-hover:text-white transition-all shadow-sm">
            <span className="material-symbols-outlined fill text-2xl">account_balance</span>
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="font-bold text-xl tracking-tight text-primary">PropertyReg</span>
              <span className="text-[10px] uppercase font-bold tracking-wider px-1.5 py-0.5 rounded bg-secondary/10 text-secondary border border-secondary/20">Gov 2.0</span>
            </div>
            <p className="text-[11px] text-slate-500 font-medium">Department of Land Records & Registration</p>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-1">
          {navLinks.map((link) => {
            const isActive = location.pathname === link.path;
            return (
              <Link
                key={link.path}
                to={link.path}
                className={`px-3.5 py-2 rounded-md text-sm font-semibold transition-colors ${
                  isActive
                    ? 'text-secondary bg-secondary/5 font-bold'
                    : 'text-slate-700 hover:text-secondary hover:bg-slate-50'
                }`}
              >
                {link.name}
              </Link>
            );
          })}
          {onOpenCalculator && (
            <button
              onClick={onOpenCalculator}
              className="px-3.5 py-2 rounded-md text-sm font-semibold text-slate-700 hover:text-secondary hover:bg-slate-50 transition-colors flex items-center gap-1.5"
            >
              <span className="material-symbols-outlined text-sm text-secondary">calculate</span>
              Fee Calculator
            </button>
          )}
        </nav>

        {/* Action Buttons */}
        <div className="hidden md:flex items-center gap-3">
          <Link
            to="/dashboard"
            className="px-3.5 py-2 rounded-lg border border-slate-300 text-slate-700 text-sm font-semibold hover:bg-slate-50 hover:border-slate-400 transition-all flex items-center gap-1.5"
          >
            <span className="material-symbols-outlined text-sm">person</span>
            Citizen Login
          </Link>
          <Link
            to="/register"
            className="px-4 py-2 rounded-lg bg-secondary text-white text-sm font-semibold hover:bg-secondary-container transition-all shadow-sm hover:shadow flex items-center gap-1.5"
          >
            <span className="material-symbols-outlined text-sm">add_circle</span>
            Start Registration
          </Link>
        </div>

        {/* Mobile menu trigger */}
        <div className="flex lg:hidden items-center gap-2">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-lg text-slate-600 hover:bg-slate-100 focus:outline-none"
            aria-label="Toggle Navigation"
          >
            <span className="material-symbols-outlined">{mobileMenuOpen ? 'close' : 'menu'}</span>
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-outline-variant bg-white px-4 pt-2 pb-6 space-y-2 shadow-lg">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2.5 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-100 hover:text-secondary"
            >
              {link.name}
            </Link>
          ))}
          {onOpenCalculator && (
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenCalculator();
              }}
              className="w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-100 hover:text-secondary flex items-center gap-2"
            >
              <span className="material-symbols-outlined text-sm">calculate</span>
              Fee Calculator
            </button>
          )}
          <div className="pt-3 border-t border-slate-100 flex flex-col gap-2">
            <Link
              to="/dashboard"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full text-center px-4 py-2.5 rounded-lg border border-slate-300 text-sm font-semibold text-slate-700"
            >
              Citizen Login
            </Link>
            <Link
              to="/register"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full text-center px-4 py-2.5 rounded-lg bg-secondary text-white text-sm font-semibold"
            >
              Start Property Registration
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
