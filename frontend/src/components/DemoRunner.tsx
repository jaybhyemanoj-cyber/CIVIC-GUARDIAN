import React, { useState, useEffect } from 'react';
import type { UserRole } from '../types';
import { ArrowRight, RotateCcw, X, Brain } from 'lucide-react';

interface DemoRunnerProps {
  onRoleChange: (role: UserRole) => void;
  onTabChange: (tab: string) => void;
  onClose: () => void;
}

const DEMO_STEPS = [
  {
    step: 1,
    title: "1. Citizen Snap & Upload",
    role: "CITIZEN",
    tab: "report",
    description: "Citizen captures hazardous pothole image near Medical Square, Nagpur.",
    detail: "Uploading image file 'pothole_medical_sq.jpg' into AI Vision processing pipeline."
  },
  {
    step: 2,
    title: "2. AI Vision Detection",
    role: "CITIZEN",
    tab: "report",
    description: "AI scans image layers and detects Large Pothole defect.",
    detail: "Confidence: 94% | Severity: HIGH | Bounding box mapped."
  },
  {
    step: 3,
    title: "3. GPS & Risk Engine Scoring",
    role: "CITIZEN",
    tab: "report",
    description: "GPS locates Near Medical Square, Nagpur. Transparent Risk Engine calculates score.",
    detail: "Risk Score: 91 / 100 [CRITICAL] (Severity: 30, Traffic: 25, Sensitive Location: 20, Duplicates: 15, Age: 1)."
  },
  {
    step: 4,
    title: "4. Geographic Duplicate Check & Routing",
    role: "CITIZEN",
    tab: "report",
    description: "Haversine engine checks 100m radius. Duplicate warning & Smart Routing recommend department.",
    detail: "⚠ 23 nearby reports found. Routed to Road/Public Works Department."
  },
  {
    step: 5,
    title: "5. Ticket Creation & Mock NMC Receipt",
    role: "CITIZEN",
    tab: "my-reports",
    description: "Civic Ticket CG-10245 created and integrated into mock NMC portal database.",
    detail: "Simulated Ticket Receipt generated: NMC-CG-10245 (PROTOTYPE NMC INTEGRATION)."
  },
  {
    step: 6,
    title: "6. Officer Command Center Receive",
    role: "OFFICER",
    tab: "officer-dashboard",
    description: "Officer views priority queue sorted by Risk 91 CRITICAL.",
    detail: "Smart Worker Assignment recommends Road Team B (Lowest workload & 350m proximity)."
  },
  {
    step: 7,
    title: "7. Worker Task Dispatch & Repair",
    role: "FIELD_WORKER",
    tab: "worker-tasks",
    description: "Field worker Road Team B navigates to site and starts repair work.",
    detail: "Task status updated: REPORTED → ASSIGNED → IN_PROGRESS."
  },
  {
    step: 8,
    title: "8. AI Repair Verification & Resolution",
    role: "FIELD_WORKER",
    tab: "worker-tasks",
    description: "Worker uploads after-repair photo. AI compares before vs after surfaces.",
    detail: "AI Confidence: 95% | Location Match: 96% | Status: VERIFIED → RESOLVED ✓"
  },
  {
    step: 9,
    title: "9. 🧠 Civic Intelligence Engine",
    role: "CITIZEN",
    tab: "civic-intelligence",
    description: "Predictive city planning: Analyzes historical reports, spatial hotspots, 2061 risk, & what-if simulator.",
    detail: "Ward 16 Drainage Risk: 87/100 (CRITICAL) | What-If Simulator Risk Delta: 86 → 61."
  }
];

export const DemoRunner: React.FC<DemoRunnerProps> = ({
  onRoleChange,
  onTabChange,
  onClose
}) => {
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);

  const activeStep = DEMO_STEPS[currentStepIndex];

  useEffect(() => {
    if (!isPlaying) return;

    const timer = setTimeout(() => {
      if (currentStepIndex < DEMO_STEPS.length - 1) {
        const nextIdx = currentStepIndex + 1;
        setCurrentStepIndex(nextIdx);
        onRoleChange(DEMO_STEPS[nextIdx].role as UserRole);
        onTabChange(DEMO_STEPS[nextIdx].tab);
      } else {
        setIsPlaying(false);
      }
    }, 4500);

    return () => clearTimeout(timer);
  }, [currentStepIndex, isPlaying]);

  const handleManualStep = (idx: number) => {
    setIsPlaying(false);
    setCurrentStepIndex(idx);
    onRoleChange(DEMO_STEPS[idx].role as UserRole);
    onTabChange(DEMO_STEPS[idx].tab);
  };

  const handleExploreIntelligence = () => {
    setIsPlaying(false);
    onRoleChange('CITIZEN');
    onTabChange('civic-intelligence');
  };

  return (
    <div className="fixed bottom-20 right-4 sm:right-6 z-50 max-w-sm w-full bg-charcoal text-white rounded-3xl p-5 shadow-2xl border border-gray-700 animate-in slide-in-from-bottom duration-300">
      
      {/* Demo Controller Header */}
      <div className="flex items-center justify-between border-b border-gray-800 pb-3 mb-3">
        <div className="flex items-center space-x-2">
          <div className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping" />
          <span className="font-extrabold text-xs tracking-wider uppercase text-emerald-400">
            🚀 Guided Demo Mode ({currentStepIndex + 1}/{DEMO_STEPS.length})
          </span>
        </div>
        <button onClick={onClose} className="text-gray-400 hover:text-white p-1 rounded-full">
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Step Title & Progress Bar */}
      <div className="space-y-2 mb-3">
        <div className="flex items-center justify-between text-xs font-bold text-gray-200">
          <span>{activeStep.title}</span>
          <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-950 text-emerald-300 border border-emerald-800">
            Role: {activeStep.role}
          </span>
        </div>

        {/* Progress Bar */}
        <div className="h-1.5 bg-gray-800 rounded-full overflow-hidden">
          <div 
            className="h-full bg-gradient-to-r from-emerald-500 to-lime-400 transition-all duration-500"
            style={{ width: `${((currentStepIndex + 1) / DEMO_STEPS.length) * 100}%` }}
          />
        </div>
      </div>

      {/* Step Narrative Card */}
      <div className="bg-gray-900/90 p-3.5 rounded-2xl border border-gray-800 space-y-1.5 mb-3">
        <p className="text-xs font-medium text-gray-200 leading-snug">
          {activeStep.description}
        </p>
        <p className="text-[11px] text-emerald-400 font-mono">
          {activeStep.detail}
        </p>
      </div>

      {/* EXPLORE CIVIC INTELLIGENCE DIRECT QUICK ACTION (REQUIREMENT 24) */}
      <button
        onClick={handleExploreIntelligence}
        className="w-full mb-3 py-2 px-3 rounded-xl bg-gradient-to-r from-emerald-700 to-teal-700 hover:brightness-110 text-white font-extrabold text-xs flex items-center justify-center space-x-1.5 shadow"
      >
        <Brain className="w-3.5 h-3.5" />
        <span>[ 🧠 Explore Civic Intelligence ]</span>
      </button>

      {/* Playback Controls */}
      <div className="flex items-center justify-between pt-1">
        <button
          onClick={() => {
            setCurrentStepIndex(0);
            setIsPlaying(true);
            onRoleChange(DEMO_STEPS[0].role as UserRole);
            onTabChange(DEMO_STEPS[0].tab);
          }}
          className="flex items-center space-x-1 text-gray-400 hover:text-white text-xs font-semibold"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Restart</span>
        </button>

        <div className="flex items-center space-x-2">
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className="px-3 py-1.5 rounded-xl bg-gray-800 hover:bg-gray-700 text-xs font-bold text-white border border-gray-700"
          >
            {isPlaying ? "Pause ⏸" : "Resume ▶"}
          </button>

          {currentStepIndex < DEMO_STEPS.length - 1 ? (
            <button
              onClick={() => handleManualStep(currentStepIndex + 1)}
              className="flex items-center space-x-1 px-3.5 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-xs font-bold text-white shadow-md shadow-emerald-900/50"
            >
              <span>Next</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          ) : (
            <button
              onClick={onClose}
              className="px-3.5 py-1.5 rounded-xl bg-emerald-500 text-white font-bold text-xs"
            >
              Finish Demo ✓
            </button>
          )}
        </div>
      </div>

    </div>
  );
};
