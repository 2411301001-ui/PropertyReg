import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { fetchCertificate } from '../services/api';

export default function PropertyCertificate() {
  const { id } = useParams();
  const [certData, setCertData] = useState(null);
  const [loading, setLoading] = useState(true);

  const targetId = id || 'PROP-KA-2024-8842';

  useEffect(() => {
    fetchCertificate(targetId)
      .then(res => {
        if (res.success) setCertData(res.data);
      })
      .catch(err => console.error(err))
      .finally(() => setLoading(false));
  }, [targetId]);

  if (loading) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20 text-center text-slate-500">
        <span className="material-symbols-outlined text-4xl text-secondary animate-spin mb-2 block">
          progress_activity
        </span>
        Generating verified cryptographic deed certificate...
      </div>
    );
  }

  if (!certData) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20 text-center space-y-4">
        <p className="text-lg font-bold text-slate-800">Certificate not found for ID {targetId}</p>
        <Link to="/search" className="px-4 py-2 bg-secondary text-white rounded-lg text-sm font-semibold">
          Back to Search
        </Link>
      </div>
    );
  }

  const { property, digitalSignature } = certData;

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-6">
      {/* Top Action Bar (hidden on print) */}
      <div className="no-print flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-4 rounded-xl border border-outline-variant shadow-sm">
        <Link to="/dashboard" className="text-xs font-semibold text-secondary hover:underline flex items-center gap-1">
          <span className="material-symbols-outlined text-sm">arrow_back</span>
          Back to Citizen Dashboard
        </Link>
        <div className="flex items-center gap-3">
          <button
            onClick={() => window.print()}
            className="px-4 py-2 bg-secondary text-white rounded-lg text-xs font-semibold hover:bg-secondary-container transition-colors flex items-center gap-1.5 shadow-sm"
          >
            <span className="material-symbols-outlined text-sm">print</span>
            Print / Save as PDF
          </button>
        </div>
      </div>

      {/* Official Certificate Card */}
      <div className="bg-white border-4 border-double border-slate-700 rounded-2xl p-8 sm:p-12 shadow-xl relative overflow-hidden text-slate-900 font-serif space-y-8">
        {/* Watermark */}
        <div className="absolute inset-0 pointer-events-none flex items-center justify-center opacity-[0.03] select-none">
          <span className="text-8xl font-black text-slate-900 rotate-[-30deg]">OFFICIAL GOVT DEED</span>
        </div>

        {/* Certificate Header */}
        <div className="text-center space-y-3 pb-6 border-b-2 border-slate-300 relative">
          <div className="w-16 h-16 mx-auto rounded-full bg-slate-900 text-white flex items-center justify-center shadow">
            <span className="material-symbols-outlined fill text-3xl">account_balance</span>
          </div>
          <div>
            <h3 className="text-xs font-sans uppercase font-bold tracking-widest text-slate-600">
              GOVERNMENT OF INDIA • DEPARTMENT OF STAMPS & REGISTRATION
            </h3>
            <h1 className="text-2xl sm:text-3xl font-bold font-serif text-slate-950 mt-1 tracking-tight">
              CERTIFICATE OF PROPERTY OWNERSHIP & TITLE DEED
            </h1>
            <p className="text-xs font-sans text-slate-500 font-medium mt-1">
              Issued under Section 60 of the Indian Registration Act, 1908
            </p>
          </div>
        </div>

        {/* Certificate Number & QR Header */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 bg-slate-50 p-4 rounded-xl border border-slate-200 font-sans text-xs">
          <div>
            <p className="text-slate-500">Certificate Reference Number:</p>
            <p className="font-mono font-bold text-sm text-secondary">{certData.certificateNumber}</p>
            <p className="text-[11px] text-slate-500 mt-0.5">Date of Registration: {certData.issuedDate}</p>
          </div>

          {/* QR Code Stamp Box */}
          <div className="flex items-center gap-3 bg-white p-2.5 rounded-lg border border-slate-300 shadow-sm shrink-0">
            <div className="w-14 h-14 bg-slate-900 text-white flex items-center justify-center font-mono text-[9px] text-center p-1 rounded">
              [QR VERIFIED SEAL]
            </div>
            <div className="text-[10px] text-slate-600 space-y-0.5">
              <span className="font-bold text-emerald-700 block flex items-center gap-0.5">
                <span className="material-symbols-outlined text-xs">verified</span> Cryptographically Signed
              </span>
              <span>Scan to verify title on</span>
              <span className="block font-mono font-semibold">propertyreg.gov.in</span>
            </div>
          </div>
        </div>

        {/* Legal Declaration */}
        <div className="text-xs sm:text-sm font-sans leading-relaxed text-slate-800 space-y-3 bg-slate-50/50 p-4 rounded-lg border border-slate-100">
          <p>
            This is to officially certify that the property specified herein below has been legally registered in the records of the <strong>{certData.issuingAuthority}</strong>, with full legal rights, encumbrance clearances, and ownership vested in the registered owner named below.
          </p>
        </div>

        {/* Property Metadata Table */}
        <div className="space-y-3 font-sans text-xs">
          <h3 className="font-bold text-slate-900 uppercase text-xs tracking-wider border-b border-slate-200 pb-1">
            SCHEDULE OF THE REGISTERED PROPERTY
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="p-3 bg-slate-50 rounded-lg border border-slate-200">
              <span className="text-slate-500 block text-[11px]">Registered Owner / Title Holder</span>
              <span className="font-bold text-slate-900 text-sm">{property.ownerName}</span>
              <span className="text-slate-400 block text-[10px] font-mono">UID: {property.ownerAadhaarMasked}</span>
            </div>

            <div className="p-3 bg-slate-50 rounded-lg border border-slate-200">
              <span className="text-slate-500 block text-[11px]">Survey / CTS / Khasra Number</span>
              <span className="font-bold text-slate-900 text-sm font-mono">{property.surveyNumber}</span>
              <span className="text-slate-400 block text-[10px]">District: {property.district}</span>
            </div>

            <div className="p-3 bg-slate-50 rounded-lg border border-slate-200 sm:col-span-2">
              <span className="text-slate-500 block text-[11px]">Property Description & Location</span>
              <span className="font-semibold text-slate-900">{property.title} - {property.address}</span>
            </div>

            <div className="p-3 bg-slate-50 rounded-lg border border-slate-200">
              <span className="text-slate-500 block text-[11px]">Total Built-up / Land Extent</span>
              <span className="font-bold text-slate-900">{property.areaSqFt} Sq. Feet</span>
            </div>

            <div className="p-3 bg-slate-50 rounded-lg border border-slate-200">
              <span className="text-slate-500 block text-[11px]">Encumbrance / Title Status</span>
              <span className="font-bold text-emerald-700">{property.encumbranceStatus}</span>
            </div>

            <div className="p-3 bg-slate-50 rounded-lg border border-slate-200">
              <span className="text-slate-500 block text-[11px]">Declared Valuation</span>
              <span className="font-bold text-slate-900">₹ {Number(property.marketValue).toLocaleString('en-IN')}</span>
            </div>

            <div className="p-3 bg-slate-50 rounded-lg border border-slate-200">
              <span className="text-slate-500 block text-[11px]">Deed Registration Number</span>
              <span className="font-mono font-bold text-slate-900">{property.deedNumber}</span>
            </div>
          </div>
        </div>

        {/* Cryptographic Hash & Digital Signature Footer */}
        <div className="pt-6 border-t-2 border-slate-300 font-sans text-xs grid grid-cols-1 sm:grid-cols-2 gap-6 items-end">
          <div className="space-y-1.5 font-mono text-[10px] text-slate-600">
            <span className="font-bold uppercase tracking-wider block text-slate-900">Cryptographic Seal (SHA-256):</span>
            <p className="break-all text-slate-800 bg-slate-100 p-2 rounded border border-slate-200">
              {property.hashSeal}
            </p>
          </div>

          <div className="text-right space-y-1">
            <div className="inline-block border-b-2 border-slate-800 pb-1 px-4 text-center">
              <p className="font-bold text-xs text-slate-900">{digitalSignature.signedBy}</p>
              <p className="text-[10px] text-slate-500">Authorized Sub-Registrar & Inspector of Registration</p>
            </div>
            <p className="text-[10px] text-slate-400 font-mono">Digitally Signed Timestamp: {digitalSignature.timestamp}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
