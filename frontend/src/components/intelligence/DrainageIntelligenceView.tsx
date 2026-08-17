import React, { useState, useEffect } from 'react';
import type { DrainageIntelligenceData } from '../../types/intelligence';
import { fetchIntelligenceDrainage } from '../../services/api';
import { CloudRain, AlertTriangle, Sparkles, MapPin, Trash2 } from 'lucide-react';

interface DrainageIntelligenceViewProps {
  onNavigateMap?: () => void;
}

export const DrainageIntelligenceView: React.FC<DrainageIntelligenceViewProps> = ({ onNavigateMap }) => {
  const [data, setData] = useState<DrainageIntelligenceData | null>(null);
  const [showRiskFactorsModal, setShowRiskFactorsModal] = useState(false);

  useEffect(() => {
    fetchIntelligenceDrainage().then(res => setData(res));
  }, []);

  if (!data) return null;

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-blue-950 via-charcoal to-teal-950 text-white p-8 sm:p-10 rounded-3xl shadow-xl border border-blue-500/20 space-y-3 relative overflow-hidden">
        
        <div className="flex items-center justify-between">
          <span className="text-[10px] font-black uppercase tracking-widest text-teal-300 bg-teal-900/70 px-3 py-1 rounded-full border border-teal-700">
            SIGNATURE PREDICTIVE MODEL ⭐
          </span>
          <span className="text-xs font-mono font-bold text-gray-400">Nagpur GIS Hydrology Model</span>
        </div>

        <div>
          <h2 className="text-3xl sm:text-4xl font-extrabold font-display">{data.title}</h2>
          <p className="text-xs sm:text-sm text-gray-300 mt-1 max-w-xl font-normal leading-relaxed">{data.subtitle}</p>
        </div>

        <p className="text-xs text-blue-200/80 pt-1 font-medium">
          "The system analyzes historical civic reports and environmental factors to identify potential drainage risk zones before waterlogging occurs."
        </p>
      </div>

      {/* EARLY WARNING BANNER (REQUIREMENT 16) */}
      <div className="bg-gradient-to-r from-amber-500 via-orange-500 to-red-500 text-white p-6 rounded-3xl shadow-lg flex flex-col sm:flex-row sm:items-center justify-between gap-4 animate-pulse-subtle">
        <div className="space-y-1">
          <div className="flex items-center space-x-2 text-xs font-black uppercase tracking-widest text-amber-100 font-mono">
            <AlertTriangle className="w-4 h-4" />
            <span>EARLY WARNING NOTIFICATION ({data.early_warning.ward})</span>
          </div>
          <h4 className="font-extrabold text-base">{data.early_warning.message}</h4>
        </div>

        <button 
          onClick={() => alert("Drainage emergency crew dispatched to Ward 16 Medical Square corridor!")}
          className="px-5 py-3 rounded-2xl bg-white text-charcoal font-black text-xs shadow-md hover:bg-gray-100 active:scale-95 transition-all flex-shrink-0"
        >
          {data.early_warning.action_button} →
        </button>
      </div>

      {/* DRAINAGE RISK SCORE DISPLAY CARD */}
      <div className="bg-white rounded-3xl p-7 border border-gray-200/80 shadow-card space-y-6">
        
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-gray-100 pb-5">
          <div className="space-y-1">
            <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">Target Ward Corridor</span>
            <h3 className="text-2xl font-extrabold text-charcoal">{data.target_ward}</h3>
          </div>

          <div className="flex items-center space-x-3 bg-red-50 p-4 rounded-2xl border border-red-200">
            <CloudRain className="w-8 h-8 text-red-600" />
            <div>
              <span className="text-[10px] font-extrabold text-red-800 uppercase tracking-widest block">Calculated Risk Score</span>
              <div className="flex items-baseline space-x-2">
                <span className="text-3xl font-black text-red-600 font-display">{data.overall_drainage_risk_score}</span>
                <span className="text-xs font-bold text-gray-500">/ 100</span>
                <span className="px-2 py-0.5 rounded bg-red-600 text-white text-[10px] font-black uppercase ml-2">
                  🔴 {data.priority_class}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* WHY THIS SCORE? WEIGHTS BREAKDOWN (REQUIREMENT 11) */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h4 className="font-extrabold text-sm text-charcoal uppercase tracking-wider">Why This Score? (Transparent 5-Pillar Model)</h4>
            <span className="text-[11px] font-mono text-gray-400">Weights configured in /utils/drainageRiskConfig.ts</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {data.weights_breakdown.map((w, idx) => (
              <div key={idx} className="bg-gray-50 p-4 rounded-2xl border border-gray-200/80 flex items-center justify-between text-xs">
                <div>
                  <span className="font-extrabold text-charcoal block">{w.factor}</span>
                  <span className="text-[10px] font-bold text-emerald-700 uppercase font-mono">{w.status}</span>
                </div>
                <span className="font-black text-sm text-red-600 font-mono">+{w.points}</span>
              </div>
            ))}
          </div>
        </div>

        {/* AI RECOMMENDATION BOX */}
        <div className="bg-emerald-50 border-2 border-emerald-300 p-5 rounded-2xl space-y-2">
          <div className="flex items-center space-x-2 text-emerald-900 font-extrabold text-sm">
            <Sparkles className="w-5 h-5 text-emerald-600" />
            <span>AI-ASSISTED RECOMMENDATION</span>
          </div>
          <p className="text-xs text-emerald-950 font-medium leading-relaxed">
            "Inspect drainage inlet near Medical Square & Sakkardara underpass and clear possible solid waste obstruction before the next high-risk rainfall event."
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap gap-3 pt-2">
          <button
            onClick={() => setShowRiskFactorsModal(true)}
            className="px-5 py-3 rounded-2xl bg-charcoal hover:bg-gray-800 text-white font-extrabold text-xs shadow"
          >
            [ View Risk Factors ]
          </button>

          <button
            onClick={onNavigateMap}
            className="px-5 py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs shadow flex items-center space-x-2"
          >
            <MapPin className="w-4 h-4" />
            <span>[ View on Map ]</span>
          </button>
        </div>

      </div>

      {/* FEATURE: ROOT CAUSE ANALYSIS (REQUIREMENT 12) */}
      <div className="bg-white rounded-3xl p-7 border border-gray-200/80 shadow-card space-y-6">
        
        <div className="flex items-center justify-between border-b border-gray-100 pb-4">
          <div>
            <span className="text-[10px] font-black uppercase tracking-widest text-purple-700 bg-purple-100 px-3 py-1 rounded-full">
              {data.root_cause_analysis.analysis_label}
            </span>
            <h3 className="text-xl font-extrabold text-charcoal mt-2">Root Cause Analysis — WATERLOGGING</h3>
          </div>

          <div className="flex items-center space-x-2 bg-gray-50 p-3 rounded-2xl border border-gray-200 text-xs font-bold text-charcoal">
            <Trash2 className="w-4 h-4 text-amber-600" />
            <span>Likely Primary Factor: <strong>{data.root_cause_analysis.primary_cause}</strong></span>
          </div>
        </div>

        {/* Contributing Factors Percentages */}
        <div className="space-y-3">
          <span className="text-xs font-extrabold text-gray-400 uppercase tracking-widest">Contributing Factors Breakdown</span>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {data.root_cause_analysis.contributing_factors.map((factor, idx) => (
              <div key={idx} className="bg-gray-50 p-4 rounded-2xl border border-gray-200 space-y-1.5">
                <div className="flex justify-between text-xs font-bold text-charcoal">
                  <span>{factor.name}</span>
                  <span className="font-mono text-emerald-700">{factor.percentage}%</span>
                </div>
                <div className="w-full bg-gray-200 h-2 rounded-full overflow-hidden">
                  <div className="bg-emerald-600 h-full rounded-full" style={{ width: `${factor.percentage}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recommended Preventative Actions List */}
        <div className="space-y-2">
          <span className="text-xs font-extrabold text-gray-400 uppercase tracking-widest">Recommended Actions</span>
          <div className="space-y-2">
            {data.root_cause_analysis.recommended_actions.map((act, idx) => (
              <div key={idx} className="bg-emerald-50/70 p-3.5 rounded-2xl border border-emerald-200 text-xs text-emerald-950 font-bold flex items-center space-x-2.5">
                <span className="w-5 h-5 rounded-full bg-emerald-600 text-white flex items-center justify-center text-[10px] font-black flex-shrink-0">
                  {idx + 1}
                </span>
                <span>{act}</span>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* RISK FACTORS MODAL */}
      {showRiskFactorsModal && (
        <div className="fixed inset-0 z-50 bg-charcoal/75 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl border border-gray-100 animate-in zoom-in-95 duration-200">
            <div className="p-5 border-b border-gray-100 flex items-center justify-between bg-emerald-50">
              <h3 className="font-extrabold text-charcoal text-base">Transparent Risk Weights Matrix</h3>
              <button onClick={() => setShowRiskFactorsModal(false)} className="text-gray-400 font-bold p-1">✕</button>
            </div>
            <div className="p-6 space-y-4 text-xs">
              <p className="text-gray-600 font-medium">Scoring logic defined centrally in <code className="bg-gray-100 px-2 py-0.5 rounded font-mono">/utils/drainageRiskConfig.ts</code>:</p>

              <div className="space-y-2">
                <div className="flex justify-between p-3 bg-gray-50 rounded-xl font-bold"><span>Historical Waterlogging Max:</span><span className="font-mono text-emerald-700">25 pts</span></div>
                <div className="flex justify-between p-3 bg-gray-50 rounded-xl font-bold"><span>Previous Drain Blockage Max:</span><span className="font-mono text-emerald-700">20 pts</span></div>
                <div className="flex justify-between p-3 bg-gray-50 rounded-xl font-bold"><span>Garbage Obstruction Max:</span><span className="font-mono text-emerald-700">15 pts</span></div>
                <div className="flex justify-between p-3 bg-gray-50 rounded-xl font-bold"><span>Rainfall Exposure Index Max:</span><span className="font-mono text-emerald-700">15 pts</span></div>
                <div className="flex justify-between p-3 bg-gray-50 rounded-xl font-bold"><span>Recurrence Rate Max:</span><span className="font-mono text-emerald-700">12 pts</span></div>
                <div className="flex justify-between p-3 bg-gray-50 rounded-xl font-bold"><span>Location Elevation Max:</span><span className="font-mono text-emerald-700">5 pts</span></div>
              </div>

              <button onClick={() => setShowRiskFactorsModal(false)} className="w-full py-3 rounded-xl bg-emerald-600 text-white font-bold">Close</button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
