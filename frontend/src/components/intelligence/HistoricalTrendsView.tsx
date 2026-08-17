import React, { useState, useEffect } from 'react';
import type { HistoricalTrendsResponse } from '../../types/intelligence';
import { fetchIntelligenceTrends } from '../../services/api';
import { BarChart3, Sparkles } from 'lucide-react';

export const HistoricalTrendsView: React.FC = () => {
  const [timeframe, setTimeframe] = useState<string>('30d');
  const [category, setCategory] = useState<string>('all');
  const [trends, setTrends] = useState<HistoricalTrendsResponse | null>(null);

  useEffect(() => {
    fetchIntelligenceTrends(timeframe, category).then(data => setTrends(data));
  }, [timeframe, category]);

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      
      {/* Header & Filter Controls */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-gray-200/80 pb-4">
        <div>
          <div className="flex items-center space-x-2 text-purple-600 font-extrabold text-xs uppercase tracking-widest">
            <BarChart3 className="w-4 h-4" />
            <span>Multi-Month Temporal GIS Analytics</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-charcoal">Historical Civic Trends</h2>
        </div>

        {/* Filters Bar */}
        <div className="flex flex-wrap items-center gap-2">
          
          {/* Timeframe Chips */}
          <div className="flex items-center space-x-1 bg-gray-100 p-1 rounded-2xl">
            {['7d', '30d', '6m', '1y'].map(t => (
              <button
                key={t}
                onClick={() => setTimeframe(t)}
                className={`px-3 py-1 rounded-xl text-xs font-bold uppercase transition-all ${
                  timeframe === t ? 'bg-charcoal text-white shadow-sm' : 'text-gray-600 hover:text-charcoal'
                }`}
              >
                {t}
              </button>
            ))}
          </div>

          {/* Category Dropdown */}
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="px-3.5 py-1.5 rounded-2xl bg-white border border-gray-200 text-xs font-bold text-charcoal focus:outline-none shadow-xs"
          >
            <option value="all">All Categories</option>
            <option value="pothole">Pothole</option>
            <option value="garbage">Garbage Dump</option>
            <option value="waterlogging">Waterlogging</option>
            <option value="water_leakage">Water Leakage</option>
            <option value="streetlight">Streetlight</option>
            <option value="road_damage">Road Damage</option>
          </select>

        </div>
      </div>

      {/* SUMMARY COUNTERS */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
        
        <div className="bg-white p-5 rounded-3xl border border-gray-200/80 shadow-card">
          <span className="text-[10px] font-extrabold text-gray-400 uppercase tracking-widest block">Total Reports</span>
          <div className="text-3xl font-black text-charcoal font-display mt-1">{trends?.total_reports || 428}</div>
          <span className="text-[11px] text-gray-500 font-medium">In selected range</span>
        </div>

        <div className="bg-white p-5 rounded-3xl border border-emerald-200/80 shadow-card">
          <span className="text-[10px] font-extrabold text-emerald-700 uppercase tracking-widest block">Resolved</span>
          <div className="text-3xl font-black text-emerald-600 font-display mt-1">{trends?.resolved_reports || 384}</div>
          <span className="text-[11px] text-emerald-700 font-medium">94% Resolution</span>
        </div>

        <div className="bg-white p-5 rounded-3xl border border-blue-200/80 shadow-card">
          <span className="text-[10px] font-extrabold text-blue-700 uppercase tracking-widest block">Recurring</span>
          <div className="text-3xl font-black text-blue-600 font-display mt-1">{trends?.recurring_reports || 62}</div>
          <span className="text-[11px] text-blue-700 font-medium">Repeated locations</span>
        </div>

        <div className="bg-white p-5 rounded-3xl border border-red-200/80 shadow-card">
          <span className="text-[10px] font-extrabold text-red-700 uppercase tracking-widest block">Critical</span>
          <div className="text-3xl font-black text-red-600 font-display mt-1">{trends?.critical_reports || 48}</div>
          <span className="text-[11px] text-red-700 font-medium">High SLA hazard</span>
        </div>

        <div className="bg-white p-5 rounded-3xl border border-amber-200/80 shadow-card">
          <span className="text-[10px] font-extrabold text-amber-700 uppercase tracking-widest block">Avg Resolution</span>
          <div className="text-3xl font-black text-amber-600 font-display mt-1">{trends?.avg_resolution_hours || 7.4}h</div>
          <span className="text-[11px] text-amber-700 font-medium">Mean dispatch time</span>
        </div>

      </div>

      {/* AUTOMATED NATURAL LANGUAGE INSIGHTS BANNER */}
      {trends?.automated_insights && (
        <div className="bg-gradient-to-r from-purple-900 via-charcoal to-gray-900 text-white p-6 rounded-3xl shadow-xl space-y-3">
          <div className="flex items-center space-x-2 text-purple-300 font-extrabold text-xs uppercase tracking-widest">
            <Sparkles className="w-4 h-4 text-purple-400" />
            <span>Automated Trend Insights</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs font-medium">
            {trends.automated_insights.map((insight, idx) => (
              <div key={idx} className="bg-white/10 p-4 rounded-2xl border border-white/10 leading-relaxed text-gray-200">
                "{insight}"
              </div>
            ))}
          </div>
        </div>
      )}

      {/* MINIMAL VISUAL BAR CHART */}
      <div className="bg-white p-6 sm:p-7 rounded-3xl border border-gray-200/80 shadow-card space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-extrabold text-lg text-charcoal">Monthly Reported vs Waterlogging Volume</h3>
            <p className="text-xs text-gray-500">Nagpur ward historical breakdown (Mar 2026 - Aug 2026)</p>
          </div>
          <span className="text-[11px] font-mono font-bold text-gray-400 bg-gray-100 px-2.5 py-1 rounded-md">
            Simulated / Demo Data
          </span>
        </div>

        {/* Visual Bar Chart Visualization */}
        <div className="space-y-4 pt-2">
          {trends?.monthly_breakdown.map((m, idx) => (
            <div key={idx} className="space-y-1.5">
              <div className="flex justify-between text-xs font-bold text-gray-700 font-mono">
                <span>{m.month}</span>
                <span>Potholes: {m.pothole} • Waterlogging: {m.waterlogging} • Garbage: {m.garbage}</span>
              </div>

              <div className="w-full bg-gray-100 h-4 rounded-full overflow-hidden flex">
                <div className="bg-amber-500 h-full" style={{ width: `${(m.pothole / 300) * 100}%` }} title="Pothole" />
                <div className="bg-blue-500 h-full" style={{ width: `${(m.waterlogging / 300) * 100}%` }} title="Waterlogging" />
                <div className="bg-emerald-500 h-full" style={{ width: `${(m.garbage / 300) * 100}%` }} title="Garbage" />
              </div>
            </div>
          ))}
        </div>

        <div className="flex items-center justify-center space-x-6 text-xs font-bold text-gray-600 pt-2 border-t border-gray-100">
          <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded bg-amber-500" /> Potholes</span>
          <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded bg-blue-500" /> Waterlogging</span>
          <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded bg-emerald-500" /> Garbage Dump</span>
        </div>
      </div>

    </div>
  );
};
