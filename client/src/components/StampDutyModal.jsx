import React, { useState, useEffect } from 'react';
import { calculateStampDuty } from '../services/api';

export default function StampDutyModal({ isOpen, onClose }) {
  const [stateName, setStateName] = useState('Karnataka');
  const [propertyType, setPropertyType] = useState('Residential');
  const [considerationValue, setConsiderationValue] = useState(7500000);
  const [isFemaleOwner, setIsFemaleOwner] = useState(false);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (isOpen) {
      handleCalculate();
    }
  }, [isOpen, stateName, propertyType, considerationValue, isFemaleOwner]);

  const handleCalculate = async () => {
    try {
      setLoading(true);
      const res = await calculateStampDuty({
        state: stateName,
        propertyType,
        considerationValue,
        isFemaleOwner
      });
      if (res.success) {
        setResult(res.data);
      }
    } catch (err) {
      console.error('Calculation error:', err);
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white rounded-xl shadow-2xl border border-outline-variant w-full max-w-2xl overflow-hidden animate-in fade-in zoom-in duration-200">
        {/* Header */}
        <div className="px-6 py-4 bg-primary text-white flex justify-between items-center">
          <div className="flex items-center gap-2.5">
            <span className="material-symbols-outlined text-secondary-fixed">calculate</span>
            <div>
              <h3 className="font-bold text-lg">Stamp Duty & Registration Fee Calculator</h3>
              <p className="text-xs text-slate-300">Statutory rate estimator based on State Schedule of Rates</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800 transition-colors"
          >
            <span className="material-symbols-outlined">close</span>
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* State Select */}
            <div>
              <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wide mb-1.5">
                State / Jurisdiction
              </label>
              <select
                value={stateName}
                onChange={(e) => setStateName(e.target.value)}
                className="w-full h-11 px-3 bg-slate-50 border border-slate-300 rounded-lg text-sm font-medium focus:ring-2 focus:ring-secondary focus:bg-white outline-none"
              >
                <option value="Karnataka">Karnataka (5% + 0.5% Cess)</option>
                <option value="Maharashtra">Maharashtra (6% / 5% Women)</option>
                <option value="Delhi">Delhi (6% / 4% Women)</option>
                <option value="Tamil Nadu">Tamil Nadu (7% + 4% Reg)</option>
              </select>
            </div>

            {/* Property Type */}
            <div>
              <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wide mb-1.5">
                Property Category
              </label>
              <select
                value={propertyType}
                onChange={(e) => setPropertyType(e.target.value)}
                className="w-full h-11 px-3 bg-slate-50 border border-slate-300 rounded-lg text-sm font-medium focus:ring-2 focus:ring-secondary focus:bg-white outline-none"
              >
                <option value="Residential">Residential Apartment / House</option>
                <option value="Plot">Vacant Land / Layout Plot</option>
                <option value="Commercial">Commercial Office / Retail</option>
                <option value="Agricultural">Agricultural Land</option>
              </select>
            </div>

            {/* Consideration Value */}
            <div className="md:col-span-2">
              <div className="flex justify-between items-center mb-1.5">
                <label className="text-xs font-semibold text-slate-700 uppercase tracking-wide">
                  Market Value / Consideration Amount (₹)
                </label>
                <span className="text-sm font-bold text-secondary">
                  ₹ {Number(considerationValue).toLocaleString('en-IN')}
                </span>
              </div>
              <input
                type="number"
                min="100000"
                step="50000"
                value={considerationValue}
                onChange={(e) => setConsiderationValue(Number(e.target.value))}
                className="w-full h-11 px-3 bg-slate-50 border border-slate-300 rounded-lg text-sm font-medium focus:ring-2 focus:ring-secondary focus:bg-white outline-none"
              />
              <input
                type="range"
                min="500000"
                max="50000000"
                step="250000"
                value={considerationValue}
                onChange={(e) => setConsiderationValue(Number(e.target.value))}
                className="w-full mt-2 accent-secondary"
              />
            </div>

            {/* Female Buyer Checkbox */}
            <div className="md:col-span-2 flex items-center gap-2 p-3 bg-blue-50/60 border border-blue-100 rounded-lg">
              <input
                type="checkbox"
                id="femaleBuyer"
                checked={isFemaleOwner}
                onChange={(e) => setIsFemaleOwner(e.target.checked)}
                className="w-4 h-4 rounded text-secondary focus:ring-secondary"
              />
              <label htmlFor="femaleBuyer" className="text-xs font-medium text-slate-700 cursor-pointer">
                Sole female buyer / co-owner concession (where applicable under state policy)
              </label>
            </div>
          </div>

          {/* Results Summary Box */}
          {result && (
            <div className="bg-slate-50 border border-outline-variant rounded-xl p-4 space-y-3">
              <div className="flex justify-between items-center pb-2 border-b border-slate-200">
                <span className="text-xs font-medium text-slate-600">Base Consideration:</span>
                <span className="text-xs font-bold text-slate-900">₹ {result.considerationValue.toLocaleString('en-IN')}</span>
              </div>

              <div className="grid grid-cols-3 gap-2 text-center">
                <div className="p-2.5 bg-white rounded-lg border border-slate-200">
                  <p className="text-[11px] text-slate-500 font-medium">Stamp Duty ({result.stampDutyRatePercent}%)</p>
                  <p className="text-sm font-bold text-slate-800">₹ {result.stampDuty.toLocaleString('en-IN')}</p>
                </div>
                <div className="p-2.5 bg-white rounded-lg border border-slate-200">
                  <p className="text-[11px] text-slate-500 font-medium">Cess & Surcharge</p>
                  <p className="text-sm font-bold text-slate-800">₹ {result.cess.toLocaleString('en-IN')}</p>
                </div>
                <div className="p-2.5 bg-white rounded-lg border border-slate-200">
                  <p className="text-[11px] text-slate-500 font-medium">Registration Fee</p>
                  <p className="text-sm font-bold text-slate-800">₹ {result.registrationFee.toLocaleString('en-IN')}</p>
                </div>
              </div>

              <div className="pt-2 border-t border-slate-200 flex justify-between items-center">
                <div>
                  <span className="text-sm font-bold text-primary">Total Statutory Payable:</span>
                  <p className="text-[11px] text-slate-500">Payable via State Cyber Treasury / Net Banking</p>
                </div>
                <span className="text-xl font-extrabold text-secondary">
                  ₹ {result.totalPayable.toLocaleString('en-IN')}
                </span>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-6 py-4 bg-slate-50 border-t border-outline-variant flex justify-between items-center">
          <p className="text-[11px] text-slate-500">
            *Final valuation subject to verification of Guidance Value by Sub-Registrar.
          </p>
          <button
            onClick={onClose}
            className="px-4 py-2 bg-secondary text-white text-sm font-semibold rounded-lg hover:bg-secondary-container transition-colors shadow-sm"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
}
