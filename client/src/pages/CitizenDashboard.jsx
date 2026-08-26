import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import { fetchApplications, fetchProperties } from '../services/api';

export default function CitizenDashboard({ onOpenCalculator }) {
  const [applications, setApplications] = useState([]);
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([fetchApplications(), fetchProperties()])
      .then(([appRes, propRes]) => {
        if (appRes.success) setApplications(appRes.data);
        if (propRes.success) setProperties(propRes.data);
      })
      .catch(err => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="flex bg-background min-h-[calc(100vh-5rem)]">
      <Sidebar />

      {/* Main Content Area */}
      <main className="flex-1 p-4 sm:p-6 lg:p-8 space-y-8 max-w-6xl">
        {/* Welcome Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-xl border border-outline-variant shadow-sm">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <h1 className="text-xl sm:text-2xl font-bold text-slate-900">Welcome, Devin Vance</h1>
              <span className="px-2 py-0.5 rounded-full text-[11px] font-bold bg-emerald-100 text-emerald-700 border border-emerald-200">
                Aadhaar e-KYC Active
              </span>
            </div>
            <p className="text-xs sm:text-sm text-slate-500">
              Manage your registered land titles, track in-progress filings, and access official deeds.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <Link
              to="/register"
              className="px-4 py-2.5 bg-secondary text-white text-xs sm:text-sm font-semibold rounded-lg hover:bg-secondary-container transition-colors shadow-sm flex items-center gap-1.5"
            >
              <span className="material-symbols-outlined text-base">add_circle</span>
              New Registration
            </Link>
          </div>
        </div>

        {/* Action Required Banner if pending payment */}
        {applications.some(a => a.status === 'Pending Payment') && (
          <div className="p-4 rounded-xl bg-amber-50 border border-amber-200 flex items-start justify-between gap-4">
            <div className="flex items-start gap-3">
              <span className="material-symbols-outlined text-amber-600 mt-0.5">warning</span>
              <div>
                <h4 className="text-sm font-bold text-amber-900">Action Required: Pending Stamp Duty Payment</h4>
                <p className="text-xs text-amber-800 mt-0.5">
                  Application <strong className="font-mono">APP-2026-88120</strong> (Oakwood Plot 44-B) is awaiting payment of ₹ 5,95,000 before Sub-Registrar review.
                </p>
              </div>
            </div>
            <Link
              to="/register"
              className="px-3 py-1.5 bg-amber-600 text-white rounded text-xs font-semibold hover:bg-amber-700 transition-colors shrink-0"
            >
              Pay Online
            </Link>
          </div>
        )}

        {/* Quick KPI Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="bg-white p-5 rounded-xl border border-outline-variant shadow-sm space-y-1">
            <div className="flex justify-between items-center text-slate-500 text-xs font-medium">
              <span>Active Applications</span>
              <span className="material-symbols-outlined text-secondary">pending_actions</span>
            </div>
            <p className="text-2xl font-bold text-slate-900">
              {applications.filter(a => a.status !== 'Approved').length}
            </p>
            <p className="text-[11px] text-slate-400">1 awaiting Sub-Registrar sign</p>
          </div>

          <div className="bg-white p-5 rounded-xl border border-outline-variant shadow-sm space-y-1">
            <div className="flex justify-between items-center text-slate-500 text-xs font-medium">
              <span>Verified Properties Owned</span>
              <span className="material-symbols-outlined text-emerald-600">apartment</span>
            </div>
            <p className="text-2xl font-bold text-slate-900">{properties.length}</p>
            <p className="text-[11px] text-emerald-600 font-medium">All titles clear & verified</p>
          </div>

          <div className="bg-white p-5 rounded-xl border border-outline-variant shadow-sm space-y-1">
            <div className="flex justify-between items-center text-slate-500 text-xs font-medium">
              <span>Digital Locker Documents</span>
              <span className="material-symbols-outlined text-purple-600">folder_shared</span>
            </div>
            <p className="text-2xl font-bold text-slate-900">8 Files</p>
            <p className="text-[11px] text-slate-400">4 SHA-256 signed deeds</p>
          </div>
        </div>

        {/* Section 1: In-Progress Applications */}
        <section className="space-y-4" id="applications">
          <div className="flex justify-between items-center">
            <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
              <span className="material-symbols-outlined text-secondary text-xl">hourglass_top</span>
              Registration Applications
            </h2>
            <span className="text-xs text-slate-500">{applications.length} total filings</span>
          </div>

          {loading ? (
            <div className="p-8 text-center bg-white rounded-xl border border-slate-200 text-xs text-slate-500">
              Loading applications...
            </div>
          ) : (
            <div className="space-y-3">
              {applications.map((app) => (
                <div
                  key={app.id}
                  className="bg-white rounded-xl border border-outline-variant p-5 shadow-sm space-y-4 hover:border-secondary/40 transition-all"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-slate-100">
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="font-bold text-sm sm:text-base text-slate-900">{app.propertyTitle}</h3>
                        <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                          app.status === 'Approved'
                            ? 'bg-emerald-100 text-emerald-800'
                            : app.status === 'Pending Payment'
                            ? 'bg-amber-100 text-amber-800'
                            : 'bg-blue-100 text-blue-800'
                        }`}>
                          {app.status}
                        </span>
                      </div>
                      <p className="text-xs text-slate-500 font-mono mt-0.5">
                        App ID: {app.id} | Survey: {app.surveyNumber} | Office: {app.subRegistrarOffice}
                      </p>
                    </div>

                    <div className="text-right sm:text-right">
                      <span className="text-xs text-slate-400 block">Estimated Valuation</span>
                      <span className="text-sm font-bold text-slate-800">
                        ₹ {Number(app.estimatedValuation).toLocaleString('en-IN')}
                      </span>
                    </div>
                  </div>

                  {/* Progress Bar & Current Stage */}
                  <div className="space-y-1.5">
                    <div className="flex justify-between text-xs font-semibold">
                      <span className="text-slate-700 flex items-center gap-1.5">
                        <span className="material-symbols-outlined text-sm text-secondary">sync</span>
                        Current Stage: {app.stage}
                      </span>
                      <span className="text-secondary font-mono">{app.progress}%</span>
                    </div>
                    <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                      <div
                        className={`h-full transition-all duration-500 ${
                          app.progress === 100 ? 'bg-emerald-500' : 'bg-secondary'
                        }`}
                        style={{ width: `${app.progress}%` }}
                      ></div>
                    </div>
                  </div>

                  {/* Footer Meta & Action */}
                  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 pt-2 text-xs">
                    <div className="text-slate-500 space-x-2">
                      <span>Submitted: <strong>{app.submissionDate}</strong></span>
                      <span>•</span>
                      <span>Action: <strong className="text-slate-700">{app.actionRequired}</strong></span>
                    </div>
                    <div className="flex items-center gap-2 w-full sm:w-auto">
                      {app.status === 'Approved' ? (
                        <Link
                          to={`/certificate/PROP-KA-2024-8842`}
                          className="px-3 py-1.5 bg-emerald-600 text-white rounded-lg text-xs font-semibold hover:bg-emerald-700 transition-colors flex items-center gap-1"
                        >
                          <span className="material-symbols-outlined text-sm">workspace_premium</span>
                          View Certificate
                        </Link>
                      ) : (
                        <button
                          onClick={() => alert(`Checking application status for ${app.id}... Sub-Registrar queue position: #2`)}
                          className="px-3 py-1.5 border border-slate-300 text-slate-700 rounded-lg text-xs font-semibold hover:bg-slate-50 transition-colors"
                        >
                          Track Live Queue
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Section 2: Registered Properties Portfolio */}
        <section className="space-y-4">
          <div className="flex justify-between items-center">
            <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
              <span className="material-symbols-outlined text-secondary text-xl">home_work</span>
              Registered Property Holdings
            </h2>
            <Link to="/search" className="text-xs font-semibold text-secondary hover:underline">
              Search All Deeds →
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {properties.map((prop) => (
              <div
                key={prop.id}
                className="bg-white rounded-xl border border-outline-variant p-5 shadow-sm space-y-4 hover:shadow-md transition-all"
              >
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-bold text-slate-900 text-sm">{prop.title}</h3>
                    <p className="text-xs text-slate-500 font-mono mt-0.5">{prop.id} • {prop.propertyType}</p>
                  </div>
                  <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-100 text-emerald-800 border border-emerald-200">
                    {prop.status}
                  </span>
                </div>

                <div className="space-y-1.5 text-xs text-slate-600 bg-slate-50 p-3 rounded-lg border border-slate-100">
                  <p className="flex justify-between">
                    <span className="text-slate-400">Survey / CTS No:</span>
                    <span className="font-semibold text-slate-800 font-mono">{prop.surveyNumber}</span>
                  </p>
                  <p className="flex justify-between">
                    <span className="text-slate-400">Area:</span>
                    <span className="font-semibold text-slate-800">{prop.areaSqFt} Sq.Ft</span>
                  </p>
                  <p className="flex justify-between">
                    <span className="text-slate-400">Registered Deed:</span>
                    <span className="font-semibold text-slate-800 font-mono">{prop.deedNumber}</span>
                  </p>
                  <p className="flex justify-between">
                    <span className="text-slate-400">Encumbrance:</span>
                    <span className="font-semibold text-emerald-600">{prop.encumbranceStatus}</span>
                  </p>
                </div>

                <div className="flex justify-between items-center pt-2">
                  <span className="text-xs text-slate-400">Value: <strong className="text-slate-900 font-bold">₹ {(prop.marketValue / 100000).toFixed(1)} Lakhs</strong></span>
                  <Link
                    to={`/certificate/${prop.id}`}
                    className="px-3 py-1.5 bg-secondary text-white rounded-lg text-xs font-semibold hover:bg-secondary-container transition-colors flex items-center gap-1 shadow-sm"
                  >
                    <span className="material-symbols-outlined text-sm">verified_user</span>
                    Digital Title Certificate
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
