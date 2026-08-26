import React, { useState, useEffect } from 'react';
import { fetchDocuments, uploadDocument } from '../services/api';
import DocumentViewerModal from '../components/DocumentViewerModal';

export default function DocumentCenter() {
  const [documents, setDocuments] = useState([]);
  const [activeTab, setActiveTab] = useState('All');
  const [loading, setLoading] = useState(true);
  const [selectedDoc, setSelectedDoc] = useState(null);
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [uploadFormData, setUploadFormData] = useState({
    title: '',
    docType: 'Title Deed',
    propertyTitle: 'Greenwood Residency Unit 402',
    fileSize: '2.5 MB'
  });

  useEffect(() => {
    loadDocs();
  }, [activeTab]);

  const loadDocs = async () => {
    try {
      setLoading(true);
      const res = await fetchDocuments({ docType: activeTab !== 'All' ? activeTab : '' });
      if (res.success) {
        setDocuments(res.data);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleUploadSubmit = async (e) => {
    e.preventDefault();
    if (!uploadFormData.title.trim()) return;
    try {
      const res = await uploadDocument(uploadFormData);
      if (res.success) {
        setShowUploadModal(false);
        setUploadFormData({
          title: '',
          docType: 'Title Deed',
          propertyTitle: 'Greenwood Residency Unit 402',
          fileSize: '2.5 MB'
        });
        loadDocs();
      }
    } catch (err) {
      alert('Error uploading document: ' + err.message);
    }
  };

  const tabs = [
    { id: 'All', label: 'All Documents' },
    { id: 'Title Deed', label: 'Title Deeds' },
    { id: 'Encumbrance Certificate', label: 'Encumbrance (EC)' },
    { id: 'Tax Receipt', label: 'Tax Receipts' },
    { id: 'Survey Map', label: 'Survey & Maps' },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-secondary/10 text-secondary text-xs font-bold mb-1">
            <span className="material-symbols-outlined text-sm">folder_shared</span>
            State Digital Document Locker
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
            Document Center & Vault
          </h1>
          <p className="text-xs sm:text-sm text-slate-500">
            Access, preview, and download cryptographically authenticated deeds and certificates.
          </p>
        </div>
        <button
          onClick={() => setShowUploadModal(true)}
          className="px-4 py-2.5 bg-secondary text-white font-semibold rounded-lg hover:bg-secondary-container transition-all flex items-center gap-2 shadow-sm shrink-0"
        >
          <span className="material-symbols-outlined text-sm">upload_file</span>
          Upload New Document
        </button>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-2 border-b border-slate-200 overflow-x-auto pb-1">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-4 py-2.5 text-xs sm:text-sm font-semibold whitespace-nowrap rounded-t-lg transition-all ${
              activeTab === tab.id
                ? 'text-secondary border-b-2 border-secondary bg-secondary/5'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Document Grid */}
      {loading ? (
        <div className="bg-white p-12 text-center rounded-xl border border-slate-200 text-slate-500 text-xs">
          Loading document repository...
        </div>
      ) : documents.length === 0 ? (
        <div className="bg-white p-12 text-center rounded-xl border border-slate-200 text-slate-500 text-xs">
          No documents found in this category.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-4">
          {documents.map((doc) => (
            <div
              key={doc.id}
              className="bg-white rounded-xl border border-outline-variant p-5 shadow-sm space-y-4 hover:border-secondary/40 transition-all flex flex-col justify-between"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-lg bg-secondary/10 text-secondary flex items-center justify-center shrink-0 mt-0.5">
                    <span className="material-symbols-outlined text-xl">description</span>
                  </div>
                  <div>
                    <h3 className="font-bold text-sm text-slate-900 leading-snug">{doc.title}</h3>
                    <p className="text-xs text-slate-500 font-mono mt-0.5">{doc.id} • {doc.fileSize}</p>
                    <p className="text-xs text-slate-600 mt-1">{doc.propertyTitle}</p>
                  </div>
                </div>

                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800 border border-emerald-200 shrink-0 flex items-center gap-1">
                  <span className="material-symbols-outlined text-xs">verified</span>
                  {doc.status}
                </span>
              </div>

              {/* Hash and issuer */}
              <div className="p-3 bg-slate-50 rounded-lg border border-slate-100 text-[11px] space-y-1">
                <div className="flex justify-between text-slate-500">
                  <span>Verified By:</span>
                  <span className="font-semibold text-slate-700">{doc.verifiedBy}</span>
                </div>
                <div className="flex justify-between text-slate-500">
                  <span>Recorded Date:</span>
                  <span className="font-semibold text-slate-700">{doc.uploadedDate}</span>
                </div>
              </div>

              <div className="flex items-center justify-between pt-1 border-t border-slate-100">
                <button
                  onClick={() => setSelectedDoc(doc)}
                  className="px-3.5 py-1.5 bg-secondary/10 text-secondary hover:bg-secondary hover:text-white rounded-lg text-xs font-semibold transition-all flex items-center gap-1"
                >
                  <span className="material-symbols-outlined text-sm">visibility</span>
                  Preview & Hash
                </button>
                <button
                  onClick={() => alert(`Downloading verified copy of ${doc.title}...`)}
                  className="px-3.5 py-1.5 border border-slate-300 text-slate-700 hover:bg-slate-50 rounded-lg text-xs font-semibold transition-colors flex items-center gap-1"
                >
                  <span className="material-symbols-outlined text-sm">download</span>
                  Download
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Upload Modal */}
      {showUploadModal && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-xl shadow-2xl border border-outline-variant w-full max-w-lg overflow-hidden animate-in fade-in zoom-in duration-200">
            <div className="px-6 py-4 bg-primary text-white flex justify-between items-center">
              <h3 className="font-bold text-base">Upload Document to Digital Vault</h3>
              <button onClick={() => setShowUploadModal(false)} className="text-slate-300 hover:text-white">
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>

            <form onSubmit={handleUploadSubmit} className="p-6 space-y-4 text-xs">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Document Title</label>
                <input
                  type="text"
                  required
                  value={uploadFormData.title}
                  onChange={(e) => setUploadFormData({ ...uploadFormData, title: e.target.value })}
                  placeholder="e.g. Possession Letter / Katha Extract"
                  className="w-full h-10 px-3 bg-slate-50 border border-slate-300 rounded-lg text-xs"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Document Category</label>
                <select
                  value={uploadFormData.docType}
                  onChange={(e) => setUploadFormData({ ...uploadFormData, docType: e.target.value })}
                  className="w-full h-10 px-3 bg-slate-50 border border-slate-300 rounded-lg text-xs"
                >
                  <option value="Title Deed">Title Deed</option>
                  <option value="Encumbrance Certificate">Encumbrance Certificate</option>
                  <option value="Tax Receipt">Tax Receipt</option>
                  <option value="Survey Map">Survey Map</option>
                  <option value="Affidavit">Affidavit / Indemnity Bond</option>
                </select>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Associated Property</label>
                <input
                  type="text"
                  value={uploadFormData.propertyTitle}
                  onChange={(e) => setUploadFormData({ ...uploadFormData, propertyTitle: e.target.value })}
                  className="w-full h-10 px-3 bg-slate-50 border border-slate-300 rounded-lg text-xs"
                />
              </div>

              <div className="p-4 border-2 border-dashed border-slate-300 rounded-xl text-center space-y-1 bg-slate-50/50">
                <span className="material-symbols-outlined text-2xl text-slate-400">cloud_upload</span>
                <p className="font-semibold text-slate-700">Choose PDF / TIFF file</p>
                <p className="text-[10px] text-slate-400">Digitally sealed upon upload</p>
              </div>

              <div className="flex justify-end gap-2 pt-2 border-t border-slate-200">
                <button
                  type="button"
                  onClick={() => setShowUploadModal(false)}
                  className="px-4 py-2 border border-slate-300 text-slate-700 rounded-lg font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-secondary text-white rounded-lg font-semibold hover:bg-secondary-container"
                >
                  Confirm & Vault
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Document Viewer Modal */}
      {selectedDoc && (
        <DocumentViewerModal doc={selectedDoc} onClose={() => setSelectedDoc(null)} />
      )}
    </div>
  );
}
