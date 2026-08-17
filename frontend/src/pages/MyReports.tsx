import React, { useState, useEffect } from 'react';
import type { CivicReport } from '../types';
import { fetchReports } from '../services/api';
import { MapPin, Clock } from 'lucide-react';

interface MyReportsProps {
  onSelectReport?: (report: CivicReport) => void;
}

export const MyReports: React.FC<MyReportsProps> = () => {
  const [reports, setReports] = useState<CivicReport[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchReports().then(data => {
      setReports(data);
      setLoading(false);
    });
  }, []);

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 space-y-8">
      
      <div className="flex items-center justify-between border-b border-gray-200/80 pb-4">
        <div>
          <h1 className="text-3xl font-extrabold text-charcoal">My Submitted Reports</h1>
          <p className="text-xs sm:text-sm text-gray-500 mt-0.5">Track real-time resolution timeline & NMC ticket receipts</p>
        </div>
        <span className="text-xs font-bold text-emerald-800 bg-emerald-100 px-3.5 py-1.5 rounded-full border border-emerald-200 font-mono">
          {reports.length} Reports Total
        </span>
      </div>

      {loading ? (
        <div className="space-y-4">
          {[1, 2, 3].map(i => (
            <div key={i} className="h-36 bg-white rounded-3xl animate-pulse border border-gray-200" />
          ))}
        </div>
      ) : reports.length === 0 ? (
        <div className="bg-white rounded-3xl p-12 text-center space-y-3 border border-gray-200 shadow-sm">
          <Clock className="w-10 h-10 text-gray-300 mx-auto" />
          <h3 className="font-extrabold text-lg text-charcoal">No Submitted Reports Yet</h3>
          <p className="text-xs text-gray-500 max-w-sm mx-auto">Use the 'Report Problem' page to snap a photo of any civic defect and submit your first ticket.</p>
        </div>
      ) : (
        <div className="space-y-6">
          {reports.map(report => (
            <div 
              key={report.id}
              className="bg-white rounded-3xl p-6 sm:p-7 border border-gray-200/80 shadow-card hover:shadow-card-hover transition-all space-y-6"
            >
              {/* Top Meta Bar */}
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <span className="font-extrabold text-sm text-emerald-700 font-mono">{report.id}</span>
                  <span className="text-xs font-semibold text-gray-500 bg-gray-100 px-2.5 py-0.5 rounded-md font-mono">
                    {report.nmc_ticket_id || 'NMC-CG-10245'}
                  </span>
                </div>

                <span className={`text-xs font-extrabold px-3.5 py-1 rounded-full font-mono ${
                  report.status === 'RESOLVED'
                    ? 'bg-emerald-100 text-emerald-800 border border-emerald-300'
                    : report.status === 'IN_PROGRESS'
                    ? 'bg-blue-100 text-blue-800 border border-blue-200'
                    : 'bg-amber-100 text-amber-800 border border-amber-200'
                }`}>
                  {report.status}
                </span>
              </div>

              {/* Body Content */}
              <div className="flex items-start space-x-4">
                <img 
                  src={report.before_image} 
                  alt={report.title} 
                  className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl object-cover border border-gray-200 shadow-inner flex-shrink-0"
                />

                <div className="space-y-1 flex-1">
                  <h3 className="font-extrabold text-lg text-charcoal">{report.title}</h3>
                  <p className="text-xs text-gray-600 line-clamp-2 leading-relaxed">{report.description}</p>
                  
                  <div className="flex items-center space-x-3 text-xs text-gray-500 pt-1 font-medium">
                    <span className="flex items-center gap-1"><MapPin className="w-3.5 h-3.5 text-emerald-600" /> {report.location_name}</span>
                    <span>•</span>
                    <span className="font-semibold text-emerald-700">{report.department}</span>
                  </div>
                </div>
              </div>

              {/* TIMELINE HISTORY (REQUIREMENT 18) */}
              <div className="border-t border-gray-100 pt-4">
                <span className="text-[10px] font-extrabold uppercase tracking-widest text-gray-400 block mb-3">
                  Resolution Progress Timeline
                </span>

                <div className="grid grid-cols-2 sm:grid-cols-7 gap-2 text-[10px] text-center font-bold">
                  <div className="p-2.5 rounded-xl bg-emerald-50 text-emerald-800 border border-emerald-200">
                    ✓ Report submitted
                  </div>
                  <div className="p-2.5 rounded-xl bg-emerald-50 text-emerald-800 border border-emerald-200">
                    ✓ AI analyzed
                  </div>
                  <div className="p-2.5 rounded-xl bg-emerald-50 text-emerald-800 border border-emerald-200">
                    ✓ Dept selected
                  </div>
                  <div className={`p-2.5 rounded-xl ${report.status !== 'REPORTED' ? 'bg-emerald-50 text-emerald-800 border border-emerald-200' : 'bg-gray-50 text-gray-400'}`}>
                    ✓ Officer assigned
                  </div>
                  <div className={`p-2.5 rounded-xl ${['IN_PROGRESS', 'VERIFIED', 'RESOLVED'].includes(report.status) ? 'bg-emerald-50 text-emerald-800 border border-emerald-200' : 'bg-gray-50 text-gray-400'}`}>
                    ✓ Repair started
                  </div>
                  <div className={`p-2.5 rounded-xl ${['VERIFIED', 'RESOLVED'].includes(report.status) ? 'bg-emerald-50 text-emerald-800 border border-emerald-200' : 'bg-gray-50 text-gray-400'}`}>
                    ✓ Repair verified
                  </div>
                  <div className={`p-2.5 rounded-xl ${report.status === 'RESOLVED' ? 'bg-emerald-600 text-white shadow' : 'bg-gray-50 text-gray-400'}`}>
                    ✓ Resolved
                  </div>
                </div>
              </div>

            </div>
          ))}
        </div>
      )}

    </div>
  );
};
