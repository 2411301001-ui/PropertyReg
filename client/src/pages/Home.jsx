import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { fetchPortalStats } from '../services/api';

export default function Home({ onOpenCalculator }) {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [stats, setStats] = useState({
    totalRegisteredProperties: 489201,
    totalRegistrationsThisMonth: 14250,
    averageTurnaroundDays: 2.8,
    digitizedDeedsCount: 1850000,
    securityScore: '99.98%'
  });
  const [openFaq, setOpenFaq] = useState(null);

  useEffect(() => {
    fetchPortalStats()
      .then(res => {
        if (res.success) setStats(res.data);
      })
      .catch(() => {});
  }, []);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
    } else {
      navigate('/search');
    }
  };

  const faqs = [
    {
      q: "What documents are mandatory for registering a residential property?",
      a: "Mandatory documents include: 1) Original Sale Deed / Conveyance Deed, 2) Encumbrance Certificate (EC) for the last 15 years, 3) Property Tax Receipts, 4) Cadastral/Survey Map (Katha/Patta), 5) Aadhaar card & PAN of both Buyer & Seller, and 6) Building sanction plan."
    },
    {
      q: "How does the online e-KYC and biometric identity verification work?",
      a: "PropertyReg interfaces directly with the UIDAI Aadhaar verification gateway. You can perform instant e-KYC using OTP or biometric verification, ensuring authenticated signatory credentials and preventing fraudulent impersonation."
    },
    {
      q: "Can I download and verify the legal validity of the digital property certificate?",
      a: "Yes! Every registered property deed generates an official Digital Certificate of Ownership embedded with an immutable cryptographic SHA-256 hash seal and a QR code verifiable by any bank, legal authority, or registrar."
    },
    {
      q: "What is the typical turnaround time for Sub-Registrar approval?",
      a: "With complete digital verification and online stamp duty payment, applications are processed and digitally signed by the Sub-Registrar within 48 to 72 hours."
    }
  ];

  return (
    <div className="space-y-16 pb-16">
      {/* Hero Section */}
      <section className="relative pt-12 pb-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto grid-bg border-b border-outline-variant/60">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Hero Copy & Search */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-surface-container-low border border-outline-variant rounded-full">
              <span className="material-symbols-outlined text-secondary text-base">gpp_good</span>
              <span className="text-xs font-semibold text-slate-700">Official Government Land Registration Portal</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight">
              Register Your Property <span className="text-secondary">Digitally & Securely</span>
            </h1>

            <p className="text-base sm:text-lg text-slate-600 max-w-2xl leading-relaxed">
              Experience transparent, blockchain-anchored land title registration. Upload deeds, complete instant e-KYC, pay stamp duty, and download certified ownership titles from anywhere.
            </p>

            {/* Quick Action CTAs */}
            <div className="flex flex-wrap gap-4 pt-2">
              <Link
                to="/register"
                className="px-6 py-3.5 bg-secondary text-white font-semibold rounded-lg hover:bg-secondary-container transition-all shadow-md hover:shadow-lg flex items-center gap-2 group"
              >
                <span>Start Property Registration</span>
                <span className="material-symbols-outlined text-lg group-hover:translate-x-1 transition-transform">arrow_forward</span>
              </Link>
              <Link
                to="/search"
                className="px-6 py-3.5 border border-slate-300 bg-white text-slate-800 font-semibold rounded-lg hover:bg-slate-50 transition-all shadow-sm flex items-center gap-2"
              >
                <span className="material-symbols-outlined text-slate-600 text-lg">search</span>
                <span>Search Property Registry</span>
              </Link>
            </div>

            {/* Quick Search Bar */}
            <form onSubmit={handleSearchSubmit} className="pt-2">
              <div className="bg-white border border-slate-300 rounded-xl p-2 flex items-center shadow-md focus-within:ring-2 focus-within:ring-secondary focus-within:border-secondary transition-all">
                <span className="material-symbols-outlined text-slate-400 px-3">manage_search</span>
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search by Survey No, Property ID (e.g. PROP-KA-2024), Address or Owner..."
                  className="flex-1 bg-transparent border-none text-sm text-slate-900 placeholder-slate-400 focus:outline-none"
                />
                <button
                  type="submit"
                  className="px-5 py-2.5 bg-secondary text-white text-xs font-semibold rounded-lg hover:bg-secondary-container transition-colors shrink-0"
                >
                  Locate Title
                </button>
              </div>
            </form>
          </div>

          {/* Right Column: Hero Visual Showcase */}
          <div className="lg:col-span-5 relative">
            <div className="relative h-[420px] rounded-2xl overflow-hidden border border-outline-variant bg-gradient-to-tr from-slate-900 via-primary to-slate-800 shadow-2xl p-6 flex flex-col justify-between text-white">
              {/* Top Card Badge */}
              <div className="flex justify-between items-start">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-secondary flex items-center justify-center text-white">
                    <span className="material-symbols-outlined fill text-2xl">account_balance</span>
                  </div>
                  <div>
                    <p className="font-bold text-sm">State Digital Title Vault</p>
                    <p className="text-[11px] text-slate-300">Live Registry Ledger</p>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-400/30 text-emerald-300 text-xs font-semibold">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                  Active Node
                </span>
              </div>

              {/* Hologram Card Preview */}
              <div className="p-4 rounded-xl bg-white/10 backdrop-blur-md border border-white/20 space-y-3 shadow-lg">
                <div className="flex justify-between items-center text-xs">
                  <span className="text-slate-300">Deed Certificate ID:</span>
                  <span className="font-mono font-bold text-secondary-fixed">DEED/BLR/2024/99120</span>
                </div>
                <div className="flex justify-between items-center text-xs">
                  <span className="text-slate-300">Title Holder:</span>
                  <span className="font-semibold text-white">Devin Vance</span>
                </div>
                <div className="flex justify-between items-center text-xs">
                  <span className="text-slate-300">Survey No:</span>
                  <span className="font-mono text-emerald-400 font-bold">SY-142/3B (Indiranagar)</span>
                </div>
                <div className="pt-2 border-t border-white/10 flex justify-between items-center text-[11px]">
                  <span className="text-slate-300">Encumbrance Check:</span>
                  <span className="text-emerald-300 font-semibold flex items-center gap-1">
                    <span className="material-symbols-outlined text-sm">check_circle</span>
                    Clear Title (No Liens)
                  </span>
                </div>
              </div>

              {/* Floating Live Verification Progress */}
              <div className="bg-white/15 backdrop-blur-md rounded-xl p-3 border border-white/20 flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-full bg-emerald-500/20 border border-emerald-400 flex items-center justify-center text-emerald-400">
                    <span className="material-symbols-outlined text-base">verified</span>
                  </div>
                  <div>
                    <p className="text-xs font-semibold">Automated Verification</p>
                    <p className="text-[10px] text-slate-300">AI Deed Scanner + Aadhaar e-KYC</p>
                  </div>
                </div>
                <span className="text-xs font-mono font-bold text-emerald-300">100% SECURE</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4 Quick Services Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10 space-y-2">
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">Key Citizen Services</h2>
          <p className="text-sm text-slate-600">Access instant digital tools for transparent property ownership and registration.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Card 1 */}
          <Link
            to="/register"
            className="p-6 bg-white rounded-xl border border-slate-200 hover:border-secondary/50 hover:shadow-lg transition-all group flex flex-col justify-between"
          >
            <div className="space-y-3">
              <div className="w-12 h-12 rounded-xl bg-blue-50 text-secondary flex items-center justify-center group-hover:bg-secondary group-hover:text-white transition-colors">
                <span className="material-symbols-outlined text-2xl">add_home</span>
              </div>
              <h3 className="font-bold text-base text-slate-900 group-hover:text-secondary transition-colors">
                New Property Registration
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Step-by-step digital application for flats, plots, houses, and commercial property deeds.
              </p>
            </div>
            <div className="pt-4 flex items-center gap-1 text-xs font-semibold text-secondary">
              <span>Apply Online</span>
              <span className="material-symbols-outlined text-sm">chevron_right</span>
            </div>
          </Link>

          {/* Card 2 */}
          <Link
            to="/documents"
            className="p-6 bg-white rounded-xl border border-slate-200 hover:border-secondary/50 hover:shadow-lg transition-all group flex flex-col justify-between"
          >
            <div className="space-y-3">
              <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center group-hover:bg-emerald-600 group-hover:text-white transition-colors">
                <span className="material-symbols-outlined text-2xl">verified</span>
              </div>
              <h3 className="font-bold text-base text-slate-900 group-hover:text-emerald-600 transition-colors">
                Encumbrance Certificate (EC)
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Check and download certified 15 to 30-year liability and loan status on any land parcel.
              </p>
            </div>
            <div className="pt-4 flex items-center gap-1 text-xs font-semibold text-emerald-600">
              <span>View EC Records</span>
              <span className="material-symbols-outlined text-sm">chevron_right</span>
            </div>
          </Link>

          {/* Card 3 */}
          <button
            onClick={onOpenCalculator}
            className="text-left p-6 bg-white rounded-xl border border-slate-200 hover:border-secondary/50 hover:shadow-lg transition-all group flex flex-col justify-between"
          >
            <div className="space-y-3">
              <div className="w-12 h-12 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center group-hover:bg-amber-600 group-hover:text-white transition-colors">
                <span className="material-symbols-outlined text-2xl">calculate</span>
              </div>
              <h3 className="font-bold text-base text-slate-900 group-hover:text-amber-600 transition-colors">
                Stamp Duty Calculator
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Accurately calculate state stamp duty, cess, and registration fees before application.
              </p>
            </div>
            <div className="pt-4 flex items-center gap-1 text-xs font-semibold text-amber-600">
              <span>Calculate Fees</span>
              <span className="material-symbols-outlined text-sm">chevron_right</span>
            </div>
          </button>

          {/* Card 4 */}
          <Link
            to="/search"
            className="p-6 bg-white rounded-xl border border-slate-200 hover:border-secondary/50 hover:shadow-lg transition-all group flex flex-col justify-between"
          >
            <div className="space-y-3">
              <div className="w-12 h-12 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center group-hover:bg-purple-600 group-hover:text-white transition-colors">
                <span className="material-symbols-outlined text-2xl">travel_explore</span>
              </div>
              <h3 className="font-bold text-base text-slate-900 group-hover:text-purple-600 transition-colors">
                Public Registry Search
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Locate verified registered deeds, survey numbers, and ownership history across states.
              </p>
            </div>
            <div className="pt-4 flex items-center gap-1 text-xs font-semibold text-purple-600">
              <span>Search Database</span>
              <span className="material-symbols-outlined text-sm">chevron_right</span>
            </div>
          </Link>
        </div>
      </section>

      {/* Step-by-Step Registration Roadmap */}
      <section className="bg-surface-container-low py-14 border-y border-outline-variant">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12 space-y-2">
            <span className="text-xs uppercase font-bold text-secondary tracking-wider">Streamlined 4-Step Process</span>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">How Digital Registration Works</h2>
            <p className="text-sm text-slate-600">From document upload to receiving your digitally signed ownership certificate.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 relative">
            {/* Step 1 */}
            <div className="bg-white p-6 rounded-xl border border-slate-200 space-y-3 relative">
              <div className="w-10 h-10 rounded-full bg-secondary text-white font-bold flex items-center justify-center text-sm shadow">
                1
              </div>
              <h4 className="font-bold text-slate-900 text-sm">Property & Parties Entry</h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                Enter Survey Number, dimensions, boundary details, and buyer/seller Aadhaar information.
              </p>
            </div>

            {/* Step 2 */}
            <div className="bg-white p-6 rounded-xl border border-slate-200 space-y-3 relative">
              <div className="w-10 h-10 rounded-full bg-secondary text-white font-bold flex items-center justify-center text-sm shadow">
                2
              </div>
              <h4 className="font-bold text-slate-900 text-sm">AI Document Scan & e-KYC</h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                Upload sale deed and tax receipts. Automated OCR extracts details while UIDAI e-KYC confirms parties.
              </p>
            </div>

            {/* Step 3 */}
            <div className="bg-white p-6 rounded-xl border border-slate-200 space-y-3 relative">
              <div className="w-10 h-10 rounded-full bg-secondary text-white font-bold flex items-center justify-center text-sm shadow">
                3
              </div>
              <h4 className="font-bold text-slate-900 text-sm">Stamp Duty E-Payment</h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                Pay calculated stamp duty and registration fees securely through integrated government cyber treasury.
              </p>
            </div>

            {/* Step 4 */}
            <div className="bg-white p-6 rounded-xl border border-slate-200 space-y-3 relative">
              <div className="w-10 h-10 rounded-full bg-emerald-600 text-white font-bold flex items-center justify-center text-sm shadow">
                4
              </div>
              <h4 className="font-bold text-slate-900 text-sm">Digital Deed Issuance</h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                Sub-Registrar digitally signs the deed with 4096-bit crypto seal. Download certificate with QR verification.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Live Statistics Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-primary text-white rounded-2xl p-8 sm:p-12 shadow-xl">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center divide-y lg:divide-y-0 lg:divide-x divide-slate-800">
            <div className="space-y-1">
              <p className="text-3xl sm:text-4xl font-extrabold text-secondary-fixed">
                {stats.totalRegisteredProperties.toLocaleString('en-IN')}+
              </p>
              <p className="text-xs font-medium text-slate-300">Registered Land Titles</p>
            </div>

            <div className="space-y-1 pt-4 lg:pt-0">
              <p className="text-3xl sm:text-4xl font-extrabold text-emerald-400">
                {stats.totalRegistrationsThisMonth.toLocaleString('en-IN')}
              </p>
              <p className="text-xs font-medium text-slate-300">Filings This Month</p>
            </div>

            <div className="space-y-1 pt-4 lg:pt-0">
              <p className="text-3xl sm:text-4xl font-extrabold text-blue-300">
                {stats.averageTurnaroundDays} Days
              </p>
              <p className="text-xs font-medium text-slate-300">Avg. Turnaround Time</p>
            </div>

            <div className="space-y-1 pt-4 lg:pt-0">
              <p className="text-3xl sm:text-4xl font-extrabold text-purple-300">
                {stats.securityScore}
              </p>
              <p className="text-xs font-medium text-slate-300">Security & Integrity Score</p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Accordion Section */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-2 mb-8">
          <h2 className="text-2xl font-bold text-slate-900">Frequently Asked Questions</h2>
          <p className="text-sm text-slate-600">Everything you need to know about the digital registration workflow.</p>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, idx) => (
            <div
              key={idx}
              className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm transition-all"
            >
              <button
                onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                className="w-full px-6 py-4 text-left flex justify-between items-center gap-4 hover:bg-slate-50 transition-colors"
              >
                <span className="font-semibold text-sm text-slate-900">{faq.q}</span>
                <span className="material-symbols-outlined text-slate-500 transform transition-transform duration-200">
                  {openFaq === idx ? 'keyboard_arrow_up' : 'keyboard_arrow_down'}
                </span>
              </button>
              {openFaq === idx && (
                <div className="px-6 pb-5 pt-1 text-xs sm:text-sm text-slate-600 border-t border-slate-100 leading-relaxed bg-slate-50/50">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
