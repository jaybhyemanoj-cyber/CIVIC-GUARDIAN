import React, { useState, useEffect } from 'react';
import type { CivicPulseData } from '../types';
import { fetchCivicPulse } from '../services/api';
import { Activity, TrendingUp, TrendingDown, Clock, ShieldCheck } from 'lucide-react';

export const CivicPulsePage: React.FC = () => {
  const [pulseData, setPulseData] = useState<CivicPulseData | null>(null);

  useEffect(() => {
    fetchCivicPulse().then(data => setPulseData(data));
  }, []);

  if (!pulseData) {
    return <div className="max-w-5xl mx-auto p-12 text-center text-gray-500 font-bold">Loading Civic Pulse Analytics...</div>;
  }

  return (
    <div className="max-w-5xl mx-auto px-4 py-8 space-y-8">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-gray-200 pb-4">
        <div>
          <div className="flex items-center space-x-2 text-emerald-600 font-bold text-xs uppercase tracking-wider">
            <Activity className="w-4 h-4" />
            <span>Real-time City Analytics</span>
          </div>
          <h1 className="text-3xl font-black text-charcoal">Civic Pulse — Nagpur</h1>
          <p className="text-xs sm:text-sm text-gray-500">Autonomous infrastructure metrics across Nagpur Municipal Wards</p>
        </div>

        <div className="flex items-center space-x-2 bg-emerald-50 px-4 py-2 rounded-2xl border border-emerald-200">
          <ShieldCheck className="w-4 h-4 text-emerald-600" />
          <span className="text-xs font-bold text-emerald-800">City Health Index: 85%</span>
        </div>
      </div>

      {/* BIG CITY HEALTH & KEY METRICS GRID */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* City Health Card */}
        <div className="bg-gradient-to-br from-charcoal via-gray-900 to-gray-800 text-white p-8 rounded-3xl shadow-xl flex flex-col justify-between space-y-6">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-gray-300 uppercase tracking-widest">Nagpur Health Index</span>
            <Activity className="w-6 h-6 text-emerald-400" />
          </div>

          <div>
            <div className="text-6xl font-black text-emerald-400 tracking-tight">85%</div>
            <p className="text-xs text-gray-300 font-medium mt-2">Optimal Municipal Operational State</p>
          </div>

          <div className="w-full bg-gray-700 h-2.5 rounded-full overflow-hidden">
            <div className="bg-emerald-400 h-full rounded-full" style={{ width: '85%' }} />
          </div>
        </div>

        {/* 3 Metric Cards */}
        <div className="md:col-span-2 grid grid-cols-1 sm:grid-cols-3 gap-4">
          
          <div className="bg-white p-6 rounded-3xl border border-gray-200 shadow-card flex flex-col justify-between space-y-3">
            <div className="w-10 h-10 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
              <TrendingDown className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[11px] font-semibold text-gray-500 block">Issues This Week</span>
              <div className="text-2xl font-black text-charcoal flex items-center space-x-1 mt-1">
                <span>↓ 12%</span>
              </div>
              <span className="text-[10px] text-emerald-600 font-bold">Reduced Hazard Incidents</span>
            </div>
          </div>

          <div className="bg-white p-6 rounded-3xl border border-gray-200 shadow-card flex flex-col justify-between space-y-3">
            <div className="w-10 h-10 rounded-2xl bg-lime-50 text-lime-600 flex items-center justify-center">
              <TrendingUp className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[11px] font-semibold text-gray-500 block">Resolved Rate</span>
              <div className="text-2xl font-black text-charcoal flex items-center space-x-1 mt-1">
                <span>↑ 18%</span>
              </div>
              <span className="text-[10px] text-lime-700 font-bold">Faster Field Clearance</span>
            </div>
          </div>

          <div className="bg-white p-6 rounded-3xl border border-gray-200 shadow-card flex flex-col justify-between space-y-3">
            <div className="w-10 h-10 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center">
              <Clock className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[11px] font-semibold text-gray-500 block">Average Response</span>
              <div className="text-2xl font-black text-charcoal mt-1">4.2 hrs</div>
              <span className="text-[10px] text-amber-700 font-bold">SLA Target Met</span>
            </div>
          </div>

        </div>

      </div>

      {/* CATEGORY HEALTH BREAKDOWN */}
      <div className="bg-white p-6 rounded-3xl border border-gray-200 shadow-card space-y-6">
        <h3 className="text-sm font-extrabold uppercase tracking-wider text-gray-500">Infrastructure Sector Health</h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          
          <div className="p-4 rounded-2xl bg-gray-50 border border-gray-200 space-y-2">
            <div className="flex items-center justify-between text-xs font-bold">
              <span className="text-charcoal">🛣️ Roads</span>
              <span className="text-emerald-600">82%</span>
            </div>
            <div className="w-full bg-gray-200 h-2 rounded-full overflow-hidden">
              <div className="bg-emerald-500 h-full rounded-full" style={{ width: '82%' }} />
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-gray-50 border border-gray-200 space-y-2">
            <div className="flex items-center justify-between text-xs font-bold">
              <span className="text-charcoal">🗑️ Cleanliness</span>
              <span className="text-emerald-600">91%</span>
            </div>
            <div className="w-full bg-gray-200 h-2 rounded-full overflow-hidden">
              <div className="bg-emerald-500 h-full rounded-full" style={{ width: '91%' }} />
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-gray-50 border border-gray-200 space-y-2">
            <div className="flex items-center justify-between text-xs font-bold">
              <span className="text-charcoal">💡 Lighting</span>
              <span className="text-emerald-600">88%</span>
            </div>
            <div className="w-full bg-gray-200 h-2 rounded-full overflow-hidden">
              <div className="bg-emerald-500 h-full rounded-full" style={{ width: '88%' }} />
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-gray-50 border border-gray-200 space-y-2">
            <div className="flex items-center justify-between text-xs font-bold">
              <span className="text-charcoal">🚰 Water</span>
              <span className="text-amber-600">79%</span>
            </div>
            <div className="w-full bg-gray-200 h-2 rounded-full overflow-hidden">
              <div className="bg-amber-500 h-full rounded-full" style={{ width: '79%' }} />
            </div>
          </div>

        </div>
      </div>

      {/* WEEKLY ACTIVITY BAR CHART */}
      <div className="bg-white p-6 rounded-3xl border border-gray-200 shadow-card space-y-6">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-extrabold uppercase tracking-wider text-gray-500">Weekly Reported vs Resolved Trend</h3>
          <span className="text-xs font-semibold text-gray-500">Nagpur Wards 1-38</span>
        </div>

        <div className="h-44 flex items-end justify-between gap-3 pt-6 px-2">
          {pulseData.weekly_trend.map((item, idx) => (
            <div key={idx} className="flex-1 flex flex-col items-center gap-2 h-full justify-end">
              <div className="w-full flex items-end justify-center gap-1.5 h-full">
                {/* Reported bar */}
                <div 
                  className="w-3 bg-gray-300 rounded-t-lg transition-all"
                  style={{ height: `${(item.reported / 60) * 100}%` }}
                  title={`Reported: ${item.reported}`}
                />
                {/* Resolved bar */}
                <div 
                  className="w-3 bg-emerald-500 rounded-t-lg transition-all shadow-xs"
                  style={{ height: `${(item.resolved / 60) * 100}%` }}
                  title={`Resolved: ${item.resolved}`}
                />
              </div>
              <span className="text-[11px] font-bold text-gray-500">{item.day}</span>
            </div>
          ))}
        </div>

        <div className="flex items-center justify-center space-x-6 border-t border-gray-100 pt-4 text-xs font-bold text-gray-600">
          <span className="flex items-center space-x-1.5"><span className="w-3 h-3 rounded-md bg-gray-300" /> <span>Reported</span></span>
          <span className="flex items-center space-x-1.5"><span className="w-3 h-3 rounded-md bg-emerald-500" /> <span>Resolved</span></span>
        </div>
      </div>

    </div>
  );
};
