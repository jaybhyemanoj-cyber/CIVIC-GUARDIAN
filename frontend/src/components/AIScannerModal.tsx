import React, { useState, useEffect } from 'react';
import type { AIAnalysisResult } from '../types';
import { CheckCircle2, AlertTriangle, Cpu, Crosshair, Tag } from 'lucide-react';

interface AIScannerModalProps {
  imagePreview: string;
  onAnalysisComplete: (result: AIAnalysisResult) => void;
  onClose?: () => void;
}

const STAGES = [
  "Initializing neural vision pipeline...",
  "Scanning asphalt surface features & voids...",
  "Calculating defect volume & hazard rating...",
  "Checking Nagpur GIS spatial report database..."
];

export const AIScannerModal: React.FC<AIScannerModalProps> = ({
  imagePreview,
  onAnalysisComplete
}) => {
  const [currentStageIndex, setCurrentStageIndex] = useState(0);
  const [isDone, setIsDone] = useState(false);
  const [confidenceCounter, setConfidenceCounter] = useState(0);
  const [result, setResult] = useState<AIAnalysisResult | null>(null);

  useEffect(() => {
    const timer1 = setTimeout(() => setCurrentStageIndex(1), 600);
    const timer2 = setTimeout(() => setCurrentStageIndex(2), 1200);
    const timer3 = setTimeout(() => setCurrentStageIndex(3), 1800);

    const timer4 = setTimeout(() => {
      const demoResult: AIAnalysisResult = {
        category: 'pothole',
        title: 'Large Pothole',
        confidence: 0.94,
        severity: 'high',
        explanation: 'Large asphalt crater detected on carriageway. High blowout & rollover risk for 2-wheelers and buses.',
        bounding_box: { x: 0.22, y: 0.28, width: 0.55, height: 0.44 },
        detected_features: ['crater void edges', 'asphalt degradation', 'loose gravel', 'depth ~14cm'],
        is_demo: true,
        analysis_engine: 'AI Demo Engine v2.4 (YOLOv8-Nagpur-v2)'
      };
      setResult(demoResult);
      setIsDone(true);
    }, 2400);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
      clearTimeout(timer4);
    };
  }, [imagePreview]);

  // Animated confidence counter
  useEffect(() => {
    if (isDone) {
      let current = 0;
      const interval = setInterval(() => {
        current += 2;
        if (current >= 94) {
          setConfidenceCounter(94);
          clearInterval(interval);
        } else {
          setConfidenceCounter(current);
        }
      }, 15);
      return () => clearInterval(interval);
    }
  }, [isDone]);

  return (
    <div className="fixed inset-0 z-50 bg-charcoal/75 backdrop-blur-md flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl border border-gray-100 transform transition-all animate-in fade-in zoom-in-95 duration-200">
        
        {/* Header */}
        <div className="p-4 sm:p-5 border-b border-gray-100 flex items-center justify-between bg-gradient-to-r from-emerald-950 via-charcoal to-gray-900 text-white">
          <div className="flex items-center space-x-2.5">
            <div className="w-8 h-8 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center border border-emerald-500/30">
              <Cpu className="w-4 h-4 animate-pulse" />
            </div>
            <div>
              <span className="font-extrabold text-sm tracking-tight block">AI Vision Detection HUD</span>
              <span className="text-[10px] text-emerald-400 font-mono">YOLOv8-Nagpur-v2 • Real-Time Object Classifier</span>
            </div>
          </div>
          <span className="text-[10px] font-bold font-mono tracking-wider text-emerald-300 bg-emerald-900/60 px-2.5 py-1 rounded-full border border-emerald-700">
            DEMO ENGINE
          </span>
        </div>

        {/* Scan Viewer Area */}
        <div className="relative bg-gray-950 aspect-video flex items-center justify-center overflow-hidden">
          <img 
            src={imagePreview} 
            alt="Scanning visual" 
            className="w-full h-full object-cover opacity-90"
          />

          {/* High-Tech Telemetry HUD Overlay */}
          <div className="absolute top-3 left-3 z-20 flex items-center space-x-2 bg-black/60 backdrop-blur-md px-2.5 py-1 rounded-lg border border-white/10 text-[10px] font-mono text-emerald-400">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
            <span>FPS: 60 • INFERENCE: 14ms</span>
          </div>

          {/* Animated Scanning Line */}
          {!isDone && (
            <div className="absolute left-0 right-0 h-1 bg-gradient-to-r from-transparent via-emerald-400 to-transparent shadow-[0_0_20px_#10B981] animate-scan-line z-20 pointer-events-none" />
          )}

          {/* Bounding Box Visual Overlay on Detection Complete */}
          {isDone && result && (
            <div 
              className="absolute border-2 border-emerald-400 bg-emerald-500/15 rounded-2xl transition-all duration-500 z-20 flex flex-col justify-between p-2.5 shadow-[0_0_30px_rgba(16,185,129,0.5)]"
              style={{
                left: `${result.bounding_box.x * 100}%`,
                top: `${result.bounding_box.y * 100}%`,
                width: `${result.bounding_box.width * 100}%`,
                height: `${result.bounding_box.height * 100}%`
              }}
            >
              {/* Corner Crosshairs */}
              <div className="absolute -top-1.5 -left-1.5 w-3 h-3 border-t-2 border-l-2 border-emerald-300" />
              <div className="absolute -top-1.5 -right-1.5 w-3 h-3 border-t-2 border-r-2 border-emerald-300" />
              <div className="absolute -bottom-1.5 -left-1.5 w-3 h-3 border-b-2 border-l-2 border-emerald-300" />
              <div className="absolute -bottom-1.5 -right-1.5 w-3 h-3 border-b-2 border-r-2 border-emerald-300" />

              <div className="flex items-center justify-between">
                <span className="bg-emerald-600 text-white text-[10px] font-extrabold px-2 py-0.5 rounded-md shadow-md font-mono flex items-center gap-1">
                  <Crosshair className="w-3 h-3" /> {confidenceCounter}% Match
                </span>
                <span className="bg-red-600 text-white text-[10px] font-black px-2 py-0.5 rounded-md shadow-md uppercase tracking-wider">
                  {result.severity}
                </span>
              </div>

              {/* Feature Pill Tags inside box */}
              <div className="flex flex-wrap gap-1 mt-auto">
                <span className="bg-black/70 text-emerald-300 text-[9px] font-mono px-1.5 py-0.5 rounded backdrop-blur-xs">
                  #crater_void
                </span>
                <span className="bg-black/70 text-emerald-300 text-[9px] font-mono px-1.5 py-0.5 rounded backdrop-blur-xs">
                  #depth_14cm
                </span>
              </div>
            </div>
          )}

          {/* Processing Overlay Banner */}
          {!isDone && (
            <div className="absolute bottom-4 left-4 right-4 bg-charcoal/90 backdrop-blur-md text-white px-4 py-3 rounded-2xl flex items-center space-x-3 border border-white/10 z-30 shadow-xl">
              <div className="w-4 h-4 border-2 border-emerald-400 border-t-transparent rounded-full animate-spin flex-shrink-0" />
              <span className="text-xs font-semibold tracking-wide animate-pulse font-mono">
                {STAGES[currentStageIndex]}
              </span>
            </div>
          )}
        </div>

        {/* Scan Results Panel */}
        <div className="p-5 sm:p-6 space-y-4">
          {!isDone ? (
            <div className="space-y-3">
              <div className="h-4 bg-gray-100 rounded-full w-3/4 animate-pulse" />
              <div className="h-4 bg-gray-100 rounded-full w-1/2 animate-pulse" />
            </div>
          ) : (
            result && (
              <div className="space-y-4 animate-in fade-in duration-300">
                {/* Result Title Banner */}
                <div className="flex items-center justify-between bg-emerald-50 p-4 rounded-2xl border border-emerald-200">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 rounded-2xl bg-emerald-600 text-white flex items-center justify-center shadow-md shadow-emerald-600/30">
                      <CheckCircle2 className="w-6 h-6" />
                    </div>
                    <div>
                      <span className="text-[10px] font-extrabold text-emerald-800 uppercase tracking-widest block">✓ AI VISION DETECTION MATCHED</span>
                      <h4 className="font-extrabold text-lg text-charcoal">{result.title}</h4>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="text-[10px] text-gray-500 font-bold block uppercase">Confidence</span>
                    <span className="text-lg font-black text-emerald-600 font-mono">{confidenceCounter}%</span>
                  </div>
                </div>

                {/* Risk & Features Bar */}
                <div className="grid grid-cols-2 gap-3">
                  <div className="flex items-center justify-between bg-gray-50 p-3 rounded-2xl border border-gray-200">
                    <span className="text-xs font-medium text-gray-600">Risk Class</span>
                    <div className="flex items-center space-x-1 px-2.5 py-0.5 rounded-lg bg-orange-100 text-orange-800 text-xs font-bold border border-orange-200">
                      <AlertTriangle className="w-3.5 h-3.5" />
                      <span className="uppercase">{result.severity}</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between bg-gray-50 p-3 rounded-2xl border border-gray-200">
                    <span className="text-xs font-medium text-gray-600">Features</span>
                    <div className="flex items-center space-x-1 text-emerald-700 text-xs font-bold font-mono">
                      <Tag className="w-3.5 h-3.5" />
                      <span>{result.detected_features.length} Detected</span>
                    </div>
                  </div>
                </div>

                {/* Explanation */}
                <p className="text-xs text-gray-600 bg-gray-50 p-3.5 rounded-2xl border border-gray-100 leading-relaxed">
                  "{result.explanation}"
                </p>

                {/* Action CTA */}
                <button
                  onClick={() => onAnalysisComplete(result)}
                  className="w-full py-3.5 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm shadow-md shadow-emerald-600/25 active:scale-[0.98] transition-all"
                >
                  Continue to Location & Smart Analysis →
                </button>
              </div>
            )
          )}
        </div>

      </div>
    </div>
  );
};
