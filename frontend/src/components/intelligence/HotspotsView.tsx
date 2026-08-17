import React, { useState, useEffect } from 'react';
import type { HotspotItem } from '../../types/intelligence';
import { fetchIntelligenceHotspots } from '../../services/api';
import { LeafletMap } from '../LeafletMap';
import { Flame, MapPin } from 'lucide-react';

export const HotspotsView: React.FC = () => {
  const [hotspots, setHotspots] = useState<HotspotItem[]>([]);
  const [subTab, setSubTab] = useState<'HOTSPOTS' | 'CURRENT_ISSUES' | 'FUTURE_RISK'>('HOTSPOTS');
  const [selectedHotspot, setSelectedHotspot] = useState<HotspotItem | null>(null);

  useEffect(() => {
    fetchIntelligenceHotspots(500).then(data => {
      setHotspots(data);
      if (data.length > 0) setSelectedHotspot(data[0]);
    });
  }, []);

  const mapReports = hotspots.map(h => ({
    id: h.id,
    category: h.dominant_category.toLowerCase(),
    title: `${h.ward} - ${h.area_name}`,
    before_image: 'https://images.unsplash.com/photo-1515162816999-a0c47dc192f7?w=800&auto=format&fit=crop&q=60',
    latitude: h.latitude,
    longitude: h.longitude,
    location_name: h.area_name,
    ward: h.ward,
    risk_score: h.risk_score,
    priority: h.risk_score >= 85 ? 'CRITICAL' : 'HIGH',
    department: 'Nagpur GIS Center',
    status: 'REPORTED'
  }));

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      
      {/* Sub Header & Sub Tabs */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-gray-200/80 pb-4">
        <div>
          <div className="flex items-center space-x-2 text-amber-600 font-extrabold text-xs uppercase tracking-widest">
            <Flame className="w-4 h-4" />
            <span>GIS Cluster Detector • Radius 500m</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-charcoal">Civic Hotspot Intelligence</h2>
        </div>

        {/* Secondary Sub Tabs */}
        <div className="flex items-center space-x-1 bg-gray-100 p-1 rounded-2xl">
          <button
            onClick={() => setSubTab('CURRENT_ISSUES')}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all ${
              subTab === 'CURRENT_ISSUES' ? 'bg-white text-charcoal shadow-sm' : 'text-gray-500 hover:text-charcoal'
            }`}
          >
            Current Issues
          </button>
          <button
            onClick={() => setSubTab('HOTSPOTS')}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all ${
              subTab === 'HOTSPOTS' ? 'bg-amber-600 text-white shadow-sm' : 'text-gray-500 hover:text-charcoal'
            }`}
          >
            Hotspots (Clusters)
          </button>
          <button
            onClick={() => setSubTab('FUTURE_RISK')}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all ${
              subTab === 'FUTURE_RISK' ? 'bg-white text-charcoal shadow-sm' : 'text-gray-500 hover:text-charcoal'
            }`}
          >
            Future Risk
          </button>
        </div>
      </div>

      {/* MAP & CARDS GRID */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* LEAFLET HOTSPOT MAP */}
        <div className="lg:col-span-2 space-y-3">
          <div className="bg-white rounded-3xl p-4 border border-gray-200/80 shadow-card space-y-3">
            <div className="flex items-center justify-between text-xs font-bold text-gray-500 px-1">
              <span className="flex items-center gap-1.5"><MapPin className="w-4 h-4 text-emerald-600" /> Nagpur Ward Hotspot Cluster Map</span>
              <span className="font-mono text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-md border border-emerald-200">
                PULSE: CRITICAL CLUSTERS
              </span>
            </div>

            <LeafletMap
              reports={mapReports as any}
              center={[21.1458, 79.0882]}
              zoom={13}
              height="380px"
            />

            <div className="flex items-center justify-around text-[11px] font-bold text-gray-600 pt-1">
              <span className="flex items-center gap-1"><span className="w-3 h-3 rounded-full bg-emerald-500 inline-block" /> 🟢 Low Risk (0-39)</span>
              <span className="flex items-center gap-1"><span className="w-3 h-3 rounded-full bg-amber-500 inline-block" /> 🟡 Medium (40-59)</span>
              <span className="flex items-center gap-1"><span className="w-3 h-3 rounded-full bg-orange-500 inline-block" /> 🟠 High (60-79)</span>
              <span className="flex items-center gap-1"><span className="w-3 h-3 rounded-full bg-red-500 animate-ping inline-block" /> 🔴 Critical (80-100)</span>
            </div>
          </div>
        </div>

        {/* SELECTED HOTSPOT DETAILS PANEL */}
        <div className="space-y-4">
          {selectedHotspot ? (
            <div className="bg-white rounded-3xl p-6 border-2 border-amber-300 shadow-card space-y-5 animate-in fade-in">
              
              <div className="flex items-center justify-between border-b border-gray-100 pb-3">
                <span className="text-xs font-black text-amber-900 bg-amber-100 px-3 py-1 rounded-full uppercase tracking-wider font-mono">
                  🔥 CIVIC HOTSPOT ({selectedHotspot.ward})
                </span>
                <span className="text-xs font-bold text-gray-500 font-mono">{selectedHotspot.id}</span>
              </div>

              <div>
                <h3 className="font-extrabold text-xl text-charcoal">{selectedHotspot.area_name}</h3>
                <p className="text-xs text-gray-600 mt-1 leading-relaxed">{selectedHotspot.description}</p>
              </div>

              {/* METRICS GRID */}
              <div className="grid grid-cols-2 gap-3 text-xs">
                <div className="bg-gray-50 p-3 rounded-2xl border border-gray-200">
                  <span className="text-gray-400 font-bold block text-[10px] uppercase">Dominant Issue</span>
                  <span className="font-extrabold text-charcoal text-sm">{selectedHotspot.dominant_category}</span>
                </div>

                <div className="bg-gray-50 p-3 rounded-2xl border border-gray-200">
                  <span className="text-gray-400 font-bold block text-[10px] uppercase">Accumulated Reports</span>
                  <span className="font-extrabold text-amber-700 text-sm font-mono">{selectedHotspot.report_count} Reports</span>
                </div>

                <div className="bg-gray-50 p-3 rounded-2xl border border-gray-200">
                  <span className="text-gray-400 font-bold block text-[10px] uppercase">Risk Score</span>
                  <span className="font-black text-red-600 text-sm font-mono">{selectedHotspot.risk_score} / 100</span>
                </div>

                <div className="bg-gray-50 p-3 rounded-2xl border border-gray-200">
                  <span className="text-gray-400 font-bold block text-[10px] uppercase">Civic Impact Score</span>
                  <span className="font-black text-purple-700 text-sm font-mono">{selectedHotspot.impact_score} / 100</span>
                </div>
              </div>

              {/* SENSITIVE LOCATIONS */}
              <div className="bg-emerald-50/80 p-4 rounded-2xl border border-emerald-200 space-y-1.5">
                <span className="text-[10px] font-extrabold uppercase text-emerald-800 tracking-wider block">Sensitive Nearby Exposure</span>
                <div className="flex flex-wrap gap-1">
                  {selectedHotspot.sensitive_locations.map((loc, idx) => (
                    <span key={idx} className="bg-white/90 text-emerald-950 text-[11px] font-semibold px-2.5 py-0.5 rounded-md border border-emerald-200">
                      📍 {loc}
                    </span>
                  ))}
                </div>
              </div>

            </div>
          ) : (
            <div className="bg-white rounded-3xl p-8 text-center text-gray-500 text-xs font-medium border border-gray-200">
              Select a hotspot on the map to view detailed analytics.
            </div>
          )}
        </div>

      </div>

      {/* HOTSPOTS LIST CARDS */}
      <div className="space-y-4 pt-2">
        <h3 className="text-lg font-extrabold text-charcoal">All Identified Ward Clusters ({hotspots.length})</h3>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {hotspots.map(h => (
            <div 
              key={h.id}
              onClick={() => setSelectedHotspot(h)}
              className={`p-5 rounded-3xl border transition-all cursor-pointer space-y-3 ${
                selectedHotspot?.id === h.id
                  ? 'border-2 border-amber-500 bg-amber-50/40 shadow-md ring-2 ring-amber-500/20'
                  : 'border-gray-200/80 bg-white hover:border-gray-300 shadow-sm'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-extrabold text-amber-800 bg-amber-100 px-2.5 py-0.5 rounded-full font-mono uppercase">
                  🔥 {h.ward}
                </span>
                <span className="text-xs font-black text-red-600 font-mono">Risk {h.risk_score}/100</span>
              </div>

              <div>
                <h4 className="font-extrabold text-base text-charcoal line-clamp-1">{h.area_name}</h4>
                <p className="text-xs text-gray-500 mt-0.5">{h.report_count} reports • {h.dominant_category}</p>
              </div>

              <div className="flex items-center justify-between border-t border-gray-100 pt-3 text-xs font-bold text-gray-600">
                <span>Impact: <strong className="text-purple-700 font-mono">{h.impact_score}/100</strong></span>
                <span className="text-emerald-700 underline text-[11px]">View Details →</span>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};
