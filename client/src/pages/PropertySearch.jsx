import React, { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { fetchProperties } from '../services/api';

export default function PropertySearch() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [query, setQuery] = useState(searchParams.get('q') || '');
  const [district, setDistrict] = useState('All');
  const [propertyType, setPropertyType] = useState('All');
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(false);
  const [selectedProp, setSelectedProp] = useState(null);

  useEffect(() => {
    loadProperties();
  }, [searchParams, district, propertyType]);

  const loadProperties = async () => {
    try {
      setLoading(true);
      const q = searchParams.get('q') || query;
      const res = await fetchProperties({
        query: q,
        district: district !== 'All' ? district : '',
        type: propertyType !== 'All' ? propertyType : ''
      });
      if (res.success) {
        setProperties(res.data);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    setSearchParams({ q: query });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Header */}
      <div className="space-y-2">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-secondary/10 text-secondary text-xs font-bold">
          <span className="material-symbols-outlined text-sm">travel_explore</span>
          Public Land Records & Title Registry
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
          State Property Title & Encumbrance Search
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 max-w-2xl">
          Search the digitized land registry by Survey Number, Property Unique ID (PID), Deed Number, or Owner Name.
        </p>
      </div>

      {/* Filter & Search Bar Box */}
      <div className="bg-white p-6 rounded-xl border border-outline-variant shadow-sm space-y-4">
        <form onSubmit={handleSearch} className="flex flex-col sm:flex-row gap-3">
          <div className="flex-1 relative">
            <span className="material-symbols-outlined absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400">
              search
            </span>
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by Survey No (e.g. SY-142/3B), Property ID (PROP-KA-2024-8842), Owner name, or Address..."
              className="w-full h-12 pl-11 pr-4 bg-slate-50 border border-slate-300 rounded-lg text-sm text-slate-900 focus:bg-white focus:ring-2 focus:ring-secondary outline-none"
            />
          </div>
          <button
            type="submit"
            className="h-12 px-6 bg-secondary text-white font-semibold rounded-lg hover:bg-secondary-container transition-colors shrink-0 shadow-sm flex items-center justify-center gap-2"
          >
            <span className="material-symbols-outlined text-base">manage_search</span>
            Search Records
          </button>
        </form>

        {/* Dropdown Filters */}
        <div className="flex flex-wrap items-center gap-3 pt-2 text-xs border-t border-slate-100">
          <span className="font-semibold text-slate-500">Filter By:</span>
          
          <select
            value={district}
            onChange={(e) => setDistrict(e.target.value)}
            className="h-9 px-3 bg-slate-50 border border-slate-300 rounded-lg font-medium text-slate-700 outline-none"
          >
            <option value="All">All Districts</option>
            <option value="Bengaluru Urban">Bengaluru Urban</option>
            <option value="Pune">Pune</option>
            <option value="Chennai">Chennai</option>
            <option value="New Delhi">New Delhi</option>
          </select>

          <select
            value={propertyType}
            onChange={(e) => setPropertyType(e.target.value)}
            className="h-9 px-3 bg-slate-50 border border-slate-300 rounded-lg font-medium text-slate-700 outline-none"
          >
            <option value="All">All Property Types</option>
            <option value="Residential">Residential</option>
            <option value="Villa">Independent Villa</option>
            <option value="Commercial">Commercial</option>
          </select>

          <span className="ml-auto text-slate-500 font-medium">
            Found <strong>{properties.length}</strong> matching verified record{properties.length === 1 ? '' : 's'}
          </span>
        </div>
      </div>

      {/* Results List */}
      <div className="space-y-4">
        {loading ? (
          <div className="bg-white p-12 text-center rounded-xl border border-slate-200 text-slate-500 text-sm">
            <span className="material-symbols-outlined text-3xl text-secondary animate-spin mb-2 block">
              progress_activity
            </span>
            Querying State Land Registry Database...
          </div>
        ) : properties.length === 0 ? (
          <div className="bg-white p-12 text-center rounded-xl border border-slate-200 text-slate-500 text-sm space-y-2">
            <span className="material-symbols-outlined text-4xl text-slate-300">search_off</span>
            <p className="font-bold text-slate-700">No matching property records found</p>
            <p className="text-xs text-slate-400">Try searching with a broader survey number or clearing district filters.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4">
            {properties.map((prop) => (
              <div
                key={prop.id}
                className="bg-white rounded-xl border border-outline-variant p-6 shadow-sm hover:border-secondary/50 transition-all space-y-4"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-slate-100">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2.5">
                      <h3 className="font-bold text-base sm:text-lg text-slate-900">{prop.title}</h3>
                      <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800 border border-emerald-200">
                        {prop.status}
                      </span>
                    </div>
                    <p className="text-xs text-slate-500 flex items-center gap-1.5">
                      <span className="material-symbols-outlined text-sm text-slate-400">location_on</span>
                      {prop.address}
                    </p>
                  </div>

                  <div className="text-left sm:text-right">
                    <span className="text-xs text-slate-400 block">Guidance / Market Value</span>
                    <span className="text-base font-extrabold text-secondary">
                      ₹ {(prop.marketValue / 100000).toFixed(2)} Lakhs
                    </span>
                  </div>
                </div>

                {/* Details Grid */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs bg-slate-50 p-4 rounded-xl border border-slate-100">
                  <div>
                    <span className="text-slate-400 block">Survey / Khasra No:</span>
                    <span className="font-bold font-mono text-slate-800">{prop.surveyNumber}</span>
                  </div>
                  <div>
                    <span className="text-slate-400 block">Property ID (PID):</span>
                    <span className="font-bold font-mono text-slate-800">{prop.id}</span>
                  </div>
                  <div>
                    <span className="text-slate-400 block">Current Registered Owner:</span>
                    <span className="font-bold text-slate-800">{prop.ownerName}</span>
                  </div>
                  <div>
                    <span className="text-slate-400 block">Encumbrance Status:</span>
                    <span className={`font-bold ${prop.encumbranceStatus.includes('Clear') ? 'text-emerald-600' : 'text-amber-600'}`}>
                      {prop.encumbranceStatus}
                    </span>
                  </div>
                </div>

                {/* Footer Buttons */}
                <div className="flex flex-wrap items-center justify-between gap-3 pt-1 text-xs">
                  <span className="text-slate-500 font-mono">
                    Deed No: <strong>{prop.deedNumber}</strong> | Registered on {prop.registrationDate}
                  </span>
                  <div className="flex items-center gap-2">
                    <Link
                      to={`/certificate/${prop.id}`}
                      className="px-4 py-2 bg-secondary text-white font-semibold rounded-lg hover:bg-secondary-container transition-all flex items-center gap-1.5 shadow-sm"
                    >
                      <span className="material-symbols-outlined text-sm">workspace_premium</span>
                      View Ownership Deed
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
