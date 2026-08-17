import React, { useState } from 'react';
import { IntelligenceOverview } from '../components/intelligence/IntelligenceOverview';
import { HotspotsView } from '../components/intelligence/HotspotsView';
import { RecurringIssuesView } from '../components/intelligence/RecurringIssuesView';
import { HistoricalTrendsView } from '../components/intelligence/HistoricalTrendsView';
import { DrainageIntelligenceView } from '../components/intelligence/DrainageIntelligenceView';
import { FutureRiskView } from '../components/intelligence/FutureRiskView';
import { WhatIfSimulatorView } from '../components/intelligence/WhatIfSimulatorView';
import { AIRecommendationsView } from '../components/intelligence/AIRecommendationsView';
import { Brain, Flame, Repeat, BarChart3, CloudRain, TrendingUp, Sliders, Sparkles, LayoutDashboard } from 'lucide-react';

interface CivicIntelligencePageProps {
  onNavigateMap?: () => void;
}

export type IntelligenceTab = 
  | 'overview' 
  | 'hotspots' 
  | 'recurring' 
  | 'trends' 
  | 'drainage' 
  | 'future-risk' 
  | 'simulator' 
  | 'recommendations';

const INTELLIGENCE_TABS: Array<{ id: IntelligenceTab; label: string; icon: any; isSignature?: boolean }> = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard },
  { id: 'hotspots', label: 'Hotspots', icon: Flame },
  { id: 'recurring', label: 'Recurring Issues', icon: Repeat },
  { id: 'trends', label: 'Historical Trends', icon: BarChart3 },
  { id: 'drainage', label: 'Drainage Intelligence', icon: CloudRain, isSignature: true },
  { id: 'future-risk', label: 'Future Risk (2061)', icon: TrendingUp },
  { id: 'simulator', label: 'What-If Simulator', icon: Sliders, isSignature: true },
  { id: 'recommendations', label: 'AI Recommendations', icon: Sparkles }
];

export const CivicIntelligencePage: React.FC<CivicIntelligencePageProps> = ({ onNavigateMap }) => {
  const [activeSubTab, setActiveSubTab] = useState<IntelligenceTab>('overview');

  return (
    <div className="space-y-8 pb-12">
      
      {/* PAGE HEADER */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-gray-200/80 pb-6">
        <div>
          <div className="flex items-center space-x-2 text-emerald-600 font-extrabold text-xs uppercase tracking-widest">
            <Brain className="w-5 h-5 text-emerald-600" />
            <span>CIVIC INTELLIGENCE ENGINE</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-charcoal font-display tracking-tight">Civic Intelligence</h1>
          <p className="text-xs sm:text-sm text-gray-500 mt-1 font-medium">"From civic complaints to predictive city planning."</p>
        </div>

        <div className="bg-emerald-50 border border-emerald-200 px-4 py-2 rounded-2xl self-start sm:self-center">
          <span className="text-xs font-extrabold text-emerald-900 flex items-center gap-1.5 font-mono">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
            Nagpur Ward Predictive GIS
          </span>
        </div>
      </div>

      {/* SECONDARY NAVIGATION TABS (DESKTOP HORIZONTAL, MOBILE SCROLLABLE) */}
      <div className="overflow-x-auto pb-2 border-b border-gray-200/80">
        <nav className="flex space-x-1.5 min-w-max">
          {INTELLIGENCE_TABS.map(t => {
            const Icon = t.icon;
            const isActive = activeSubTab === t.id;

            return (
              <button
                key={t.id}
                onClick={() => setActiveSubTab(t.id)}
                className={`px-4 py-2.5 rounded-2xl text-xs font-bold transition-all flex items-center space-x-2 ${
                  isActive
                    ? 'bg-charcoal text-white shadow-md shadow-charcoal/20'
                    : 'bg-white hover:bg-gray-100 text-gray-600 border border-gray-200/80'
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? 'text-emerald-400' : 'text-gray-500'}`} />
                <span>{t.label}</span>
                {t.isSignature && (
                  <span className="text-[9px] bg-amber-400 text-amber-950 font-black px-1.5 py-0.5 rounded ml-1">⭐</span>
                )}
              </button>
            );
          })}
        </nav>
      </div>

      {/* ACTIVE SUB TAB CONTENT */}
      <div>
        {activeSubTab === 'overview' && (
          <IntelligenceOverview onNavigateTab={(tab) => setActiveSubTab(tab as IntelligenceTab)} />
        )}

        {activeSubTab === 'hotspots' && (
          <HotspotsView />
        )}

        {activeSubTab === 'recurring' && (
          <RecurringIssuesView />
        )}

        {activeSubTab === 'trends' && (
          <HistoricalTrendsView />
        )}

        {activeSubTab === 'drainage' && (
          <DrainageIntelligenceView onNavigateMap={onNavigateMap} />
        )}

        {activeSubTab === 'future-risk' && (
          <FutureRiskView />
        )}

        {activeSubTab === 'simulator' && (
          <WhatIfSimulatorView />
        )}

        {activeSubTab === 'recommendations' && (
          <AIRecommendationsView />
        )}
      </div>

    </div>
  );
};
