import React, { useState, useEffect } from 'react';
import type { CivicReport } from '../types';
import { fetchDashboardData, assignWorker } from '../services/api';
import { ShieldAlert, AlertTriangle, CheckCircle2, Clock, MapPin, Sparkles } from 'lucide-react';

interface OfficerDashboardProps {
  onSelectReport: (report: CivicReport) => void;
}

interface TeamOption {
  id: string;
  name: string;
  tasks: number;
  distance: string;
  recommended: boolean;
}

const TEAMS_LIST: TeamOption[] = [
  { id: 'Road Team A', name: 'Road Team A (Rajesh Kumar)', tasks: 8, distance: '1.2 km away', recommended: false },
  { id: 'Road Team B', name: 'Road Team B (Amit Sharma)', tasks: 2, distance: '350m away', recommended: true },
  { id: 'Road Team C', name: 'Road Team C (Sanjay Patil)', tasks: 5, distance: '3.8 km away', recommended: false }
];

export const OfficerDashboard: React.FC<OfficerDashboardProps> = ({ onSelectReport }) => {
  const [reports, setReports] = useState<CivicReport[]>([]);
  const [stats, setStats] = useState({ critical: 12, high: 28, medium: 64, resolved: 892 });
  const [filter, setFilter] = useState<string>('ALL');
  
  // Assignment Modal state
  const [selectedReportForAssign, setSelectedReportForAssign] = useState<CivicReport | null>(null);
  const [selectedTeam, setSelectedTeam] = useState<string>('Road Team B');
  const [isAssigning, setIsAssigning] = useState(false);

  useEffect(() => {
    fetchDashboardData().then(data => {
      setReports(data.priority_queue);
      setStats(data.stats);
    });
  }, []);

  const filteredReports = reports.filter(r => {
    if (filter === 'ALL') return true;
    if (filter === 'ASSIGNED') return r.status === 'ASSIGNED';
    if (filter === 'UNASSIGNED') return r.status === 'REPORTED';
    return r.priority === filter;
  });

  const handleConfirmAssignment = async () => {
    if (!selectedReportForAssign) return;
    setIsAssigning(true);
    try {
      const updated = await assignWorker(selectedReportForAssign.id, selectedTeam);
      setReports(prev => prev.map(r => r.id === updated.id ? updated : r));
      setIsAssigning(false);
      setSelectedReportForAssign(null);
    } catch (err) {
      setIsAssigning(false);
      alert('Failed to assign worker');
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 space-y-8">
      
      {/* Officer Greeting Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-gradient-to-r from-charcoal via-gray-900 to-gray-800 text-white p-7 sm:p-8 rounded-3xl shadow-xl">
        <div className="space-y-1.5">
          <div className="flex items-center space-x-2 text-blue-400 font-bold text-xs uppercase tracking-widest">
            <ShieldAlert className="w-4 h-4" />
            <span>NMC Operations Command Center</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight font-display">Good evening, Officer.</h1>
          <p className="text-xs sm:text-sm text-gray-300">Live priority dispatch & AI workload balancer for Nagpur Wards.</p>
        </div>

        <div className="flex items-center space-x-2 bg-white/10 px-4 py-2 rounded-2xl border border-white/10 backdrop-blur-md self-start sm:self-center">
          <div className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping" />
          <span className="text-xs font-bold text-emerald-300">Dispatch Active</span>
        </div>
      </div>

      {/* STATS CARDS */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
        
        <div className="bg-white p-6 rounded-3xl border border-red-200/80 shadow-card flex flex-col justify-between space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-extrabold text-red-600 uppercase tracking-widest">Critical</span>
            <AlertTriangle className="w-4 h-4 text-red-500" />
          </div>
          <div className="text-4xl font-black text-charcoal font-display mt-2">{stats.critical}</div>
          <p className="text-[11px] text-gray-500 font-medium">SLA Limit &lt; 4 Hrs</p>
        </div>

        <div className="bg-white p-6 rounded-3xl border border-orange-200/80 shadow-card flex flex-col justify-between space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-extrabold text-orange-600 uppercase tracking-widest">High</span>
            <AlertTriangle className="w-4 h-4 text-orange-500" />
          </div>
          <div className="text-4xl font-black text-charcoal font-display mt-2">{stats.high}</div>
          <p className="text-[11px] text-gray-500 font-medium">SLA Limit &lt; 12 Hrs</p>
        </div>

        <div className="bg-white p-6 rounded-3xl border border-amber-200/80 shadow-card flex flex-col justify-between space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-extrabold text-amber-600 uppercase tracking-widest">Medium</span>
            <Clock className="w-4 h-4 text-amber-500" />
          </div>
          <div className="text-4xl font-black text-charcoal font-display mt-2">{stats.medium}</div>
          <p className="text-[11px] text-gray-500 font-medium">SLA Limit &lt; 24 Hrs</p>
        </div>

        <div className="bg-white p-6 rounded-3xl border border-emerald-200/80 shadow-card flex flex-col justify-between space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-extrabold text-emerald-600 uppercase tracking-widest">Resolved</span>
            <CheckCircle2 className="w-4 h-4 text-emerald-500" />
          </div>
          <div className="text-4xl font-black text-charcoal font-display mt-2">{stats.resolved}</div>
          <p className="text-[11px] text-gray-500 font-medium">Verified by AI</p>
        </div>

      </div>

      {/* PRIORITY QUEUE TABLE / CARDS */}
      <div className="bg-white rounded-3xl border border-gray-200/80 shadow-card p-6 sm:p-7 space-y-6">
        
        {/* Filters Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-gray-100 pb-5">
          <div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-charcoal">Priority Dispatch Queue</h2>
            <p className="text-xs text-gray-500 mt-0.5">Sorted dynamically by transparent Risk Engine rating</p>
          </div>

          {/* Filter Chips */}
          <div className="flex items-center space-x-1.5 overflow-x-auto pb-2 sm:pb-0">
            {['ALL', 'CRITICAL', 'HIGH', 'MEDIUM', 'ASSIGNED', 'UNASSIGNED'].map(f => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all ${
                  filter === f
                    ? 'bg-charcoal text-white shadow-sm'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        {/* List of Priority Reports */}
        <div className="space-y-4">
          {filteredReports.map(report => (
            <div 
              key={report.id}
              className="p-5 rounded-2xl border border-gray-200/80 hover:border-emerald-500/40 bg-white hover:bg-emerald-50/20 transition-all flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-xs"
            >
              <div className="flex items-start space-x-4">
                <img 
                  src={report.before_image} 
                  alt={report.title} 
                  className="w-20 h-20 rounded-2xl object-cover border border-gray-200 flex-shrink-0"
                />

                <div className="space-y-1.5">
                  <div className="flex items-center space-x-2">
                    <span className="font-extrabold text-xs text-emerald-700 font-mono">{report.id}</span>
                    <span className={`px-2 py-0.5 rounded-md text-[10px] font-bold uppercase ${
                      report.priority === 'CRITICAL' ? 'bg-red-100 text-red-800 border border-red-200' : 'bg-orange-100 text-orange-800'
                    }`}>
                      {report.priority}
                    </span>
                    <span className="text-[10px] font-bold text-gray-500 bg-gray-100 px-2 py-0.5 rounded">
                      {report.ward}
                    </span>
                    {report.assigned_worker && (
                      <span className="text-[10px] font-bold text-emerald-800 bg-emerald-100 px-2 py-0.5 rounded-md">
                        ✓ {report.assigned_worker}
                      </span>
                    )}
                  </div>

                  <h3 className="font-bold text-base text-charcoal">{report.title}</h3>

                  <div className="flex items-center space-x-3 text-xs text-gray-500 font-medium">
                    <span className="flex items-center gap-1"><MapPin className="w-3.5 h-3.5 text-gray-400" /> {report.location_name}</span>
                    <span>•</span>
                    <span className="font-semibold text-emerald-700">{report.department}</span>
                  </div>
                </div>
              </div>

              {/* Right Details & Actions */}
              <div className="flex items-center space-x-4 justify-between md:justify-end border-t md:border-t-0 pt-3 md:pt-0">
                <div className="text-left md:text-right">
                  <span className="text-[10px] text-gray-400 uppercase font-bold block">Risk Score</span>
                  <div className="text-xl font-black text-red-600 font-mono">{report.risk_score} <span className="text-xs text-gray-400 font-normal">/ 100</span></div>
                  <span className="text-[10px] font-semibold text-gray-500 block">SLA: 4 Hours</span>
                </div>

                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => onSelectReport(report)}
                    className="px-3.5 py-2.5 rounded-xl bg-gray-100 hover:bg-gray-200 text-charcoal text-xs font-bold transition-all"
                  >
                    View
                  </button>

                  <button
                    onClick={() => {
                      setSelectedReportForAssign(report);
                      setSelectedTeam('Road Team B');
                    }}
                    className="px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-md shadow-emerald-600/20 transition-all active:scale-95"
                  >
                    Assign Worker
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* SMART WORKER ASSIGNMENT MODAL */}
      {selectedReportForAssign && (
        <div className="fixed inset-0 z-50 bg-charcoal/75 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl border border-gray-100 animate-in fade-in zoom-in-95 duration-200">
            
            <div className="p-5 border-b border-gray-100 flex items-center justify-between bg-emerald-50">
              <div className="flex items-center space-x-2">
                <Sparkles className="w-5 h-5 text-emerald-600" />
                <h3 className="font-extrabold text-charcoal text-base">Smart Worker Assignment</h3>
              </div>
              <button 
                onClick={() => setSelectedReportForAssign(null)}
                className="text-gray-400 hover:text-gray-600 text-sm font-bold p-1 rounded-full"
              >
                ✕
              </button>
            </div>

            <div className="p-6 space-y-6">
              
              <div className="bg-gray-50 p-4 rounded-2xl border border-gray-200 space-y-1">
                <span className="text-[10px] font-bold uppercase text-emerald-700 font-mono">{selectedReportForAssign.id}</span>
                <h4 className="font-extrabold text-base text-charcoal">{selectedReportForAssign.title}</h4>
                <p className="text-xs text-gray-500">Department: {selectedReportForAssign.department}</p>
              </div>

              {/* Interactive Workload Teams Comparison */}
              <div className="space-y-3">
                <span className="text-xs font-extrabold text-gray-400 uppercase tracking-widest">Select Field Team to Dispatch</span>

                {TEAMS_LIST.map(team => (
                  <button
                    key={team.id}
                    type="button"
                    onClick={() => setSelectedTeam(team.id)}
                    className={`w-full p-4 rounded-2xl border text-left transition-all flex items-center justify-between text-xs ${
                      selectedTeam === team.id
                        ? 'border-2 border-emerald-500 bg-emerald-50/80 shadow-md ring-2 ring-emerald-500/20'
                        : 'border-gray-200 hover:border-gray-300 bg-white'
                    }`}
                  >
                    <div>
                      <div className="flex items-center space-x-1.5">
                        <span className="font-extrabold text-charcoal text-sm">{team.name}</span>
                        {team.recommended && (
                          <span className="bg-emerald-600 text-white text-[10px] font-bold px-2 py-0.5 rounded-full">
                            AI Recommendation
                          </span>
                        )}
                      </div>
                      <span className="text-gray-500 font-medium">{team.distance}</span>
                    </div>
                    <span className={`font-bold px-2.5 py-1 rounded-lg ${
                      team.tasks <= 3 ? 'bg-emerald-200 text-emerald-900' : 'bg-orange-100 text-orange-800'
                    }`}>
                      {team.tasks} Active Tasks
                    </span>
                  </button>
                ))}
              </div>

              {/* Recommendation Reason Banner */}
              <div className="bg-emerald-50 p-4 rounded-2xl border border-emerald-200 text-xs text-emerald-900 font-medium">
                <span className="font-bold block mb-0.5">AI Proximity & Workload Assessment:</span>
                "Road Team B has lowest workload (2 active tasks) and closest location (350m away)."
              </div>

              <button
                onClick={handleConfirmAssignment}
                disabled={isAssigning}
                className="w-full py-4 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-sm shadow-md shadow-emerald-600/25 transition-all active:scale-98"
              >
                {isAssigning ? "Dispatching Team..." : `Assign ${selectedTeam} ✓`}
              </button>

            </div>

          </div>
        </div>
      )}

    </div>
  );
};
