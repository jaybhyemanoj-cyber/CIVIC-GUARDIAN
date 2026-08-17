import React from 'react';
import { Camera, Activity, ShieldCheck, CheckCircle2, TrendingUp, Zap, MapPin, ArrowRight } from 'lucide-react';

interface CitizenHomeProps {
  onReportClick: () => void;
  onPulseClick: () => void;
  onMapClick: () => void;
}

export const CitizenHome: React.FC<CitizenHomeProps> = ({
  onReportClick,
  onPulseClick,
  onMapClick
}) => {
  return (
    <div className="space-y-12 sm:space-y-16 pb-16">
      
      {/* HERO SECTION */}
      <section className="relative overflow-hidden bg-gradient-to-b from-emerald-50/70 via-white to-background pt-14 pb-20 px-4 sm:px-6 lg:px-8 rounded-3xl border border-emerald-100/80 shadow-sm">
        
        {/* Subtle Background Glow Circle */}
        <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-96 h-96 bg-emerald-400/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative max-w-4xl mx-auto text-center space-y-7">
          
          {/* Badge */}
          <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-emerald-100/90 border border-emerald-200 text-emerald-900 text-xs font-bold shadow-xs tracking-wide">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            <span>Nagpur AI Civic Infrastructure Platform</span>
          </div>

          {/* Main Headline */}
          <h1 className="text-4xl sm:text-6xl md:text-7xl font-extrabold text-charcoal tracking-tight leading-[1.08]">
            See something broken? <br />
            <span className="bg-gradient-to-r from-emerald-600 via-teal-600 to-lime-500 bg-clip-text text-transparent">
              Let's get it fixed.
            </span>
          </h1>

          <p className="text-base sm:text-xl text-gray-600 max-w-2xl mx-auto font-normal leading-relaxed">
            Civic Guardian automatically detects civic hazards, assesses emergency risk, prevents duplicate reports, and dispatches repair teams to Nagpur municipal wards in real time.
          </p>

          {/* Primary & Secondary CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 pt-3">
            <button
              onClick={onReportClick}
              className="w-full sm:w-auto px-9 py-4 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-base shadow-xl shadow-emerald-600/25 hover:shadow-emerald-600/35 hover:scale-105 active:scale-95 transition-all flex items-center justify-center space-x-2.5"
            >
              <Camera className="w-5 h-5" />
              <span>Report a Problem</span>
              <ArrowRight className="w-4 h-4 opacity-75" />
            </button>

            <button
              onClick={onPulseClick}
              className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-white hover:bg-gray-50 text-charcoal font-bold text-base border border-gray-200/90 shadow-sm hover:shadow active:scale-95 transition-all flex items-center justify-center space-x-2.5"
            >
              <Activity className="w-5 h-5 text-emerald-600" />
              <span>Explore Civic Pulse</span>
            </button>
          </div>

        </div>
      </section>

      {/* CIVIC HEALTH & STATS SECTION */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-5">
          
          {/* Civic Health Card */}
          <div className="md:col-span-1 bg-gradient-to-br from-charcoal via-gray-900 to-gray-800 text-white p-7 rounded-3xl shadow-xl flex flex-col justify-between space-y-6 relative overflow-hidden">
            
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold tracking-widest text-gray-300 uppercase">Civic Health Score</span>
              <div className="w-7 h-7 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center">
                <Activity className="w-4 h-4" />
              </div>
            </div>

            <div>
              <div className="text-5xl sm:text-6xl font-black text-emerald-400 tracking-tight font-display">85%</div>
              <p className="text-xs text-gray-300 mt-1.5 font-medium">Nagpur City Index • Good Operational State</p>
            </div>

            <div className="w-full bg-gray-700/80 h-2.5 rounded-full overflow-hidden">
              <div className="bg-gradient-to-r from-emerald-400 to-lime-400 h-full rounded-full" style={{ width: '85%' }} />
            </div>
          </div>

          {/* Metric 1: 12K+ Reported */}
          <div className="bg-white p-7 rounded-3xl border border-gray-200/80 shadow-card hover:shadow-card-hover transition-all flex flex-col justify-between space-y-4">
            <div className="w-11 h-11 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <div>
              <div className="text-4xl font-extrabold text-charcoal font-display">12K+</div>
              <p className="text-xs font-semibold text-gray-500 mt-1">Issues Reported & Resolved</p>
            </div>
          </div>

          {/* Metric 2: 94% Resolution Rate */}
          <div className="bg-white p-7 rounded-3xl border border-gray-200/80 shadow-card hover:shadow-card-hover transition-all flex flex-col justify-between space-y-4">
            <div className="w-11 h-11 rounded-2xl bg-lime-50 text-lime-600 flex items-center justify-center">
              <TrendingUp className="w-6 h-6" />
            </div>
            <div>
              <div className="text-4xl font-extrabold text-charcoal font-display">94%</div>
              <p className="text-xs font-semibold text-gray-500 mt-1">Resolution Rate across Wards</p>
            </div>
          </div>

          {/* Metric 3: 18% Faster Response */}
          <div className="bg-white p-7 rounded-3xl border border-gray-200/80 shadow-card hover:shadow-card-hover transition-all flex flex-col justify-between space-y-4">
            <div className="w-11 h-11 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center">
              <Zap className="w-6 h-6" />
            </div>
            <div>
              <div className="text-4xl font-extrabold text-charcoal font-display">18%</div>
              <p className="text-xs font-semibold text-gray-500 mt-1">Faster Dispatch & SLA Repair</p>
            </div>
          </div>

        </div>
      </section>

      {/* HOW IT WORKS SECTION */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 pt-2">
        <div className="text-center space-y-2 mb-10">
          <span className="text-xs font-extrabold uppercase tracking-widest text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
            Autonomous Pipeline
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-charcoal">From Snap to Fix in 4 Autonomous Steps</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          
          <div className="bg-white p-7 rounded-3xl border border-gray-200/80 shadow-sm hover:shadow-md transition-all space-y-3 relative">
            <span className="text-[10px] font-black text-emerald-700 bg-emerald-100 px-3 py-1 rounded-full uppercase tracking-wider">
              STEP 1
            </span>
            <h3 className="font-extrabold text-lg text-charcoal pt-2">📸 Photo Capture</h3>
            <p className="text-xs text-gray-600 leading-relaxed">
              Snap a quick photo of road damage, garbage, or streetlight failure on mobile.
            </p>
          </div>

          <div className="bg-white p-7 rounded-3xl border border-gray-200/80 shadow-sm hover:shadow-md transition-all space-y-3 relative">
            <span className="text-[10px] font-black text-emerald-700 bg-emerald-100 px-3 py-1 rounded-full uppercase tracking-wider">
              STEP 2
            </span>
            <h3 className="font-extrabold text-lg text-charcoal pt-2">🧠 AI Vision & Risk</h3>
            <p className="text-xs text-gray-600 leading-relaxed">
              Neural detection identifies defect type, scores risk (0-100), & checks 100m duplicates.
            </p>
          </div>

          <div className="bg-white p-7 rounded-3xl border border-gray-200/80 shadow-sm hover:shadow-md transition-all space-y-3 relative">
            <span className="text-[10px] font-black text-emerald-700 bg-emerald-100 px-3 py-1 rounded-full uppercase tracking-wider">
              STEP 3
            </span>
            <h3 className="font-bold text-lg text-charcoal pt-2">🏛 Smart Routing</h3>
            <p className="text-xs text-gray-600 leading-relaxed">
              Automatically routes ticket to NMC department and closest field worker team.
            </p>
          </div>

          <div className="bg-white p-7 rounded-3xl border border-gray-200/80 shadow-sm hover:shadow-md transition-all space-y-3 relative">
            <span className="text-[10px] font-black text-emerald-700 bg-emerald-100 px-3 py-1 rounded-full uppercase tracking-wider">
              STEP 4
            </span>
            <h3 className="font-bold text-lg text-charcoal pt-2">✓ AI Verification</h3>
            <p className="text-xs text-gray-600 leading-relaxed">
              Field worker submits repair photo. AI compares before/after to verify resolution.
            </p>
          </div>

        </div>
      </section>

      {/* QUICK MAP CALLOUT BANNER */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="bg-gradient-to-r from-emerald-600 via-teal-600 to-lime-600 rounded-3xl p-8 sm:p-10 text-white shadow-xl flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2 text-center md:text-left">
            <h3 className="text-2xl sm:text-3xl font-black">Explore Active Nagpur Civic Map</h3>
            <p className="text-xs sm:text-sm text-emerald-100 max-w-xl font-medium leading-relaxed">
              View real-time civic issues, hotspot clusters, risk markers, and emergency department dispatches across all 38 NMC wards.
            </p>
          </div>

          <button
            onClick={onMapClick}
            className="px-7 py-4 rounded-2xl bg-white text-emerald-800 font-extrabold text-sm shadow-md hover:bg-emerald-50 active:scale-95 transition-all flex items-center space-x-2.5 flex-shrink-0"
          >
            <MapPin className="w-4 h-4 text-emerald-600" />
            <span>Open Interactive Map</span>
          </button>
        </div>
      </section>

    </div>
  );
};
