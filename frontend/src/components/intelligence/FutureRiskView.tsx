import React, { useState, useEffect } from 'react';
import type { FutureRiskScenario } from '../../types/intelligence';
import { fetchIntelligenceFutureRisk } from '../../services/api';
import { Cpu } from 'lucide-react';

const YEARS = [2026, 2035, 2045, 2055, 2061];

export const FutureRiskView: React.FC = () => {
  const [selectedYear, setSelectedYear] = useState<number>(2061);
  const [scenario, setScenario] = useState<FutureRiskScenario | null>(null);

  useEffect(() => {
    fetchIntelligenceFutureRisk(selectedYear).then(res => setScenario(res));
  }, [selectedYear]);

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-purple-950 via-charcoal to-indigo-950 text-white p-8 sm:p-10 rounded-3xl shadow-xl border border-purple-500/20 space-y-3 relative overflow-hidden">
        
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2 text-purple-300 font-extrabold text-xs uppercase tracking-widest font-mono">
            <Cpu className="w-4 h-4 text-purple-400" />
            <span>Civic Guardian 2061 Long-Term Simulator</span>
          </div>
          <span className="text-xs font-mono font-bold text-purple-300 bg-purple-900/60 px-3 py-1 rounded-full border border-purple-700">
            PROJECTION MODEL
          </span>
        </div>

        <div>
          <h2 className="text-3xl sm:text-5xl font-black font-display">Civic Guardian 2061</h2>
          <p className="text-xs sm:text-sm text-gray-300 mt-1 max-w-xl font-normal leading-relaxed">
            Plan today for tomorrow's city. Scenario-based future risk projections using urban expansion & climate telemetry models.
          </p>
        </div>

        <p className="text-xs text-purple-200/80 pt-1 font-medium font-mono">
          "{scenario?.disclaimer || 'Scenario-based future risk projection using historical and simulated data.'}"
        </p>
      </div>

      {/* TIMELINE YEAR SELECTOR (REQUIREMENT 14) */}
      <div className="bg-white rounded-3xl p-6 border border-gray-200/80 shadow-card space-y-4 text-center">
        <span className="text-xs font-extrabold uppercase tracking-widest text-gray-400 block">Select Timeline Projection Year</span>

        <div className="flex items-center justify-center space-x-2 sm:space-x-4 overflow-x-auto pb-1">
          {YEARS.map(y => (
            <button
              key={y}
              onClick={() => setSelectedYear(y)}
              className={`px-6 py-3 rounded-2xl font-black text-sm transition-all font-mono ${
                selectedYear === y
                  ? 'bg-purple-600 text-white shadow-lg shadow-purple-600/30 scale-105'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              {y}
            </button>
          ))}
        </div>
      </div>

      {/* SELECTED YEAR RISK OVERVIEW */}
      {scenario && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* Main Risk Display Card */}
          <div className="bg-gradient-to-br from-charcoal via-gray-900 to-purple-950 text-white p-7 rounded-3xl shadow-xl flex flex-col justify-between space-y-6">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-extrabold uppercase tracking-widest text-purple-300">Overall Civic Risk ({scenario.selected_year})</span>
              <span className="px-2.5 py-0.5 rounded bg-purple-500/20 text-purple-300 text-[10px] font-extrabold border border-purple-500/30 uppercase font-mono">
                {scenario.risk_label}
              </span>
            </div>

            <div>
              <div className="text-6xl font-black text-purple-300 font-display tracking-tight">{scenario.overall_risk_score}</div>
              <span className="text-xs text-gray-400 font-bold">/ 100 Risk Rating</span>
            </div>

            <div className="w-full bg-gray-700 h-2.5 rounded-full overflow-hidden">
              <div className="bg-purple-400 h-full rounded-full" style={{ width: `${scenario.overall_risk_score}%` }} />
            </div>
          </div>

          {/* Sector Risk Breakdown Cards */}
          <div className="lg:col-span-2 bg-white rounded-3xl p-7 border border-gray-200/80 shadow-card space-y-5">
            <h3 className="font-extrabold text-lg text-charcoal">Infrastructure Sector Risk Breakdown ({scenario.selected_year})</h3>

            <div className="space-y-4">
              {Object.entries(scenario.sector_breakdown).map(([sector, score], idx) => (
                <div key={idx} className="space-y-1.5">
                  <div className="flex justify-between text-xs font-bold text-charcoal">
                    <span>{sector}</span>
                    <span className="font-mono text-purple-700">{score} / 100</span>
                  </div>

                  <div className="w-full bg-gray-100 h-3 rounded-full overflow-hidden">
                    <div 
                      className={`h-full rounded-full transition-all duration-500 ${
                        score >= 80 ? 'bg-red-500' : score >= 60 ? 'bg-purple-600' : 'bg-emerald-500'
                      }`}
                      style={{ width: `${score}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      )}

    </div>
  );
};
