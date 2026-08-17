import React, { useState } from 'react';
import type { ReportCategory, AIAnalysisResult, CivicReport } from '../types';
import { AIScannerModal } from '../components/AIScannerModal';
import { LeafletMap } from '../components/LeafletMap';
import { createReport, assessDraftReport } from '../services/api';
import { MapPin, AlertTriangle, CheckCircle2, Building2, Sparkles, ArrowRight, ThumbsUp } from 'lucide-react';

interface ReportProblemProps {
  onSuccess: (report: CivicReport) => void;
}

const CATEGORIES: Array<{ id: ReportCategory; label: string; icon: string; desc: string }> = [
  { id: 'pothole', label: 'Pothole', icon: '🕳️', desc: 'Asphalt crater or road void' },
  { id: 'garbage', label: 'Garbage', icon: '🗑️', desc: 'Overflowing waste dump' },
  { id: 'streetlight', label: 'Streetlight', icon: '💡', desc: 'Dark / broken luminaire' },
  { id: 'water_leakage', label: 'Water Leakage', icon: '🚰', desc: 'Pipeline burst or gush' },
  { id: 'waterlogging', label: 'Waterlogging', icon: '🌊', desc: 'Drain blockage & flooding' },
  { id: 'road_damage', label: 'Road Damage', icon: '🛣️', desc: 'Asphalt cracks & fissures' }
];

const DEMO_POTHOLE_IMAGE = "https://images.unsplash.com/photo-1515162816999-a0c47dc192f7?w=800&auto=format&fit=crop&q=60";

export const ReportProblem: React.FC<ReportProblemProps> = ({ onSuccess }) => {
  const [selectedCategory, setSelectedCategory] = useState<ReportCategory>('pothole');
  const [imagePreview, setImagePreview] = useState<string>(DEMO_POTHOLE_IMAGE);
  const [showScanner, setShowScanner] = useState(false);
  const [aiResult, setAiResult] = useState<AIAnalysisResult | null>(null);
  
  // Location state
  const [locationName, setLocationName] = useState("Near Medical Square, Nagpur");
  const [lat, setLat] = useState(21.1255);
  const [lng, setLng] = useState(79.0910);
  const [isAdjustingLocation, setIsAdjustingLocation] = useState(false);

  // Smart Assessment State
  const [riskScore, setRiskScore] = useState<number>(91);
  const [priority, setPriority] = useState<string>('CRITICAL');
  const [hasDuplicate, setHasDuplicate] = useState<boolean>(true);
  const [duplicateCount, setDuplicateCount] = useState<number>(23);
  const [department, setDepartment] = useState<string>('Road/Public Works');
  const [duplicateActionText, setDuplicateActionText] = useState<string | null>(null);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedReport, setSubmittedReport] = useState<CivicReport | null>(null);

  // Handle File Select / Upload
  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
        setAiResult(null);
      };
      reader.readAsDataURL(file);
    }
  };

  // Trigger AI Detection Modal
  const handleRunAIDetection = () => {
    setShowScanner(true);
  };

  const handleAIComplete = (result: AIAnalysisResult) => {
    setAiResult(result);
    setSelectedCategory(result.category);
    setShowScanner(false);
    
    // Fetch smart assessment
    assessDraftReport(result.category, locationName, lat, lng).then(res => {
      setRiskScore(res.risk_assessment.score);
      setPriority(res.risk_assessment.priority);
      setHasDuplicate(res.duplicate_assessment.has_duplicate);
      setDuplicateCount(res.duplicate_assessment.duplicate_count);
      setDepartment(res.department_assessment.department);
    });
  };

  // Submit Report
  const handleSubmit = async () => {
    setIsSubmitting(true);
    try {
      const created = await createReport({
        category: selectedCategory,
        title: aiResult?.title || `Large ${selectedCategory.replace('_', ' ')}`,
        description: aiResult?.explanation || 'Civic defect reported via Civic Guardian AI mobile interface.',
        before_image: imagePreview,
        latitude: lat,
        longitude: lng,
        location_name: locationName
      });

      setSubmittedReport(created);
      setIsSubmitting(false);
    } catch (err) {
      setIsSubmitting(false);
      alert('Error creating report. Please try again.');
    }
  };

  if (submittedReport) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-10 space-y-6">
        {/* SUCCESS CARD */}
        <div className="bg-white rounded-3xl p-8 border border-emerald-200 shadow-xl text-center space-y-6 animate-in zoom-in-95 duration-300">
          <div className="w-16 h-16 rounded-3xl bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto shadow-md shadow-emerald-500/20">
            <CheckCircle2 className="w-10 h-10" />
          </div>

          <div className="space-y-1">
            <span className="text-xs font-extrabold uppercase tracking-widest text-emerald-600">Ticket Created Successfully</span>
            <h2 className="text-4xl font-black text-charcoal font-display">{submittedReport.id}</h2>
            <p className="text-sm text-gray-600 font-medium">Report registered in Nagpur Municipal System.</p>
          </div>

          {/* SIMULATED NMC INTEGRATION CARD */}
          <div className="bg-gradient-to-r from-emerald-50 to-teal-50 border border-emerald-200 rounded-2xl p-5 text-left space-y-3 shadow-inner">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-extrabold uppercase tracking-widest text-emerald-800 bg-emerald-100 px-2.5 py-1 rounded-full border border-emerald-300">
                PROTOTYPE / SIMULATED NMC INTEGRATION
              </span>
              <span className="text-xs font-bold text-gray-500">NMC Sync</span>
            </div>

            <div className="grid grid-cols-2 gap-3 text-xs pt-1">
              <div>
                <span className="text-gray-500 block font-medium">NMC Ticket ID:</span>
                <span className="font-extrabold text-charcoal text-sm font-mono">{submittedReport.nmc_ticket_id || 'NMC-CG-10245'}</span>
              </div>

              <div>
                <span className="text-gray-500 block font-medium">Assigned Dept:</span>
                <span className="font-bold text-emerald-700">{submittedReport.department}</span>
              </div>
            </div>

            <div className="border-t border-emerald-200/60 pt-2 flex items-center justify-between text-[11px] text-gray-600 font-medium">
              <span>✓ Complaint Prepared</span>
              <span>✓ Evidence Attached</span>
              <span>✓ Status: REGISTERED</span>
            </div>
          </div>

          {/* Actions */}
          <button
            onClick={() => onSuccess(submittedReport)}
            className="w-full py-4 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-base shadow-lg shadow-emerald-600/25 transition-all"
          >
            Track Report in My Reports →
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 space-y-8">
      
      {/* Page Title */}
      <div className="text-center space-y-2">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-charcoal">Report a Civic Problem</h1>
        <p className="text-sm text-gray-600 max-w-lg mx-auto">Snap a photo and let AI automatically classify & dispatch your report.</p>
      </div>

      {/* 1. CATEGORY SELECTION */}
      <div className="bg-white p-6 sm:p-7 rounded-3xl border border-gray-200/80 shadow-card space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-xs font-extrabold uppercase tracking-widest text-gray-400">1. What did you see?</h3>
          <span className="text-[11px] font-bold text-gray-500">Select Category</span>
        </div>
        
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3.5">
          {CATEGORIES.map(cat => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setSelectedCategory(cat.id)}
              className={`p-4.5 rounded-2xl border text-left transition-all flex flex-col justify-between ${
                selectedCategory === cat.id
                  ? 'border-emerald-500 bg-emerald-50/70 shadow-md ring-2 ring-emerald-500/20'
                  : 'border-gray-200 hover:border-gray-300 bg-white'
              }`}
            >
              <span className="text-3xl mb-2">{cat.icon}</span>
              <div>
                <h4 className="font-extrabold text-sm text-charcoal">{cat.label}</h4>
                <p className="text-[11px] text-gray-500 mt-0.5 leading-tight">{cat.desc}</p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* 2. IMAGE UPLOAD & AI DETECTION */}
      <div className="bg-white p-6 sm:p-7 rounded-3xl border border-gray-200/80 shadow-card space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-xs font-extrabold uppercase tracking-widest text-gray-400">2. Photo Evidence</h3>
          <span className="text-xs font-bold text-emerald-600 flex items-center gap-1">
            <Sparkles className="w-3.5 h-3.5" /> AI Scanner Ready
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
          
          {/* Photo Preview Container */}
          <div className="relative aspect-video rounded-2xl overflow-hidden bg-gray-950 border border-gray-200 group shadow-inner">
            <img src={imagePreview} alt="Preview" className="w-full h-full object-cover" />
            
            <div className="absolute inset-0 bg-charcoal/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
              <label className="px-4 py-2 bg-white text-charcoal rounded-xl text-xs font-bold cursor-pointer shadow hover:bg-gray-100">
                Change Photo
                <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
              </label>
            </div>

            {aiResult && (
              <div className="absolute top-3 left-3 bg-emerald-600 text-white text-[10px] font-extrabold px-2.5 py-1 rounded-lg shadow-md flex items-center gap-1 font-mono">
                <CheckCircle2 className="w-3.5 h-3.5" /> AI Analyzed: {aiResult.title}
              </div>
            )}
          </div>

          {/* AI Trigger Action Box */}
          <div className="space-y-4">
            <div className="bg-emerald-50/80 p-4.5 rounded-2xl border border-emerald-200 space-y-2">
              <div className="flex items-center space-x-2 text-emerald-900 font-bold text-sm">
                <Sparkles className="w-4 h-4 text-emerald-600" />
                <span>Autonomous AI Vision Engine</span>
              </div>
              <p className="text-xs text-emerald-950 leading-relaxed font-normal">
                Click below to run neural detection. AI will identify defect boundaries, calculate emergency risk rating, & check nearby reports.
              </p>
            </div>

            <button
              type="button"
              onClick={handleRunAIDetection}
              className="w-full py-4 rounded-2xl bg-gradient-to-r from-emerald-600 via-teal-600 to-lime-500 text-white font-extrabold text-sm shadow-lg shadow-emerald-600/25 hover:brightness-110 active:scale-98 transition-all flex items-center justify-center space-x-2"
            >
              <Sparkles className="w-4.5 h-4.5" />
              <span>[ Let AI Detect ]</span>
            </button>
          </div>

        </div>
      </div>

      {/* AI SCANNER MODAL */}
      {showScanner && (
        <AIScannerModal
          imagePreview={imagePreview}
          onAnalysisComplete={handleAIComplete}
          onClose={() => setShowScanner(false)}
        />
      )}

      {/* 3. LOCATION PICKER */}
      <div className="bg-white p-6 sm:p-7 rounded-3xl border border-gray-200/80 shadow-card space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-xs font-extrabold uppercase tracking-widest text-gray-400">3. Location Detection</h3>
          <button
            type="button"
            onClick={() => setIsAdjustingLocation(!isAdjustingLocation)}
            className="text-xs font-bold text-emerald-600 hover:underline flex items-center space-x-1"
          >
            <MapPin className="w-3.5 h-3.5" />
            <span>{isAdjustingLocation ? "Lock Marker" : "Adjust Location"}</span>
          </button>
        </div>

        <div className="bg-gray-50 p-4 rounded-2xl border border-gray-200 flex items-center space-x-2.5 text-xs font-bold text-charcoal">
          <MapPin className="w-4 h-4 text-emerald-600 flex-shrink-0" />
          <span>{locationName}</span>
        </div>

        <LeafletMap
          center={[lat, lng]}
          zoom={15}
          interactivePin={isAdjustingLocation}
          onLocationSelect={(newLat, newLng, newAddr) => {
            setLat(newLat);
            setLng(newLng);
            setLocationName(newAddr);
          }}
          height="220px"
        />
      </div>

      {/* 4. SMART ANALYSIS & DUPLICATE CHECK */}
      <div className="bg-white p-6 sm:p-7 rounded-3xl border border-gray-200/80 shadow-card space-y-6">
        <h3 className="text-xs font-extrabold uppercase tracking-widest text-gray-400">4. Intelligent Risk & Routing Assessment</h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          
          {/* Risk Score Display */}
          <div className="bg-gradient-to-br from-charcoal via-gray-900 to-gray-800 text-white p-5 rounded-2xl flex flex-col justify-between space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold text-gray-300 uppercase tracking-widest">Calculated Risk Score</span>
              <span className="px-2 py-0.5 rounded bg-red-500/20 text-red-400 text-[10px] font-bold border border-red-500/30 uppercase">
                {priority}
              </span>
            </div>

            <div className="flex items-baseline space-x-2">
              <span className="text-4xl font-black text-emerald-400 font-display">{riskScore}</span>
              <span className="text-xs text-gray-400 font-bold">/ 100</span>
            </div>

            {/* Visual Risk Gauge Meter Bar */}
            <div className="w-full bg-gray-700 h-2 rounded-full overflow-hidden">
              <div 
                className={`h-full rounded-full transition-all duration-500 ${
                  riskScore >= 80 ? 'bg-red-500' : riskScore >= 60 ? 'bg-orange-500' : 'bg-amber-500'
                }`} 
                style={{ width: `${riskScore}%` }} 
              />
            </div>
          </div>

          {/* Department Recommendation */}
          <div className="bg-emerald-50/80 p-5 rounded-2xl border border-emerald-200 flex flex-col justify-between space-y-2">
            <span className="text-[10px] font-bold text-emerald-800 uppercase tracking-widest">Recommended Department</span>
            <div className="flex items-center space-x-2">
              <Building2 className="w-5 h-5 text-emerald-600" />
              <span className="font-extrabold text-charcoal text-base">{department}</span>
            </div>
            <p className="text-[11px] text-emerald-700">Intelligent Routing Recommendation for NMC.</p>
          </div>

          {/* SLA Timer */}
          <div className="bg-gray-50 p-5 rounded-2xl border border-gray-200 flex flex-col justify-between space-y-2">
            <span className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Target Repair SLA</span>
            <div className="text-3xl font-black text-charcoal font-display">4 Hours</div>
            <span className="text-[11px] text-gray-500">Standard Ward 16 Response Target</span>
          </div>
        </div>

        {/* DUPLICATE WARNING BANNER */}
        {hasDuplicate && (
          <div className="bg-amber-50 border-2 border-amber-300 p-5 rounded-2xl space-y-3 animate-in fade-in">
            <div className="flex items-center space-x-2 text-amber-900 font-extrabold text-sm">
              <AlertTriangle className="w-5 h-5 text-amber-600 flex-shrink-0" />
              <span>⚠ Similar issue already reported (CG-10092)</span>
            </div>

            <p className="text-xs text-amber-800 leading-relaxed font-medium">
              {duplicateCount} citizens have reported a similar defect within 100 meters of Medical Square in the past 24 hours.
            </p>

            {duplicateActionText ? (
              <div className="p-3 bg-white/90 rounded-xl border border-amber-200 text-xs font-bold text-amber-900 flex items-center space-x-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>{duplicateActionText}</span>
              </div>
            ) : (
              <div className="flex flex-wrap gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => {
                    setDuplicateActionText(`Supported existing report CG-10092! Priority boosted (+15pts) to ${Math.min(100, riskScore + 5)}/100.`);
                    setRiskScore(prev => Math.min(100, prev + 5));
                  }}
                  className="px-4 py-2.5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs shadow flex items-center space-x-1.5"
                >
                  <ThumbsUp className="w-3.5 h-3.5" />
                  <span>Support Existing Report</span>
                </button>
                
                <button
                  type="button"
                  onClick={() => {
                    setHasDuplicate(false);
                    setDuplicateActionText("Continuing with separate standalone ticket creation.");
                  }}
                  className="px-4 py-2.5 rounded-xl bg-white border border-amber-300 text-amber-900 font-semibold text-xs hover:bg-amber-100/50"
                >
                  Create Separate Report
                </button>
              </div>
            )}
          </div>
        )}

      </div>

      {/* FINAL SUBMIT BUTTON */}
      <div className="pt-2">
        <button
          type="button"
          onClick={handleSubmit}
          disabled={isSubmitting}
          className="w-full py-4.5 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-base shadow-xl shadow-emerald-600/30 active:scale-[0.98] transition-all flex items-center justify-center space-x-2.5"
        >
          {isSubmitting ? (
            <span>Creating Civic Ticket...</span>
          ) : (
            <>
              <span>Submit Civic Ticket & Generate NMC Receipt</span>
              <ArrowRight className="w-5 h-5" />
            </>
          )}
        </button>
      </div>

    </div>
  );
};
