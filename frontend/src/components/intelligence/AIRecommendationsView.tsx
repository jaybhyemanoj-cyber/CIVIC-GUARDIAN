import React, { useState, useEffect } from 'react';
import type { AIRecommendationItem } from '../../types/intelligence';
import { fetchIntelligenceRecommendations } from '../../services/api';
import { Sparkles, CheckCircle2, MapPin } from 'lucide-react';

export const AIRecommendationsView: React.FC = () => {
  const [recommendations, setRecommendations] = useState<AIRecommendationItem[]>([]);

  useEffect(() => {
    fetchIntelligenceRecommendations().then(res => setRecommendations(res));
  }, []);

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      
      {/* Header */}
      <div className="border-b border-gray-200/80 pb-4">
        <div className="flex items-center space-x-2 text-emerald-600 font-extrabold text-xs uppercase tracking-widest">
          <Sparkles className="w-4 h-4" />
          <span>Predictive Planning Engine</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-charcoal">AI Municipal Recommendations</h2>
        <p className="text-xs sm:text-sm text-gray-500 mt-0.5">Prioritized municipal action list generated from spatial hazard telemetry & historical recurrence analysis.</p>
      </div>

      {/* RECOMMENDATION LIST CARDS */}
      <div className="space-y-4">
        {recommendations.map(item => (
          <div 
            key={item.priority_rank}
            className="bg-white rounded-3xl p-6 sm:p-7 border border-gray-200/80 shadow-card hover:shadow-card-hover transition-all space-y-4"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-gray-100 pb-3">
              <div className="flex items-center space-x-3">
                <span className="w-8 h-8 rounded-xl bg-emerald-600 text-white flex items-center justify-center font-black text-sm shadow-md font-mono">
                  #{item.priority_rank}
                </span>
                <span className="font-extrabold text-base sm:text-lg text-charcoal">{item.title}</span>
              </div>

              <div className="flex items-center space-x-2 self-start sm:self-center">
                <span className="text-[10px] font-extrabold uppercase text-emerald-800 bg-emerald-100 px-3 py-1 rounded-full border border-emerald-200">
                  Priority {item.priority_rank}
                </span>
                <span className="text-xs font-mono font-bold text-gray-500 bg-gray-100 px-2.5 py-0.5 rounded-md">
                  {item.related_issue}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
              <div className="bg-gray-50 p-4 rounded-2xl border border-gray-200 space-y-1">
                <span className="text-[10px] font-extrabold text-gray-400 uppercase tracking-widest block">Affected Zone</span>
                <span className="font-extrabold text-charcoal flex items-center gap-1.5"><MapPin className="w-3.5 h-3.5 text-emerald-600" /> {item.zone}</span>
              </div>

              <div className="bg-emerald-50/80 p-4 rounded-2xl border border-emerald-200 space-y-1">
                <span className="text-[10px] font-extrabold text-emerald-800 uppercase tracking-widest block">Expected Benefit</span>
                <span className="font-bold text-emerald-950 flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" /> {item.expected_benefit}</span>
              </div>
            </div>

            <p className="text-xs text-gray-600 bg-gray-50/70 p-3.5 rounded-2xl border border-gray-100 leading-relaxed font-normal">
              <strong>Reason:</strong> {item.reason}
            </p>
          </div>
        ))}
      </div>

    </div>
  );
};
