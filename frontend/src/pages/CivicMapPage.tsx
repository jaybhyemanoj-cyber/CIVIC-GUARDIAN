import React, { useState, useEffect } from 'react';
import type { CivicReport } from '../types';
import { LeafletMap } from '../components/LeafletMap';
import { fetchReports } from '../services/api';
import { Map, MapPin, X } from 'lucide-react';

export const CivicMapPage: React.FC = () => {
  const [reports, setReports] = useState<CivicReport[]>([]);
  const [selectedPriority, setSelectedPriority] = useState<string>('ALL');
  const [selectedReport, setSelectedReport] = useState<CivicReport | null>(null);

  useEffect(() => {
    fetchReports().then(data => setReports(data));
  }, []);

  const filtered = reports.filter(r => {
    if (selectedPriority === 'ALL') return true;
    return r.priority === selectedPriority;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 py-6 space-y-6">
      
      {/* Header & Filters */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white p-5 rounded-3xl border border-gray-200 shadow-sm">
        <div>
          <h1 className="text-2xl font-black text-charcoal flex items-center space-x-2">
            <Map className="w-6 h-6 text-emerald-600" />
            <span>Nagpur Civic Map</span>
          </h1>
          <p className="text-xs text-gray-500">Live spatial distribution of civic defects across 38 NMC municipal wards</p>
        </div>

        {/* Priority Filter Legend */}
        <div className="flex items-center space-x-2 overflow-x-auto pb-1 md:pb-0">
          <button
            onClick={() => setSelectedPriority('ALL')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold ${
              selectedPriority === 'ALL' ? 'bg-charcoal text-white' : 'bg-gray-100 text-gray-600'
            }`}
          >
            All ({reports.length})
          </button>

          <button
            onClick={() => setSelectedPriority('CRITICAL')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold flex items-center space-x-1.5 ${
              selectedPriority === 'CRITICAL' ? 'bg-red-600 text-white' : 'bg-red-50 text-red-700 border border-red-200'
            }`}
          >
            <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
            <span>Critical</span>
          </button>

          <button
            onClick={() => setSelectedPriority('HIGH')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold ${
              selectedPriority === 'HIGH' ? 'bg-orange-600 text-white' : 'bg-orange-50 text-orange-700 border border-orange-200'
            }`}
          >
            High
          </button>

          <button
            onClick={() => setSelectedPriority('MEDIUM')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold ${
              selectedPriority === 'MEDIUM' ? 'bg-amber-500 text-white' : 'bg-amber-50 text-amber-700 border border-amber-200'
            }`}
          >
            Medium
          </button>
        </div>
      </div>

      {/* Map + Detail Drawer Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Main Map */}
        <div className="lg:col-span-2 relative">
          <LeafletMap
            reports={filtered}
            center={[21.1458, 79.0882]}
            zoom={13}
            onSelectReport={(rep) => setSelectedReport(rep)}
            height="550px"
          />

          {/* Civic Hotspots Legend Badge Overlay */}
          <div className="absolute bottom-4 left-4 z-20 bg-white/90 backdrop-blur-md px-3.5 py-2 rounded-2xl border border-gray-200 shadow-md text-xs font-bold text-charcoal space-y-1">
            <div className="text-[10px] uppercase font-bold text-gray-400">Civic Hotspots</div>
            <div className="flex items-center space-x-3">
              <span className="flex items-center space-x-1"><span className="w-2.5 h-2.5 rounded-full bg-red-500" /> <span>Medical Sq</span></span>
              <span className="flex items-center space-x-1"><span className="w-2.5 h-2.5 rounded-full bg-orange-500" /> <span>Sitabuldi</span></span>
              <span className="flex items-center space-x-1"><span className="w-2.5 h-2.5 rounded-full bg-amber-500" /> <span>Dharampeth</span></span>
            </div>
          </div>
        </div>

        {/* Selected Issue Drawer / List */}
        <div className="bg-white rounded-3xl p-6 border border-gray-200 shadow-card space-y-4 max-h-[550px] overflow-y-auto">
          {selectedReport ? (
            <div className="space-y-4 animate-in fade-in duration-200">
              <div className="flex items-center justify-between border-b border-gray-100 pb-3">
                <span className="font-extrabold text-xs text-emerald-700 font-mono">{selectedReport.id}</span>
                <button onClick={() => setSelectedReport(null)} className="text-gray-400 hover:text-charcoal p-1">
                  <X className="w-4 h-4" />
                </button>
              </div>

              <img 
                src={selectedReport.before_image} 
                alt={selectedReport.title} 
                className="w-full h-44 rounded-2xl object-cover border border-gray-200 shadow-inner"
              />

              <div>
                <span className={`inline-block px-2.5 py-0.5 rounded-md text-[10px] font-bold uppercase mb-1 ${
                  selectedReport.priority === 'CRITICAL' ? 'bg-red-100 text-red-800' : 'bg-orange-100 text-orange-800'
                }`}>
                  {selectedReport.priority} • Risk {selectedReport.risk_score}/100
                </span>
                <h3 className="font-extrabold text-lg text-charcoal leading-tight">{selectedReport.title}</h3>
                <p className="text-xs text-gray-600 mt-1 leading-relaxed">{selectedReport.description}</p>
              </div>

              <div className="bg-gray-50 p-3.5 rounded-2xl space-y-2 text-xs">
                <div className="flex items-center justify-between">
                  <span className="text-gray-500">Location:</span>
                  <span className="font-bold text-charcoal">{selectedReport.location_name}</span>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-gray-500">Department:</span>
                  <span className="font-bold text-emerald-700">{selectedReport.department}</span>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-gray-500">Status:</span>
                  <span className="font-extrabold text-charcoal">{selectedReport.status}</span>
                </div>
              </div>
            </div>
          ) : (
            <div className="text-center py-16 text-gray-400 space-y-2">
              <MapPin className="w-8 h-8 mx-auto text-gray-300" />
              <p className="text-xs font-semibold">Click any map marker to view detailed ticket metrics & ward data.</p>
            </div>
          )}
        </div>

      </div>

    </div>
  );
};
