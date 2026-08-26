import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { submitApplication, calculateStampDuty } from '../services/api';

export default function RegistrationWizard() {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(1);
  const [submitting, setSubmitting] = useState(false);
  const [submittedApp, setSubmittedApp] = useState(null);

  // Form State
  const [formData, setFormData] = useState({
    propertyDetails: {
      title: 'Sobha Royal Pavilion Unit 302',
      propertyType: 'Residential Apartment',
      surveyNumber: 'SY-192/4A',
      district: 'Bengaluru Urban',
      state: 'Karnataka',
      pincode: '560103',
      address: 'Sarjapur Main Road, Hadosiddapura, Bengaluru',
      areaSqFt: 1650,
      boundaries: {
        north: 'Driveway 24m wide',
        south: 'Unit 301 Corridor',
        east: 'Civic Amenity Park',
        west: 'Internal Tower Lobby'
      }
    },
    parties: {
      buyerName: 'Devin Vance',
      buyerAadhaar: '5421-8890-4102',
      buyerPan: 'ABCDE1234F',
      buyerEmail: 'devin.vance@example.com',
      buyerPhone: '+91 98450 12345',
      buyerShare: 100,
      sellerName: 'Vikram Singhania',
      sellerAadhaar: '9912-3456-7890',
      sellerPan: 'XYZPK9876Q',
      sellerPhone: '+91 98110 55443'
    },
    valuation: {
      marketValue: 11500000,
      guidanceValue: 9200000,
      stampDuty: 575000,
      cess: 57500,
      registrationFee: 115000,
      totalPayable: 747500
    },
    documents: [
      { id: 1, name: 'Draft_Sale_Deed_v2.pdf', type: 'Sale Deed', size: '3.4 MB', status: 'Verified', scanScore: '99.2%' },
      { id: 2, name: 'Encumbrance_Cert_15Yr.pdf', type: 'Encumbrance Certificate', size: '1.8 MB', status: 'Verified', scanScore: '100%' },
      { id: 3, name: 'Property_Tax_Challan_2025.pdf', type: 'Tax Receipt', size: '850 KB', status: 'Verified', scanScore: '98.7%' },
      { id: 4, name: 'Approved_Sanction_Plan.pdf', type: 'Sanction Plan', size: '5.1 MB', status: 'Verified', scanScore: '99.5%' }
    ],
    paymentCompleted: false,
    paymentMethod: 'UPI'
  });

  const [scanningDocId, setScanningDocId] = useState(null);

  const updatePropDetails = (key, val) => {
    setFormData(prev => ({
      ...prev,
      propertyDetails: { ...prev.propertyDetails, [key]: val }
    }));
  };

  const updateParties = (key, val) => {
    setFormData(prev => ({
      ...prev,
      parties: { ...prev.parties, [key]: val }
    }));
  };

  const handleValuationChange = async (val) => {
    const num = Number(val) || 0;
    try {
      const res = await calculateStampDuty({
        state: formData.propertyDetails.state,
        propertyType: formData.propertyDetails.propertyType,
        considerationValue: num
      });
      if (res.success) {
        setFormData(prev => ({
          ...prev,
          valuation: {
            marketValue: num,
            guidanceValue: Math.round(num * 0.8),
            stampDuty: res.data.stampDuty,
            cess: res.data.cess,
            registrationFee: res.data.registrationFee,
            totalPayable: res.data.totalPayable
          }
        }));
      }
    } catch {
      // Fallback calculation
      const stamp = Math.round(num * 0.05);
      const cess = Math.round(num * 0.005);
      const reg = Math.round(num * 0.01);
      setFormData(prev => ({
        ...prev,
        valuation: {
          marketValue: num,
          guidanceValue: Math.round(num * 0.8),
          stampDuty: stamp,
          cess: cess,
          registrationFee: reg,
          totalPayable: stamp + cess + reg
        }
      }));
    }
  };

  const handleSimulateScan = (docId) => {
    setScanningDocId(docId);
    setTimeout(() => {
      setScanningDocId(null);
    }, 1200);
  };

  const handleFinalSubmit = async () => {
    try {
      setSubmitting(true);
      const res = await submitApplication(formData);
      if (res.success) {
        setSubmittedApp(res.data);
        setCurrentStep(5);
      }
    } catch (err) {
      alert('Error creating application: ' + err.message);
    } finally {
      setSubmitting(false);
    }
  };

  const steps = [
    { num: 1, label: 'Property Details' },
    { num: 2, label: 'Buyer & Seller' },
    { num: 3, label: 'Document Scan' },
    { num: 4, label: 'Valuation & Duty' },
    { num: 5, label: 'Confirmation' },
  ];

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Wizard Header */}
      <div className="text-center space-y-2">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-secondary/10 text-secondary text-xs font-bold">
          <span className="material-symbols-outlined text-sm">assignment_add</span>
          New Land & Property Registration Filing
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
          Property Registration Application Wizard
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 max-w-xl mx-auto">
          Complete mandatory statutory filings under Section 17 of The Registration Act, 1908.
        </p>
      </div>

      {/* Step Indicator Bar */}
      <div className="bg-white p-4 sm:p-6 rounded-xl border border-outline-variant shadow-sm">
        <div className="flex items-center justify-between relative">
          <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-slate-200 -translate-y-1/2 -z-0"></div>
          {steps.map((step) => {
            const isDone = currentStep > step.num;
            const isCurrent = currentStep === step.num;
            return (
              <div key={step.num} className="relative z-10 flex flex-col items-center gap-1.5 bg-white px-2 sm:px-4">
                <div
                  className={`w-9 h-9 rounded-full flex items-center justify-center font-bold text-xs sm:text-sm transition-all ${
                    isDone
                      ? 'bg-emerald-600 text-white shadow'
                      : isCurrent
                      ? 'bg-secondary text-white ring-4 ring-secondary/20 shadow-md'
                      : 'bg-slate-100 text-slate-400 border border-slate-300'
                  }`}
                >
                  {isDone ? <span className="material-symbols-outlined text-sm">check</span> : step.num}
                </div>
                <span className={`text-[11px] font-semibold hidden md:block ${
                  isCurrent ? 'text-secondary' : isDone ? 'text-emerald-700' : 'text-slate-400'
                }`}>
                  {step.label}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Wizard Step Body */}
      <div className="bg-white rounded-xl border border-outline-variant p-6 sm:p-8 shadow-sm">
        {/* STEP 1: Property Details */}
        {currentStep === 1 && (
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-bold text-slate-900">Step 1: Property Identification & Geo-Boundaries</h3>
              <p className="text-xs text-slate-500">Provide official survey numbers and territorial jurisdiction details.</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-slate-700 mb-1">Property Title / Name</label>
                <input
                  type="text"
                  value={formData.propertyDetails.title}
                  onChange={(e) => updatePropDetails('title', e.target.value)}
                  className="w-full h-11 px-3 bg-slate-50 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-secondary focus:bg-white outline-none"
                  placeholder="e.g. Greenwood Residency Unit 402"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Survey / CTS / Khasra No.</label>
                <input
                  type="text"
                  value={formData.propertyDetails.surveyNumber}
                  onChange={(e) => updatePropDetails('surveyNumber', e.target.value)}
                  className="w-full h-11 px-3 bg-slate-50 border border-slate-300 rounded-lg text-sm font-mono focus:ring-2 focus:ring-secondary focus:bg-white outline-none"
                  placeholder="e.g. SY-142/3B"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Property Type</label>
                <select
                  value={formData.propertyDetails.propertyType}
                  onChange={(e) => updatePropDetails('propertyType', e.target.value)}
                  className="w-full h-11 px-3 bg-slate-50 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-secondary focus:bg-white outline-none"
                >
                  <option value="Residential Apartment">Residential Apartment</option>
                  <option value="Independent House / Villa">Independent House / Villa</option>
                  <option value="Residential Plot / Land">Residential Plot / Land</option>
                  <option value="Commercial Office / Retail">Commercial Office / Retail</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">State / Union Territory</label>
                <select
                  value={formData.propertyDetails.state}
                  onChange={(e) => updatePropDetails('state', e.target.value)}
                  className="w-full h-11 px-3 bg-slate-50 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-secondary focus:bg-white outline-none"
                >
                  <option value="Karnataka">Karnataka</option>
                  <option value="Maharashtra">Maharashtra</option>
                  <option value="Delhi">Delhi</option>
                  <option value="Tamil Nadu">Tamil Nadu</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">District / Jurisdiction</label>
                <input
                  type="text"
                  value={formData.propertyDetails.district}
                  onChange={(e) => updatePropDetails('district', e.target.value)}
                  className="w-full h-11 px-3 bg-slate-50 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-secondary focus:bg-white outline-none"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-slate-700 mb-1">Complete Physical Address</label>
                <input
                  type="text"
                  value={formData.propertyDetails.address}
                  onChange={(e) => updatePropDetails('address', e.target.value)}
                  className="w-full h-11 px-3 bg-slate-50 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-secondary focus:bg-white outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Total Super Built-up Area (Sq. Ft)</label>
                <input
                  type="number"
                  value={formData.propertyDetails.areaSqFt}
                  onChange={(e) => updatePropDetails('areaSqFt', Number(e.target.value))}
                  className="w-full h-11 px-3 bg-slate-50 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-secondary focus:bg-white outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">PIN Code</label>
                <input
                  type="text"
                  value={formData.propertyDetails.pincode}
                  onChange={(e) => updatePropDetails('pincode', e.target.value)}
                  className="w-full h-11 px-3 bg-slate-50 border border-slate-300 rounded-lg text-sm font-mono focus:ring-2 focus:ring-secondary focus:bg-white outline-none"
                />
              </div>
            </div>

            <div className="flex justify-end pt-4 border-t border-slate-200">
              <button
                type="button"
                onClick={() => setCurrentStep(2)}
                className="px-6 py-2.5 bg-secondary text-white font-semibold rounded-lg hover:bg-secondary-container transition-all flex items-center gap-2"
              >
                <span>Continue to Parties</span>
                <span className="material-symbols-outlined text-sm">arrow_forward</span>
              </button>
            </div>
          </div>
        )}

        {/* STEP 2: Buyer & Seller Details */}
        {currentStep === 2 && (
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-bold text-slate-900">Step 2: Parties Information & Verification</h3>
              <p className="text-xs text-slate-500">Enter authenticated buyer and seller details for Aadhaar e-KYC cross-match.</p>
            </div>

            {/* Buyer Section */}
            <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-4">
              <div className="flex items-center gap-2 text-secondary font-bold text-sm">
                <span className="material-symbols-outlined text-base">person</span>
                <span>Transferee / Buyer Details</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Full Legal Name</label>
                  <input
                    type="text"
                    value={formData.parties.buyerName}
                    onChange={(e) => updateParties('buyerName', e.target.value)}
                    className="w-full h-10 px-3 bg-white border border-slate-300 rounded-lg text-xs"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Aadhaar Number (12 Digits)</label>
                  <input
                    type="text"
                    value={formData.parties.buyerAadhaar}
                    onChange={(e) => updateParties('buyerAadhaar', e.target.value)}
                    className="w-full h-10 px-3 bg-white border border-slate-300 rounded-lg text-xs font-mono"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">PAN Number</label>
                  <input
                    type="text"
                    value={formData.parties.buyerPan}
                    onChange={(e) => updateParties('buyerPan', e.target.value)}
                    className="w-full h-10 px-3 bg-white border border-slate-300 rounded-lg text-xs font-mono uppercase"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Email Address</label>
                  <input
                    type="email"
                    value={formData.parties.buyerEmail}
                    onChange={(e) => updateParties('buyerEmail', e.target.value)}
                    className="w-full h-10 px-3 bg-white border border-slate-300 rounded-lg text-xs"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Mobile (Linked to Aadhaar)</label>
                  <input
                    type="text"
                    value={formData.parties.buyerPhone}
                    onChange={(e) => updateParties('buyerPhone', e.target.value)}
                    className="w-full h-10 px-3 bg-white border border-slate-300 rounded-lg text-xs"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Ownership Share (%)</label>
                  <input
                    type="number"
                    value={formData.parties.buyerShare}
                    onChange={(e) => updateParties('buyerShare', Number(e.target.value))}
                    className="w-full h-10 px-3 bg-white border border-slate-300 rounded-lg text-xs"
                  />
                </div>
              </div>
            </div>

            {/* Seller Section */}
            <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-4">
              <div className="flex items-center gap-2 text-slate-800 font-bold text-sm">
                <span className="material-symbols-outlined text-base">real_estate_agent</span>
                <span>Transferor / Seller Details</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Seller / Entity Name</label>
                  <input
                    type="text"
                    value={formData.parties.sellerName}
                    onChange={(e) => updateParties('sellerName', e.target.value)}
                    className="w-full h-10 px-3 bg-white border border-slate-300 rounded-lg text-xs"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Seller Aadhaar / UID</label>
                  <input
                    type="text"
                    value={formData.parties.sellerAadhaar}
                    onChange={(e) => updateParties('sellerAadhaar', e.target.value)}
                    className="w-full h-10 px-3 bg-white border border-slate-300 rounded-lg text-xs font-mono"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Seller PAN Number</label>
                  <input
                    type="text"
                    value={formData.parties.sellerPan}
                    onChange={(e) => updateParties('sellerPan', e.target.value)}
                    className="w-full h-10 px-3 bg-white border border-slate-300 rounded-lg text-xs font-mono uppercase"
                  />
                </div>
              </div>
            </div>

            <div className="flex justify-between pt-4 border-t border-slate-200">
              <button
                type="button"
                onClick={() => setCurrentStep(1)}
                className="px-5 py-2 border border-slate-300 text-slate-700 rounded-lg text-xs font-semibold hover:bg-slate-50"
              >
                Back
              </button>
              <button
                type="button"
                onClick={() => setCurrentStep(3)}
                className="px-6 py-2.5 bg-secondary text-white font-semibold rounded-lg hover:bg-secondary-container transition-all flex items-center gap-2"
              >
                <span>Continue to Documents</span>
                <span className="material-symbols-outlined text-sm">arrow_forward</span>
              </button>
            </div>
          </div>
        )}

        {/* STEP 3: Document Uploads & AI OCR Scan */}
        {currentStep === 3 && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <h3 className="text-lg font-bold text-slate-900">Step 3: Document Upload & AI Quality Scan</h3>
                <p className="text-xs text-slate-500">Deeds are automatically scanned for title integrity and legal compliance.</p>
              </div>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold">
                <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                AI OCR Active
              </span>
            </div>

            <div className="space-y-3">
              {formData.documents.map((doc) => (
                <div
                  key={doc.id}
                  className="p-4 bg-slate-50 border border-slate-200 rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-white border border-slate-200 flex items-center justify-center text-secondary">
                      <span className="material-symbols-outlined">description</span>
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-slate-900">{doc.type}</h4>
                      <p className="text-xs text-slate-500 font-mono">{doc.name} ({doc.size})</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    {scanningDocId === doc.id ? (
                      <span className="inline-flex items-center gap-2 text-xs font-semibold text-secondary animate-pulse">
                        <span className="material-symbols-outlined text-sm animate-spin">progress_activity</span>
                        Scanning Title Seal...
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-emerald-100 text-emerald-800 text-xs font-semibold">
                        <span className="material-symbols-outlined text-xs">verified</span>
                        Verified ({doc.scanScore})
                      </span>
                    )}

                    <button
                      type="button"
                      onClick={() => handleSimulateScan(doc.id)}
                      className="px-3 py-1.5 bg-white border border-slate-300 text-slate-700 text-xs font-semibold rounded-lg hover:bg-slate-100 transition-colors"
                    >
                      Re-scan
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="p-4 border-2 border-dashed border-slate-300 rounded-xl text-center space-y-2 hover:border-secondary transition-colors cursor-pointer bg-slate-50/50">
              <span className="material-symbols-outlined text-3xl text-slate-400">cloud_upload</span>
              <p className="text-xs font-semibold text-slate-700">Drag and drop additional supporting affidavits or POA documents here</p>
              <p className="text-[11px] text-slate-400">Supported formats: PDF, TIFF, JPG up to 25MB each</p>
            </div>

            <div className="flex justify-between pt-4 border-t border-slate-200">
              <button
                type="button"
                onClick={() => setCurrentStep(2)}
                className="px-5 py-2 border border-slate-300 text-slate-700 rounded-lg text-xs font-semibold hover:bg-slate-50"
              >
                Back
              </button>
              <button
                type="button"
                onClick={() => setCurrentStep(4)}
                className="px-6 py-2.5 bg-secondary text-white font-semibold rounded-lg hover:bg-secondary-container transition-all flex items-center gap-2"
              >
                <span>Continue to Valuation & Payment</span>
                <span className="material-symbols-outlined text-sm">arrow_forward</span>
              </button>
            </div>
          </div>
        )}

        {/* STEP 4: Valuation & Stamp Duty Payment */}
        {currentStep === 4 && (
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-bold text-slate-900">Step 4: Statutory Valuation & Stamp Duty Settlement</h3>
              <p className="text-xs text-slate-500">Review calculated duties and authorize secure cyber treasury e-challan payment.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Left: Valuation Input */}
              <div className="p-5 bg-slate-50 rounded-xl border border-slate-200 space-y-4">
                <h4 className="font-bold text-sm text-slate-800">Declared Consideration Value</h4>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Market Value / Transaction Amount (₹)
                  </label>
                  <input
                    type="number"
                    step="50000"
                    value={formData.valuation.marketValue}
                    onChange={(e) => handleValuationChange(e.target.value)}
                    className="w-full h-11 px-3 bg-white border border-slate-300 rounded-lg text-base font-bold text-secondary focus:ring-2 focus:ring-secondary outline-none"
                  />
                  <p className="text-[11px] text-slate-500 mt-1">
                    Guidance Value for this zone: ₹ {formData.valuation.guidanceValue.toLocaleString('en-IN')}
                  </p>
                </div>

                <div className="pt-2 border-t border-slate-200 space-y-2 text-xs">
                  <div className="flex justify-between text-slate-600">
                    <span>Stamp Duty (5%):</span>
                    <span className="font-bold">₹ {formData.valuation.stampDuty.toLocaleString('en-IN')}</span>
                  </div>
                  <div className="flex justify-between text-slate-600">
                    <span>Infrastructure Cess (0.5%):</span>
                    <span className="font-bold">₹ {formData.valuation.cess.toLocaleString('en-IN')}</span>
                  </div>
                  <div className="flex justify-between text-slate-600">
                    <span>Registration Fee (1%):</span>
                    <span className="font-bold">₹ {formData.valuation.registrationFee.toLocaleString('en-IN')}</span>
                  </div>
                  <div className="pt-2 border-t border-slate-200 flex justify-between text-sm font-extrabold text-slate-900">
                    <span>Total Statutory Duty:</span>
                    <span className="text-secondary">₹ {formData.valuation.totalPayable.toLocaleString('en-IN')}</span>
                  </div>
                </div>
              </div>

              {/* Right: Payment Simulation Gateway */}
              <div className="p-5 bg-white rounded-xl border-2 border-secondary/30 space-y-4 shadow-sm">
                <div className="flex items-center justify-between">
                  <h4 className="font-bold text-sm text-slate-900">State Cyber Treasury Gateway</h4>
                  <span className="text-xs font-semibold text-emerald-600 flex items-center gap-1">
                    <span className="material-symbols-outlined text-xs">lock</span> 256-Bit SSL
                  </span>
                </div>

                <div className="space-y-2">
                  <label className="block text-xs font-semibold text-slate-700">Select E-Payment Method</label>
                  <div className="grid grid-cols-3 gap-2 text-center text-xs">
                    {['UPI / QR', 'Net Banking', 'NEFT / RTGS'].map((method) => (
                      <button
                        key={method}
                        type="button"
                        onClick={() => setFormData(prev => ({ ...prev, paymentMethod: method }))}
                        className={`p-2.5 rounded-lg border font-semibold transition-all ${
                          formData.paymentMethod === method
                            ? 'border-secondary bg-secondary/10 text-secondary'
                            : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                        }`}
                      >
                        {method}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="p-3 bg-slate-50 rounded-lg border border-slate-200 text-xs space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-slate-600">Payment Status:</span>
                    <span className={`font-bold ${formData.paymentCompleted ? 'text-emerald-600' : 'text-amber-600'}`}>
                      {formData.paymentCompleted ? '✓ PAID & AUTHORIZED' : 'Pending Authorization'}
                    </span>
                  </div>
                  {!formData.paymentCompleted ? (
                    <button
                      type="button"
                      onClick={() => setFormData(prev => ({ ...prev, paymentCompleted: true }))}
                      className="w-full py-2.5 bg-emerald-600 text-white font-bold rounded-lg hover:bg-emerald-700 transition-colors flex items-center justify-center gap-2 shadow-sm"
                    >
                      <span className="material-symbols-outlined text-sm">payments</span>
                      Authorize E-Challan Payment (₹ {formData.valuation.totalPayable.toLocaleString('en-IN')})
                    </button>
                  ) : (
                    <p className="text-[11px] text-emerald-700 font-medium">
                      E-Challan Ref: <strong>ECH-KA-{Date.now().toString().slice(-8)}</strong> successfully generated.
                    </p>
                  )}
                </div>
              </div>
            </div>

            <div className="flex justify-between pt-4 border-t border-slate-200">
              <button
                type="button"
                onClick={() => setCurrentStep(3)}
                className="px-5 py-2 border border-slate-300 text-slate-700 rounded-lg text-xs font-semibold hover:bg-slate-50"
              >
                Back
              </button>
              <button
                type="button"
                disabled={submitting}
                onClick={handleFinalSubmit}
                className="px-8 py-3 bg-secondary text-white font-bold rounded-lg hover:bg-secondary-container transition-all flex items-center gap-2 shadow-md disabled:opacity-50"
              >
                {submitting ? (
                  <>
                    <span className="material-symbols-outlined text-sm animate-spin">progress_activity</span>
                    <span>Transmitting to Sub-Registrar...</span>
                  </>
                ) : (
                  <>
                    <span>Submit Official Application</span>
                    <span className="material-symbols-outlined text-sm">send</span>
                  </>
                )}
              </button>
            </div>
          </div>
        )}

        {/* STEP 5: Confirmation */}
        {currentStep === 5 && submittedApp && (
          <div className="text-center py-8 space-y-6">
            <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto shadow-inner">
              <span className="material-symbols-outlined text-4xl">task_alt</span>
            </div>

            <div className="space-y-2">
              <h2 className="text-2xl font-extrabold text-slate-900">
                Application Successfully Filed!
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 max-w-lg mx-auto">
                Your deed filing has been queued with the <strong>{submittedApp.subRegistrarOffice}</strong>.
              </p>
            </div>

            {/* Application Card */}
            <div className="max-w-md mx-auto bg-slate-50 p-5 rounded-xl border border-slate-200 text-left text-xs space-y-2.5">
              <div className="flex justify-between items-center pb-2 border-b border-slate-200">
                <span className="text-slate-500">Application Number:</span>
                <span className="font-mono font-bold text-sm text-secondary">{submittedApp.id}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-slate-500">Property:</span>
                <span className="font-semibold text-slate-800">{submittedApp.propertyTitle}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-slate-500">Applicant / Buyer:</span>
                <span className="font-semibold text-slate-800">{submittedApp.applicantName}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-slate-500">Valuation / Duty Paid:</span>
                <span className="font-semibold text-emerald-600">₹ {submittedApp.stampDutyAmount.toLocaleString('en-IN')} (Completed)</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-slate-500">Current Status:</span>
                <span className="px-2 py-0.5 rounded bg-blue-100 text-blue-800 font-bold">{submittedApp.status}</span>
              </div>
            </div>

            <div className="flex justify-center gap-4 pt-4">
              <button
                onClick={() => navigate('/dashboard')}
                className="px-6 py-2.5 bg-secondary text-white font-semibold rounded-lg hover:bg-secondary-container transition-all shadow"
              >
                Go to Citizen Dashboard
              </button>
              <button
                onClick={() => window.print()}
                className="px-5 py-2.5 border border-slate-300 text-slate-700 font-semibold rounded-lg hover:bg-slate-50 transition-all flex items-center gap-1.5"
              >
                <span className="material-symbols-outlined text-sm">print</span>
                Print Filing Acknowledgement
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
