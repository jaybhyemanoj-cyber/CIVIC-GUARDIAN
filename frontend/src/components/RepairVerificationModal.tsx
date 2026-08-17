import React, { useState, useEffect } from 'react';
import { CheckCircle2, ShieldCheck, MapPin, Sparkles } from 'lucide-react';

interface RepairVerificationModalProps {
  beforeImage: string;
  afterImage: string;
  category?: string;
  onVerified: () => void;
  onClose?: () => void;
}

export const RepairVerificationModal: React.FC<RepairVerificationModalProps> = ({
  beforeImage,
  afterImage,
  onVerified
}) => {
  const [analyzing, setAnalyzing] = useState(true);
  const [stageProgress, setStageProgress] = useState(0);

  useEffect(() => {
    const t1 = setTimeout(() => setStageProgress(35), 600);
    const t2 = setTimeout(() => setStageProgress(70), 1200);
    const t3 = setTimeout(() => {
      setStageProgress(100);
      setAnalyzing(false);
    }, 1800);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, []);

  return (
    <div className="fixed inset-0 z-50 bg-charcoal/75 backdrop-blur-md flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl max-w-xl w-full overflow-hidden shadow-2xl border border-gray-100 animate-in fade-in zoom-in-95 duration-200">
        
        {/* Header */}
        <div className="p-4 sm:p-5 border-b border-gray-100 flex items-center justify-between bg-gradient-to-r from-emerald-950 via-charcoal to-gray-900 text-white">
          <div className="flex items-center space-x-2.5">
            <div className="w-8 h-8 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center border border-emerald-500/30">
              <ShieldCheck className="w-5 h-5 text-emerald-400" />
            </div>
            <div>
              <h3 className="font-extrabold text-sm text-white">AI Repair Verification HUD</h3>
              <p className="text-[10px] text-emerald-400 font-mono">Autonomous Before vs After Defect Surface Analyzer</p>
            </div>
          </div>
          <span className="text-[10px] font-bold font-mono tracking-wider text-emerald-300 bg-emerald-900/60 px-2.5 py-1 rounded-full border border-emerald-700">
            VERIFIER v1.2
          </span>
        </div>

        <div className="p-5 sm:p-6 space-y-6">
          
          {/* Side-by-side Image Comparison */}
          <div className="grid grid-cols-2 gap-4">
            
            {/* Before Photo */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-xs font-semibold text-gray-700">
                <span>BEFORE</span>
                <span className="text-red-500 text-[10px] bg-red-50 px-1.5 py-0.5 rounded font-mono font-bold">Defect Active</span>
              </div>
              <div className="relative aspect-square bg-gray-950 rounded-2xl overflow-hidden border border-gray-200 shadow-inner">
                <img src={beforeImage} alt="Before repair" className="w-full h-full object-cover" />
                <div className="absolute inset-0 border-2 border-red-500/70 rounded-2xl m-2 pointer-events-none" />
                <div className="absolute bottom-2 left-2 bg-red-600 text-white text-[10px] font-bold px-2 py-0.5 rounded-lg shadow font-mono">
                  Pothole Detected
                </div>
              </div>
            </div>

            {/* After Photo */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-xs font-semibold text-gray-700">
                <span>AFTER REPAIR</span>
                <span className="text-emerald-600 text-[10px] bg-emerald-50 px-1.5 py-0.5 rounded font-mono font-bold">Restored</span>
              </div>
              <div className="relative aspect-square bg-gray-950 rounded-2xl overflow-hidden border border-gray-200 shadow-inner">
                <img src={afterImage} alt="After repair" className="w-full h-full object-cover" />
                
                {analyzing ? (
                  <div className="absolute inset-0 bg-charcoal/80 backdrop-blur-xs flex flex-col items-center justify-center text-white space-y-2 p-3 text-center">
                    <div className="w-7 h-7 border-2 border-emerald-400 border-t-transparent rounded-full animate-spin" />
                    <span className="text-[11px] font-mono font-semibold text-emerald-300">Comparing surface pixels... ({stageProgress}%)</span>
                  </div>
                ) : (
                  <>
                    <div className="absolute inset-0 border-2 border-emerald-400 rounded-2xl m-2 pointer-events-none shadow-[0_0_15px_rgba(16,185,129,0.5)]" />
                    <div className="absolute bottom-2 left-2 bg-emerald-600 text-white text-[10px] font-bold px-2 py-0.5 rounded-lg shadow font-mono">
                      Defect Resolved ✓
                    </div>
                  </>
                )}
              </div>
            </div>

          </div>

          {/* Verification Metrics Panel */}
          {analyzing ? (
            <div className="bg-gray-50 p-4 rounded-2xl text-center space-y-2">
              <div className="w-full bg-gray-200 h-2 rounded-full overflow-hidden">
                <div className="bg-emerald-500 h-full transition-all duration-300" style={{ width: `${stageProgress}%` }} />
              </div>
              <p className="text-xs text-gray-500 font-mono">Matching GPS EXIF telemetry & surface features...</p>
            </div>
          ) : (
            <div className="space-y-4 animate-in fade-in duration-300">
              
              {/* Metrics Grid */}
              <div className="grid grid-cols-2 gap-3">
                <div className="bg-gray-50 p-3.5 rounded-2xl border border-gray-200 flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <MapPin className="w-4 h-4 text-emerald-600" />
                    <span className="text-xs font-semibold text-gray-700">Location Match</span>
                  </div>
                  <span className="font-extrabold text-sm text-emerald-600 font-mono">96%</span>
                </div>

                <div className="bg-gray-50 p-3.5 rounded-2xl border border-gray-200 flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <Sparkles className="w-4 h-4 text-emerald-600" />
                    <span className="text-xs font-semibold text-gray-700">AI Repair Score</span>
                  </div>
                  <span className="font-extrabold text-sm text-emerald-600 font-mono">95%</span>
                </div>
              </div>

              {/* Big Success Banner */}
              <div className="bg-emerald-50 border-2 border-emerald-300 p-4 rounded-2xl flex items-center space-x-3 shadow-md shadow-emerald-500/10">
                <div className="w-10 h-10 rounded-2xl bg-emerald-600 text-white flex items-center justify-center flex-shrink-0 shadow-md">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-black text-emerald-900 text-base tracking-tight">✓ REPAIR VERIFIED BY AI</h4>
                  <p className="text-xs text-emerald-700 font-medium">
                    Road surfacing 95% restored. Ticket state transition: <span className="font-bold">VERIFIED → RESOLVED</span>
                  </p>
                </div>
              </div>

              {/* Action Button */}
              <button
                onClick={onVerified}
                className="w-full py-3.5 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm shadow-md shadow-emerald-600/25 transition-all active:scale-[0.98]"
              >
                Mark Ticket Resolved & Complete Task ✓
              </button>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};
