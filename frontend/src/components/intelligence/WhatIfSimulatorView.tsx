import React, { useState, useEffect } from 'react';
import type { SimulationResult } from '../../types/intelligence';
import { simulateIntervention } from '../../services/api';
import { Sliders } from 'lucide-react';

export const WhatIfSimulatorView: React.FC = () => {
  const [drainagePct, setDrainagePct] = useState<number>(50);
  const [maintenancePct, setMaintenancePct] = useState<number>(50);
  const [cleaningPct, setCleaningPct] = useState<number>(50);
  const [monitoringPct, setMonitoringPct] = useState<number>(50);

  const [result, setResult] = useState<SimulationResult | null>(null);

  useEffect(() => {
    simulateIntervention({
      drainage_improvement_pct: drainagePct,
      preventive_maintenance_pct: maintenancePct,
      drain_cleaning_pct: cleaningPct,
      sensor_monitoring_pct: monitoringPct
    }).then(res => setResult(res));
  }, [drainagePct, maintenancePct, cleaningPct, monitoringPct]);

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-purple-950 via-charcoal to-indigo-950 text-white p-8 sm:p-10 rounded-3xl shadow-xl border border-purple-500/20 space-y-3 relative overflow-hidden">
        <div className="flex items-center justify-between">
          <span className="text-[10px] font-black uppercase tracking-widest text-purple-300 bg-purple-900/70 px-3 py-1 rounded-full border border-purple-700">
            INTERACTIVE CITY SIMULATOR ⭐
          </span>
          <span className="text-xs font-mono font-bold text-purple-300">Deterministic Model</span>
        </div>

        <div>
          <h2 className="text-3xl sm:text-5xl font-black font-display">What If?</h2>
          <p className="text-xs sm:text-sm text-gray-300 mt-1 max-w-xl font-normal leading-relaxed">
            See how preventive municipal interventions could change future civic risk in real time.
          </p>
        </div>

        <p className="text-xs text-purple-200/80 pt-1 font-medium font-mono">
          "{result?.disclaimer || 'Prototype Scenario Simulation'}"
        </p>
      </div>

      {/* BEFORE VS AFTER RISK DELTA COMPARISON */}
      {result && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          
          {/* WITHOUT INTERVENTION */}
          <div className="bg-white p-7 rounded-3xl border-2 border-red-200 shadow-card space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-extrabold text-red-600 uppercase tracking-widest">WITHOUT INTERVENTION</span>
              <span className="px-2.5 py-0.5 rounded bg-red-100 text-red-800 text-[10px] font-black uppercase">
                🔴 CRITICAL
              </span>
            </div>

            <div>
              <div className="text-5xl font-black text-red-600 font-display">{result.base_risk}</div>
              <span className="text-xs font-bold text-gray-400">/ 100 Base Infrastructure Risk</span>
            </div>

            <p className="text-xs text-gray-600 leading-relaxed">
              Standard passive maintenance without preventive drainage upgrades or sensor monitoring.
            </p>
          </div>

          {/* WITH INTERVENTION (DYNAMICALLY UPDATING) */}
          <div className="bg-gradient-to-br from-emerald-900 via-charcoal to-teal-950 text-white p-7 rounded-3xl shadow-xl space-y-4 relative overflow-hidden">
            <div className="flex items-center justify-between">
              <span className="text-xs font-extrabold text-emerald-300 uppercase tracking-widest">WITH SIMULATED INTERVENTION</span>
              <span className={`px-2.5 py-0.5 rounded text-[10px] font-black uppercase font-mono ${
                result.simulated_priority === 'CRITICAL' ? 'bg-red-500 text-white' : result.simulated_priority === 'HIGH' ? 'bg-orange-500 text-white' : 'bg-emerald-500 text-white'
              }`}>
                ✓ {result.simulated_priority}
              </span>
            </div>

            <div>
              <div className="flex items-baseline space-x-3">
                <span className="text-5xl font-black text-emerald-400 font-display tracking-tight">{result.simulated_risk}</span>
                <span className="text-xs font-bold text-emerald-300 font-mono">
                  (-{result.risk_reduction_points} Pts Saved)
                </span>
              </div>
              <span className="text-xs text-gray-300 font-medium">Dynamic Risk Score with Slider Interventions</span>
            </div>

            <div className="bg-white/10 p-3.5 rounded-2xl border border-white/10 text-xs text-emerald-200 font-mono">
              Formula: {result.formula_note}
            </div>
          </div>

        </div>
      )}

      {/* INTERACTIVE SLIDERS PANEL (REQUIREMENT 15) */}
      <div className="bg-white rounded-3xl p-7 border border-gray-200/80 shadow-card space-y-6">
        <div className="flex items-center justify-between border-b border-gray-100 pb-4">
          <div>
            <h3 className="text-xl font-extrabold text-charcoal">Preventive Intervention Controls</h3>
            <p className="text-xs text-gray-500">Drag sliders to test policy & budget allocations</p>
          </div>
          <Sliders className="w-5 h-5 text-emerald-600" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          
          {/* Slider 1: Drainage Improvement */}
          <div className="space-y-2">
            <div className="flex justify-between text-xs font-extrabold text-charcoal">
              <span>🌧️ Drainage Improvement</span>
              <span className="font-mono text-emerald-700">{drainagePct}%</span>
            </div>
            <input 
              type="range" 
              min="0" 
              max="100" 
              value={drainagePct} 
              onChange={(e) => setDrainagePct(Number(e.target.value))} 
              className="w-full accent-emerald-600 cursor-pointer"
            />
            <p className="text-[11px] text-gray-500">Culvert capacity expansion & inlet grates.</p>
          </div>

          {/* Slider 2: Preventive Maintenance */}
          <div className="space-y-2">
            <div className="flex justify-between text-xs font-extrabold text-charcoal">
              <span>🛠️ Preventive Maintenance</span>
              <span className="font-mono text-emerald-700">{maintenancePct}%</span>
            </div>
            <input 
              type="range" 
              min="0" 
              max="100" 
              value={maintenancePct} 
              onChange={(e) => setMaintenancePct(Number(e.target.value))} 
              className="w-full accent-emerald-600 cursor-pointer"
            />
            <p className="text-[11px] text-gray-500">Scheduled asphalt sealing & luminaire replacement.</p>
          </div>

          {/* Slider 3: Drain Cleaning */}
          <div className="space-y-2">
            <div className="flex justify-between text-xs font-extrabold text-charcoal">
              <span>🗑️ Drain Cleaning Frequency</span>
              <span className="font-mono text-emerald-700">{cleaningPct}%</span>
            </div>
            <input 
              type="range" 
              min="0" 
              max="100" 
              value={cleaningPct} 
              onChange={(e) => setCleaningPct(Number(e.target.value))} 
              className="w-full accent-emerald-600 cursor-pointer"
            />
            <p className="text-[11px] text-gray-500">Pre-monsoon silt & solid waste clearance.</p>
          </div>

          {/* Slider 4: Monitoring */}
          <div className="space-y-2">
            <div className="flex justify-between text-xs font-extrabold text-charcoal">
              <span>📡 IoT Sensor Monitoring</span>
              <span className="font-mono text-emerald-700">{monitoringPct}%</span>
            </div>
            <input 
              type="range" 
              min="0" 
              max="100" 
              value={monitoringPct} 
              onChange={(e) => setMonitoringPct(Number(e.target.value))} 
              className="w-full accent-emerald-600 cursor-pointer"
            />
            <p className="text-[11px] text-gray-500">Water level telemetry & automated early warning alerts.</p>
          </div>

        </div>
      </div>

    </div>
  );
};
