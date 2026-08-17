import { useState } from 'react';
import type { UserRole, CivicReport } from './types';
import { Navbar } from './components/Navbar';
import { CitizenHome } from './pages/CitizenHome';
import { ReportProblem } from './pages/ReportProblem';
import { MyReports } from './pages/MyReports';
import { OfficerDashboard } from './pages/OfficerDashboard';
import { FieldWorkerDashboard } from './pages/FieldWorkerDashboard';
import { CivicMapPage } from './pages/CivicMapPage';
import { CivicPulsePage } from './pages/CivicPulsePage';
import { CivicIntelligencePage } from './pages/CivicIntelligencePage';
import { DemoRunner } from './components/DemoRunner';
import { X } from 'lucide-react';

export function App() {
  const [currentRole, setCurrentRole] = useState<UserRole>('CITIZEN');
  const [activeTab, setActiveTab] = useState<string>('home');
  const [showDemoRunner, setShowDemoRunner] = useState<boolean>(false);
  const [selectedReportDetail, setSelectedReportDetail] = useState<CivicReport | null>(null);

  const handleRoleChange = (role: UserRole) => {
    setCurrentRole(role);
    if (role === 'CITIZEN' && (activeTab === 'officer-dashboard' || activeTab === 'worker-tasks')) {
      setActiveTab('home');
    } else if (role === 'OFFICER') {
      setActiveTab('officer-dashboard');
    } else if (role === 'FIELD_WORKER') {
      setActiveTab('worker-tasks');
    }
  };

  return (
    <div className="min-h-screen bg-background text-charcoal flex flex-col selection:bg-emerald-100 selection:text-emerald-700">
      
      {/* Top Navbar */}
      <Navbar
        currentRole={currentRole}
        onRoleChange={handleRoleChange}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onStartDemo={() => {
          setShowDemoRunner(true);
          setCurrentRole('CITIZEN');
          setActiveTab('report');
        }}
      />

      {/* Main Page Body */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 pb-24 md:pb-12">
        {activeTab === 'home' && currentRole === 'CITIZEN' && (
          <CitizenHome
            onReportClick={() => setActiveTab('report')}
            onPulseClick={() => setActiveTab('civic-pulse')}
            onMapClick={() => setActiveTab('civic-map')}
          />
        )}

        {activeTab === 'report' && (
          <ReportProblem
            onSuccess={() => {
              setActiveTab('my-reports');
            }}
          />
        )}

        {activeTab === 'my-reports' && (
          <MyReports onSelectReport={(rep) => setSelectedReportDetail(rep)} />
        )}

        {activeTab === 'officer-dashboard' && (
          <OfficerDashboard onSelectReport={(rep) => setSelectedReportDetail(rep)} />
        )}

        {activeTab === 'worker-tasks' && (
          <FieldWorkerDashboard onSelectReport={(rep) => setSelectedReportDetail(rep)} />
        )}

        {activeTab === 'civic-map' && (
          <CivicMapPage />
        )}

        {activeTab === 'civic-pulse' && (
          <CivicPulsePage />
        )}

        {/* NEW CIVIC INTELLIGENCE ROUTE */}
        {activeTab === 'civic-intelligence' && (
          <CivicIntelligencePage onNavigateMap={() => setActiveTab('civic-map')} />
        )}
      </main>

      {/* DEMO RUNNER MODAL */}
      {showDemoRunner && (
        <DemoRunner
          onRoleChange={handleRoleChange}
          onTabChange={setActiveTab}
          onClose={() => setShowDemoRunner(false)}
        />
      )}

      {/* REPORT DETAIL MODAL */}
      {selectedReportDetail && (
        <div className="fixed inset-0 z-50 bg-charcoal/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full overflow-hidden shadow-2xl border border-gray-100 animate-in zoom-in-95 duration-200">
            <div className="p-5 border-b border-gray-100 flex items-center justify-between bg-emerald-50">
              <span className="font-extrabold text-xs text-emerald-800 font-mono">{selectedReportDetail.id}</span>
              <button onClick={() => setSelectedReportDetail(null)} className="text-gray-400 hover:text-charcoal p-1">
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 space-y-4">
              <img 
                src={selectedReportDetail.before_image} 
                alt={selectedReportDetail.title} 
                className="w-full h-44 rounded-2xl object-cover border border-gray-200 shadow-inner"
              />

              <div>
                <span className="inline-block px-2.5 py-0.5 rounded-md text-[10px] font-bold uppercase bg-red-100 text-red-800 mb-1">
                  {selectedReportDetail.priority} • Risk {selectedReportDetail.risk_score}/100
                </span>
                <h3 className="font-extrabold text-lg text-charcoal">{selectedReportDetail.title}</h3>
                <p className="text-xs text-gray-600 mt-1">{selectedReportDetail.description}</p>
              </div>

              <div className="bg-gray-50 p-4 rounded-2xl space-y-2 text-xs">
                <div className="flex justify-between">
                  <span className="text-gray-500">Ward & Location:</span>
                  <span className="font-bold text-charcoal">{selectedReportDetail.location_name}</span>
                </div>

                <div className="flex justify-between">
                  <span className="text-gray-500">Department:</span>
                  <span className="font-bold text-emerald-700">{selectedReportDetail.department}</span>
                </div>

                <div className="flex justify-between">
                  <span className="text-gray-500">Mock NMC Ticket:</span>
                  <span className="font-mono font-bold text-gray-800">{selectedReportDetail.nmc_ticket_id || 'NMC-CG-10245'}</span>
                </div>

                <div className="flex justify-between">
                  <span className="text-gray-500">Current Status:</span>
                  <span className="font-extrabold text-emerald-600">{selectedReportDetail.status}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}

export default App;
