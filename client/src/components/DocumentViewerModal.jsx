import React from 'react';

export default function DocumentViewerModal({ doc, onClose }) {
  if (!doc) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white rounded-xl shadow-2xl border border-outline-variant w-full max-w-3xl overflow-hidden animate-in fade-in zoom-in duration-200">
        {/* Header */}
        <div className="px-6 py-4 bg-primary text-white flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-white/10 text-emerald-400">
              <span className="material-symbols-outlined">verified</span>
            </div>
            <div>
              <h3 className="font-bold text-base md:text-lg">{doc.title}</h3>
              <p className="text-xs text-slate-300">Doc Ref: {doc.id} | {doc.propertyTitle}</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800 transition-colors"
          >
            <span className="material-symbols-outlined">close</span>
          </button>
        </div>

        {/* Body / Document Preview Canvas */}
        <div className="p-6 space-y-6 max-h-[75vh] overflow-y-auto">
          {/* Certificate Header Stamp */}
          <div className="border-2 border-dashed border-slate-300 rounded-xl p-6 bg-slate-50/50 relative">
            <div className="text-center space-y-2 mb-6">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-secondary/10 text-secondary mb-1">
                <span className="material-symbols-outlined fill text-2xl">account_balance</span>
              </div>
              <h2 className="text-lg font-bold text-slate-900 uppercase tracking-wide">
                GOVERNMENT OF INDIA - LAND RECORDS REPOSITORY
              </h2>
              <p className="text-xs text-slate-600">Digital Vault Certified Legal Document Copy</p>
            </div>

            {/* Meta Table */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 text-xs">
              <div className="p-2.5 bg-white rounded border border-slate-200">
                <span className="text-slate-500 block">Document Type</span>
                <span className="font-semibold text-slate-800">{doc.docType}</span>
              </div>
              <div className="p-2.5 bg-white rounded border border-slate-200">
                <span className="text-slate-500 block">Verification Status</span>
                <span className="font-semibold text-emerald-600 flex items-center gap-1">
                  <span className="material-symbols-outlined text-sm">check_circle</span>
                  {doc.status}
                </span>
              </div>
              <div className="p-2.5 bg-white rounded border border-slate-200">
                <span className="text-slate-500 block">Registered Date</span>
                <span className="font-semibold text-slate-800">{doc.uploadedDate}</span>
              </div>
              <div className="p-2.5 bg-white rounded border border-slate-200 col-span-2">
                <span className="text-slate-500 block">Issuing / Verifying Authority</span>
                <span className="font-semibold text-slate-800">{doc.verifiedBy}</span>
              </div>
              <div className="p-2.5 bg-white rounded border border-slate-200">
                <span className="text-slate-500 block">File Size</span>
                <span className="font-semibold text-slate-800">{doc.fileSize}</span>
              </div>
            </div>

            {/* Cryptographic SHA-256 Hash Seal */}
            <div className="mt-4 p-3 bg-slate-900 text-slate-200 rounded-lg text-xs font-mono">
              <span className="text-slate-400 block text-[10px] uppercase tracking-wider mb-0.5">
                Cryptographic Audit Hash (SHA-256):
              </span>
              <p className="break-all text-[11px] text-blue-300 font-semibold">{doc.hash}</p>
            </div>

            {/* Simulated Watermark */}
            <div className="absolute inset-0 pointer-events-none flex items-center justify-center opacity-5">
              <span className="text-6xl font-black rotate-[-25deg] text-slate-900">VERIFIED GOVERNMENT RECORD</span>
            </div>
          </div>
        </div>

        {/* Footer actions */}
        <div className="px-6 py-4 bg-slate-50 border-t border-outline-variant flex justify-between items-center">
          <button
            onClick={() => {
              alert(`Downloading verified copy of ${doc.title} (${doc.fileSize})...`);
            }}
            className="px-4 py-2 bg-secondary text-white text-sm font-semibold rounded-lg hover:bg-secondary-container transition-all shadow-sm flex items-center gap-2"
          >
            <span className="material-symbols-outlined text-sm">download</span>
            Download Official Signed Copy
          </button>
          <button
            onClick={onClose}
            className="px-4 py-2 border border-slate-300 text-slate-700 text-sm font-semibold rounded-lg hover:bg-slate-100 transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
