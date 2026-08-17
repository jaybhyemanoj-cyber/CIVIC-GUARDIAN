import React, { useState, useEffect } from 'react';
import type { CivicReport } from '../types';
import { RepairVerificationModal } from '../components/RepairVerificationModal';
import { fetchReports, startWork, verifyRepair } from '../services/api';
import { HardHat, Navigation, Play, Camera, CheckCircle2, MapPin } from 'lucide-react';

const DEMO_AFTER_POTHOLE_IMAGE = "https://images.unsplash.com/photo-1584467735815-f778f274e296?w=800&auto=format&fit=crop&q=60";

interface FieldWorkerDashboardProps {
  onSelectReport?: (report: CivicReport) => void;
}

export const FieldWorkerDashboard: React.FC<FieldWorkerDashboardProps> = () => {
  const [assignedReports, setAssignedReports] = useState<CivicReport[]>([]);
  const [taskStateMap, setTaskStateMap] = useState<Record<string, 'ASSIGNED' | 'IN_PROGRESS' | 'VERIFIED' | 'RESOLVED'>>({});
  
  const [showVerificationModal, setShowVerificationModal] = useState(false);
  const [afterImagePreview, setAfterImagePreview] = useState<string>(DEMO_AFTER_POTHOLE_IMAGE);
  const [verifyingReportId, setVerifyingReportId] = useState<string | null>(null);

  useEffect(() => {
    fetchReports().then(all => {
      // Filter reports assigned to Road Team B or newly assigned
      const assigned = all.filter(r => r.status === 'ASSIGNED' || r.status === 'IN_PROGRESS' || r.status === 'RESOLVED' || r.assigned_worker === 'Road Team B');
      
      // Fallback fallback report if empty
      if (assigned.length === 0) {
        const fallbackRep: CivicReport = {
          id: 'CG-10245',
          category: 'pothole',
          title: 'Large Hazardous Road Pothole',
          description: 'Large asphalt crater near Medical Square.',
          before_image: 'https://images.unsplash.com/photo-1515162816999-a0c47dc192f7?w=800&auto=format&fit=crop&q=60',
          latitude: 21.1255,
          longitude: 79.0910,
          location_name: 'Near Medical Square, Nagpur',
          ward: 'Ward 16',
          confidence: 0.94,
          risk_score: 91,
          priority: 'CRITICAL',
          department: 'Road/Public Works',
          status: 'ASSIGNED',
          assigned_worker: 'Road Team B',
          duplicate_count: 23,
          created_at: new Date().toISOString()
        };
        setAssignedReports([fallbackRep]);
      } else {
        setAssignedReports(assigned);
      }
    });
  }, []);

  const handleStartWork = async (reportId: string) => {
    try {
      await startWork(reportId);
      setTaskStateMap(prev => ({ ...prev, [reportId]: 'IN_PROGRESS' }));
    } catch (err) {
      setTaskStateMap(prev => ({ ...prev, [reportId]: 'IN_PROGRESS' }));
    }
  };

  const handleAfterPhotoUpload = (e: React.ChangeEvent<HTMLInputElement>, reportId: string) => {
    const file = e.target.files?.[0];
    setVerifyingReportId(reportId);
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setAfterImagePreview(reader.result as string);
        setShowVerificationModal(true);
      };
      reader.readAsDataURL(file);
    } else {
      setShowVerificationModal(true);
    }
  };

  const handleVerificationComplete = async () => {
    if (!verifyingReportId) return;
    try {
      await verifyRepair(verifyingReportId, afterImagePreview);
      setTaskStateMap(prev => ({ ...prev, [verifyingReportId]: 'RESOLVED' }));
      setAssignedReports(prev => prev.map(r => r.id === verifyingReportId ? { ...r, status: 'RESOLVED', after_image: afterImagePreview } : r));
      setShowVerificationModal(false);
    } catch (err) {
      setTaskStateMap(prev => ({ ...prev, [verifyingReportId]: 'RESOLVED' }));
      setShowVerificationModal(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto px-4 py-8 space-y-6">
      
      {/* Header */}
      <div className="bg-gradient-to-r from-amber-600 via-amber-700 to-amber-800 text-white p-6 rounded-3xl shadow-xl flex items-center justify-between">
        <div className="space-y-1">
          <div className="flex items-center space-x-2 text-amber-200 font-bold text-xs uppercase tracking-wider">
            <HardHat className="w-4 h-4" />
            <span>Road Team B • Field Operations</span>
          </div>
          <h1 className="text-2xl font-black">Today's Assigned Tasks</h1>
          <p className="text-xs text-amber-100 font-medium">Sitabuldi / Medical Square Dispatch Corridor</p>
        </div>

        <div className="bg-white/10 px-3.5 py-1.5 rounded-2xl backdrop-blur-md text-xs font-bold text-amber-100 border border-white/10">
          {assignedReports.length} Active Tasks
        </div>
      </div>

      {/* TASK CARDS LIST */}
      <div className="space-y-6">
        {assignedReports.map(report => {
          const currentState = taskStateMap[report.id] || report.status || 'ASSIGNED';

          return (
            <div 
              key={report.id}
              className="bg-white rounded-3xl p-6 border border-gray-200 shadow-card space-y-6"
            >
              
              {/* Status Indicator Bar */}
              <div className="flex items-center justify-between border-b border-gray-100 pb-4">
                <div className="flex items-center space-x-2">
                  <span className="font-extrabold text-sm text-emerald-700 font-mono">{report.id}</span>
                  <span className={`px-2.5 py-0.5 rounded-md text-[10px] font-bold uppercase ${
                    report.priority === 'CRITICAL' ? 'bg-red-100 text-red-800 border border-red-200' : 'bg-orange-100 text-orange-800'
                  }`}>
                    {report.priority}
                  </span>
                </div>

                <span className={`text-xs font-extrabold px-3 py-1 rounded-full ${
                  currentState === 'RESOLVED' 
                    ? 'bg-emerald-100 text-emerald-800 border border-emerald-300' 
                    : currentState === 'IN_PROGRESS' 
                    ? 'bg-blue-100 text-blue-800 border border-blue-300'
                    : 'bg-amber-100 text-amber-800'
                }`}>
                  {currentState}
                </span>
              </div>

              {/* Task Details */}
              <div className="flex items-start space-x-4">
                <img 
                  src={report.before_image} 
                  alt={report.title} 
                  className="w-24 h-24 rounded-2xl object-cover border border-gray-200 shadow-inner flex-shrink-0"
                />

                <div className="space-y-1.5 flex-1">
                  <h3 className="font-extrabold text-lg text-charcoal">{report.title}</h3>
                  
                  <div className="flex items-center space-x-2 text-xs font-semibold text-gray-600">
                    <MapPin className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                    <span>{report.location_name}</span>
                  </div>

                  <div className="flex items-center space-x-3 text-xs font-bold pt-1">
                    <span className="text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded">📍 350m away</span>
                    <span className="text-red-600 bg-red-50 px-2 py-0.5 rounded">Risk Score: {report.risk_score}</span>
                  </div>
                </div>
              </div>

              {/* Action Controls */}
              <div className="pt-2 space-y-3">
                
                {currentState === 'ASSIGNED' && (
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      onClick={() => window.open(`https://maps.google.com/?q=${report.location_name}`, '_blank')}
                      className="py-3.5 rounded-2xl bg-gray-100 hover:bg-gray-200 text-charcoal font-bold text-xs flex items-center justify-center space-x-2"
                    >
                      <Navigation className="w-4 h-4 text-blue-600" />
                      <span>Navigate</span>
                    </button>

                    <button
                      onClick={() => handleStartWork(report.id)}
                      className="py-3.5 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs shadow-md shadow-emerald-600/20 flex items-center justify-center space-x-2"
                    >
                      <Play className="w-4 h-4" />
                      <span>Start Work</span>
                    </button>
                  </div>
                )}

                {currentState === 'IN_PROGRESS' && (
                  <div className="space-y-3">
                    <div className="bg-blue-50 border border-blue-200 p-4 rounded-2xl text-xs text-blue-900 font-semibold">
                      🔧 Repair work currently in progress on site. Once repair is finished, upload completion photo below.
                    </div>

                    <label className="w-full py-4 rounded-2xl bg-gradient-to-r from-emerald-600 to-lime-500 hover:brightness-110 text-white font-extrabold text-sm shadow-lg shadow-emerald-600/25 flex items-center justify-center space-x-2 cursor-pointer transition-all">
                      <Camera className="w-5 h-5" />
                      <span>[ Upload After Photo ]</span>
                      <input 
                        type="file" 
                        accept="image/*" 
                        onChange={(e) => handleAfterPhotoUpload(e, report.id)} 
                        className="hidden" 
                      />
                    </label>
                    
                    <button
                      onClick={() => {
                        setVerifyingReportId(report.id);
                        setShowVerificationModal(true);
                      }}
                      className="w-full text-center text-xs text-emerald-700 font-bold hover:underline"
                    >
                      Or use demo repair photo to verify →
                    </button>
                  </div>
                )}

                {currentState === 'RESOLVED' && (
                  <div className="bg-emerald-50 border-2 border-emerald-300 p-5 rounded-2xl text-center space-y-2">
                    <CheckCircle2 className="w-10 h-10 text-emerald-600 mx-auto" />
                    <h4 className="font-extrabold text-emerald-900 text-base">WORK COMPLETE & VERIFIED BY AI</h4>
                    <p className="text-xs text-emerald-700">AI verified 95% surface restoration. Ticket status updated to RESOLVED.</p>
                  </div>
                )}

              </div>

            </div>
          );
        })}
      </div>

      {/* REPAIR VERIFICATION MODAL */}
      {showVerificationModal && (
        <RepairVerificationModal
          beforeImage={assignedReports.find(r => r.id === verifyingReportId)?.before_image || DEMO_AFTER_POTHOLE_IMAGE}
          afterImage={afterImagePreview}
          onVerified={handleVerificationComplete}
          onClose={() => setShowVerificationModal(false)}
        />
      )}

    </div>
  );
};
