import React, { useState, useEffect } from 'react';
import type { RecurringIssueItem } from '../../types/intelligence';
import { fetchIntelligenceRecurring } from '../../services/api';
import { Repeat, History, Sparkles, Calendar, Clock } from 'lucide-react';

export const RecurringIssuesView: React.FC = () => {
  const [recurringList, setRecurringList] = useState<RecurringIssueItem[]>([]);
  const [selectedItem, setSelectedItem] = useState<RecurringIssueItem | null>(null);

  useEffect(() => {
    fetchIntelligenceRecurring().then(data => {
      setRecurringList(data);
      if (data.length > 0) setSelectedItem(data[0]);
    });
  }, []);

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      
      {/* Header */}
      <div className="border-b border-gray-200/80 pb-4">
        <div className="flex items-center space-x-2 text-blue-600 font-extrabold text-xs uppercase tracking-widest">
          <Repeat className="w-4 h-4" />
          <span>Infrastructure Defect Recurrence Analyzer</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-charcoal">Recurring Issue Intelligence</h2>
        <p className="text-xs sm:text-sm text-gray-500 mt-0.5">Identifies civic problems that repeatedly manifest at the exact same ward location despite past repairs.</p>
      </div>

      {/* RECURRING ISSUES CARDS LIST */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        <div className="lg:col-span-2 space-y-4">
          {recurringList.map(item => (
            <div 
              key={item.id}
              onClick={() => setSelectedItem(item)}
              className={`bg-white rounded-3xl p-6 border transition-all cursor-pointer space-y-5 ${
                selectedItem?.id === item.id
                  ? 'border-2 border-blue-500 bg-blue-50/20 shadow-md ring-2 ring-blue-500/20'
                  : 'border-gray-200/80 hover:border-gray-300 shadow-card'
              }`}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <span className="font-extrabold text-xs text-blue-800 font-mono bg-blue-100 px-2.5 py-0.5 rounded-md">
                    {item.ward}
                  </span>
                  <span className="text-xs font-extrabold text-charcoal">{item.category}</span>
                </div>

                <span className={`text-[10px] font-black px-2.5 py-1 rounded-full font-mono uppercase ${
                  item.classification === 'VERY HIGH' || item.classification === 'HIGH'
                    ? 'bg-red-100 text-red-800 border border-red-200'
                    : 'bg-amber-100 text-amber-800'
                }`}>
                  Recurrence: {item.classification} ({item.recurrence_rate_pct}%)
                </span>
              </div>

              <div>
                <h3 className="font-extrabold text-lg text-charcoal">{item.location_name}</h3>
                <p className="text-xs text-gray-500 mt-0.5">Department: {item.department}</p>
              </div>

              {/* Formula & Breakdown Stats */}
              <div className="grid grid-cols-3 gap-3 text-center bg-gray-50 p-3.5 rounded-2xl border border-gray-200 text-xs">
                <div>
                  <span className="text-gray-400 font-semibold block text-[10px] uppercase">Total Reports</span>
                  <span className="font-black text-charcoal text-base font-mono">{item.total_reports}</span>
                </div>

                <div>
                  <span className="text-gray-400 font-semibold block text-[10px] uppercase">Recurring Count</span>
                  <span className="font-black text-blue-700 text-base font-mono">{item.recurring_reports}</span>
                </div>

                <div>
                  <span className="text-gray-400 font-semibold block text-[10px] uppercase">Previous Repairs</span>
                  <span className="font-black text-emerald-700 text-base font-mono">{item.previous_repairs}</span>
                </div>
              </div>

              {/* AI INSIGHT BANNER */}
              <div className="bg-amber-50/90 border border-amber-200 p-4 rounded-2xl flex items-start space-x-2.5 text-xs text-amber-950 font-medium">
                <Sparkles className="w-4 h-4 text-amber-600 flex-shrink-0 mt-0.5" />
                <div>
                  <span className="font-extrabold text-amber-900 block text-[11px] uppercase">AI-ASSISTED INFRASTRUCTURE INSIGHT</span>
                  "{item.ai_insight}"
                </div>
              </div>

            </div>
          ))}
        </div>

        {/* DETAILED RECURRENCE HISTORY DRAWER */}
        <div className="space-y-4">
          {selectedItem && (
            <div className="bg-white rounded-3xl p-6 border border-gray-200/80 shadow-card space-y-5 animate-in fade-in">
              
              <div className="flex items-center justify-between border-b border-gray-100 pb-3">
                <span className="text-xs font-black text-charcoal font-mono uppercase">Issue History ({selectedItem.id})</span>
                <History className="w-4 h-4 text-gray-400" />
              </div>

              <div className="space-y-2">
                <h4 className="font-extrabold text-base text-charcoal">{selectedItem.location_name}</h4>
                <p className="text-xs text-gray-500 font-mono">Recurrence Formula: ({selectedItem.recurring_reports} / {selectedItem.total_reports}) × 100 = {selectedItem.recurrence_rate_pct}%</p>
              </div>

              {/* Timeline Info */}
              <div className="space-y-3 text-xs pt-1">
                <div className="flex items-center justify-between bg-gray-50 p-3 rounded-2xl border border-gray-200">
                  <span className="flex items-center gap-1.5 font-semibold text-gray-600"><Calendar className="w-3.5 h-3.5 text-gray-400" /> First Reported</span>
                  <span className="font-extrabold text-charcoal font-mono">{selectedItem.first_occurrence}</span>
                </div>

                <div className="flex items-center justify-between bg-gray-50 p-3 rounded-2xl border border-gray-200">
                  <span className="flex items-center gap-1.5 font-semibold text-gray-600"><Calendar className="w-3.5 h-3.5 text-blue-600" /> Latest Reported</span>
                  <span className="font-extrabold text-blue-700 font-mono">{selectedItem.latest_occurrence}</span>
                </div>

                <div className="flex items-center justify-between bg-gray-50 p-3 rounded-2xl border border-gray-200">
                  <span className="flex items-center gap-1.5 font-semibold text-gray-600"><Clock className="w-3.5 h-3.5 text-emerald-600" /> Avg Repair SLA</span>
                  <span className="font-extrabold text-emerald-700 font-mono">{selectedItem.avg_resolution_hours} hrs</span>
                </div>
              </div>

              {/* Simulated Data Badge */}
              <div className="bg-gray-100 p-3 rounded-xl text-center text-[10px] font-bold text-gray-500 font-mono border border-gray-200">
                Demo / Simulated Recurrence Analysis
              </div>

            </div>
          )}
        </div>

      </div>

    </div>
  );
};
