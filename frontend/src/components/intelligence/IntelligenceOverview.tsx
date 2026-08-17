import React, { useState, useEffect } from 'react';
import type { IntelligenceSummary } from '../../types/intelligence';
import { fetchIntelligenceSummary } from '../../services/api';
import { Shield, Flame, Repeat, TrendingUp, Sparkles, ArrowRight, Cpu } from 'lucide-react';

interface IntelligenceOverviewProps {
  onNavigateTab: (tab: string) => void;
}

export const IntelligenceOverview: React.FC<IntelligenceOverviewProps> = ({ onNavigateTab }) => {
  const [summary, setSummary] = useState<IntelligenceSummary | null>(null);

  useEffect(() => {
    fetchIntelligenceSummary().then(data => setSummary(data));
  }, []);

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      
      {/* HERO BANNER */}
      <div className="relative overflow-hidden bg-gradient-to-br from-charcoal via-gray-900 to-emerald-950 text-white p-8 sm:p-10 rounded-3xl shadow-xl border border-white/10">
        
        {/* Ambient Glow background */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative max-w-3xl space-y-4">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-mono font-bold border border-emerald-500/30">
            <Cpu className="w-3.5 h-3.5 animate-pulse" />
            <span>NAGPUR PREDICTIVE GIS ENGINE v3.4</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-black tracking-tight leading-tight font-display">
            Understand today's problems. <br />
            <span className="bg-gradient-to-r from-emerald-400 via-teal-300 to-lime-400 bg-clip-text text-transparent">
              Predict tomorrow's risks. Plan a better city.
            </span>
          </h2>

          <p className="text-xs sm:text-sm text-gray-300 font-normal leading-relaxed max-w-2xl">
            Civic Guardian doesn't just report complaints. It learns from recurring patterns, calculates spatial impact clusters, predicts future infrastructure decay, and simulates preventive interventions.
          </p>

          <div className="flex flex-wrap gap-2.5 pt-2 text-[11px] font-mono text-emerald-300">
            <span className="bg-white/10 px-2.5 py-1 rounded-lg border border-white/10">Ward GIS Sync Active</span>
            <span className="bg-white/10 px-2.5 py-1 rounded-lg border border-white/10">428 Historical Reports Analyzed</span>
            <span className="bg-emerald-900/60 text-emerald-200 px-2.5 py-1 rounded-lg border border-emerald-700">Simulated / Demo Data</span>
          </div>
        </div>
      </div>

      {/* 4 SUMMARY CARDS (SECTION 5 SPECIFICATION) */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
        
        {/* Card 1: Civic Risk Index */}
        <div 
          onClick={() => onNavigateTab('drainage')}
          className="bg-white p-6 rounded-3xl border border-gray-200/80 shadow-card hover:shadow-card-hover cursor-pointer transition-all space-y-4 group"
        >
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-extrabold text-gray-400 uppercase tracking-widest">Civic Risk Index</span>
            <div className="w-8 h-8 rounded-xl bg-red-50 text-red-600 flex items-center justify-center font-bold">
              <Shield className="w-4 h-4" />
            </div>
          </div>
          <div>
            <div className="flex items-baseline space-x-2">
              <span className="text-4xl font-black text-charcoal font-display">{summary?.civic_risk_index || 74}</span>
              <span className="text-xs font-bold text-gray-400">/ 100</span>
            </div>
            <span className="inline-block mt-1 text-[10px] font-extrabold text-red-700 bg-red-100 px-2 py-0.5 rounded font-mono uppercase">
              {summary?.risk_label || 'HIGH'}
            </span>
          </div>
          <div className="text-[11px] font-semibold text-emerald-700 group-hover:underline flex items-center gap-1">
            <span>Explore Predictive Engine</span>
            <ArrowRight className="w-3 h-3" />
          </div>
        </div>

        {/* Card 2: Active Hotspots */}
        <div 
          onClick={() => onNavigateTab('hotspots')}
          className="bg-white p-6 rounded-3xl border border-gray-200/80 shadow-card hover:shadow-card-hover cursor-pointer transition-all space-y-4 group"
        >
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-extrabold text-gray-400 uppercase tracking-widest">Active Hotspots</span>
            <div className="w-8 h-8 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center font-bold">
              <Flame className="w-4 h-4" />
            </div>
          </div>
          <div>
            <div className="text-4xl font-black text-charcoal font-display">{summary?.active_hotspots_count || 12}</div>
            <p className="text-[11px] text-gray-500 mt-1 font-medium">Spatial Clusters (&gt;5 reports / 500m)</p>
          </div>
          <div className="text-[11px] font-semibold text-emerald-700 group-hover:underline flex items-center gap-1">
            <span>View Hotspot Clusters</span>
            <ArrowRight className="w-3 h-3" />
          </div>
        </div>

        {/* Card 3: Recurring Issues */}
        <div 
          onClick={() => onNavigateTab('recurring')}
          className="bg-white p-6 rounded-3xl border border-gray-200/80 shadow-card hover:shadow-card-hover cursor-pointer transition-all space-y-4 group"
        >
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-extrabold text-gray-400 uppercase tracking-widest">Recurring Issues</span>
            <div className="w-8 h-8 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center font-bold">
              <Repeat className="w-4 h-4" />
            </div>
          </div>
          <div>
            <div className="text-4xl font-black text-charcoal font-display">{summary?.recurring_issues_count || 146}</div>
            <p className="text-[11px] text-gray-500 mt-1 font-medium">Repeated Ward Defect Locations</p>
          </div>
          <div className="text-[11px] font-semibold text-emerald-700 group-hover:underline flex items-center gap-1">
            <span>Analyze Recurrence</span>
            <ArrowRight className="w-3 h-3" />
          </div>
        </div>

        {/* Card 4: Future Risk 2061 */}
        <div 
          onClick={() => onNavigateTab('future-risk')}
          className="bg-white p-6 rounded-3xl border border-gray-200/80 shadow-card hover:shadow-card-hover cursor-pointer transition-all space-y-4 group"
        >
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-extrabold text-gray-400 uppercase tracking-widest">Future Risk</span>
            <div className="w-8 h-8 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center font-bold">
              <TrendingUp className="w-4 h-4" />
            </div>
          </div>
          <div>
            <div className="flex items-baseline space-x-2">
              <span className="text-4xl font-black text-charcoal font-display">{summary?.future_risk_2061 || 82}</span>
              <span className="text-xs font-mono font-bold text-purple-700 bg-purple-100 px-2 py-0.5 rounded">2061</span>
            </div>
            <p className="text-[11px] text-gray-500 mt-1 font-medium">Long-term Infrastructure Projection</p>
          </div>
          <div className="text-[11px] font-semibold text-emerald-700 group-hover:underline flex items-center gap-1">
            <span>Explore 2061 Projections</span>
            <ArrowRight className="w-3 h-3" />
          </div>
        </div>

      </div>

      {/* QUICK FEATURE MODULES GRID */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
        
        {/* Signature Feature: Drainage Intelligence ⭐ */}
        <div 
          onClick={() => onNavigateTab('drainage')}
          className="bg-gradient-to-br from-emerald-50 to-teal-50/70 p-7 rounded-3xl border border-emerald-200 shadow-card hover:shadow-card-hover cursor-pointer transition-all space-y-4"
        >
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-black uppercase tracking-widest text-emerald-800 bg-emerald-100 px-3 py-1 rounded-full border border-emerald-300">
              SIGNATURE FEATURE ⭐
            </span>
            <Sparkles className="w-5 h-5 text-emerald-600" />
          </div>

          <div>
            <h3 className="text-xl font-extrabold text-charcoal">Predictive Drainage Intelligence</h3>
            <p className="text-xs text-gray-600 mt-1 leading-relaxed">
              Transparent 5-pillar risk scoring model analyzing monsoon rainfall, solid waste culvert blockage, elevation, & recurring waterlogging history.
            </p>
          </div>

          <div className="flex items-center justify-between border-t border-emerald-200/80 pt-3 text-xs font-bold text-emerald-800">
            <span>Ward 16 Drainage Risk: 87/100 (CRITICAL)</span>
            <span className="text-emerald-700 flex items-center gap-1">Open Engine →</span>
          </div>
        </div>

        {/* Signature Feature: What-If City Simulator ⭐ */}
        <div 
          onClick={() => onNavigateTab('simulator')}
          className="bg-gradient-to-br from-purple-50 to-indigo-50/70 p-7 rounded-3xl border border-purple-200 shadow-card hover:shadow-card-hover cursor-pointer transition-all space-y-4"
        >
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-black uppercase tracking-widest text-purple-800 bg-purple-100 px-3 py-1 rounded-full border border-purple-300">
              INTERACTIVE SIMULATOR ⭐
            </span>
            <TrendingUp className="w-5 h-5 text-purple-600" />
          </div>

          <div>
            <h3 className="text-xl font-extrabold text-charcoal">What-If City Simulator</h3>
            <p className="text-xs text-gray-600 mt-1 leading-relaxed">
              Test how preventive maintenance, drain cleaning, & automated IoT monitoring reduce future civic risk in real time.
            </p>
          </div>

          <div className="flex items-center justify-between border-t border-purple-200/80 pt-3 text-xs font-bold text-purple-800">
            <span>Risk Delta: 86/100 → 61/100</span>
            <span className="text-purple-700 flex items-center gap-1">Launch Simulator →</span>
          </div>
        </div>

      </div>

    </div>
  );
};
