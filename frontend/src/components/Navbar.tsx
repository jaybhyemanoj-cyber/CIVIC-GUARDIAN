import React from 'react';
import type { UserRole } from '../types';
import { RoleSelector } from './RoleSelector';
import { Shield, MapPin, Play, Home, PlusCircle, Map, Activity, ClipboardList, HardHat, ShieldAlert, Brain } from 'lucide-react';

interface NavbarProps {
  currentRole: UserRole;
  onRoleChange: (role: UserRole) => void;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onStartDemo: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentRole,
  onRoleChange,
  activeTab,
  setActiveTab,
  onStartDemo
}) => {
  return (
    <>
      {/* Top Header Navigation (Desktop & Mobile Top Header) */}
      <header className="sticky top-0 z-40 bg-surface/90 backdrop-blur-md border-b border-gray-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          
          {/* Logo & Brand */}
          <div 
            onClick={() => setActiveTab('home')}
            className="flex items-center space-x-2.5 cursor-pointer group"
          >
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-emerald-600 to-lime-500 flex items-center justify-center text-white shadow-md shadow-emerald-500/20 group-hover:scale-105 transition-transform">
              <div className="relative">
                <Shield className="w-5 h-5" />
                <MapPin className="w-2.5 h-2.5 text-lime-200 absolute inset-0 m-auto" />
              </div>
            </div>
            <div>
              <div className="flex items-center space-x-1.5">
                <span className="font-extrabold text-lg tracking-tight text-charcoal">Civic Guardian</span>
                <span className="text-[10px] uppercase font-bold tracking-widest px-1.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-200">Nagpur AI</span>
              </div>
              <p className="text-[10px] text-gray-500 font-medium hidden sm:block">See it. Snap it. Fix it.</p>
            </div>
          </div>

          {/* Desktop Nav Links */}
          <nav className="hidden md:flex items-center space-x-1 bg-gray-50/80 p-1 rounded-2xl border border-gray-200/60">
            {currentRole === 'CITIZEN' && (
              <>
                <button
                  onClick={() => setActiveTab('home')}
                  className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                    activeTab === 'home' ? 'bg-white text-charcoal shadow-sm' : 'text-gray-600 hover:text-charcoal'
                  }`}
                >
                  Home
                </button>
                <button
                  onClick={() => setActiveTab('report')}
                  className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                    activeTab === 'report' ? 'bg-white text-emerald-700 shadow-sm font-bold' : 'text-gray-600 hover:text-charcoal'
                  }`}
                >
                  Report Problem
                </button>
                <button
                  onClick={() => setActiveTab('my-reports')}
                  className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                    activeTab === 'my-reports' ? 'bg-white text-charcoal shadow-sm' : 'text-gray-600 hover:text-charcoal'
                  }`}
                >
                  My Reports
                </button>
              </>
            )}

            {currentRole === 'OFFICER' && (
              <button
                onClick={() => setActiveTab('officer-dashboard')}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                  activeTab === 'officer-dashboard' ? 'bg-white text-blue-700 shadow-sm font-bold' : 'text-gray-600 hover:text-charcoal'
                }`}
              >
                Command Center
              </button>
            )}

            {currentRole === 'FIELD_WORKER' && (
              <button
                onClick={() => setActiveTab('worker-tasks')}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                  activeTab === 'worker-tasks' ? 'bg-white text-amber-700 shadow-sm font-bold' : 'text-gray-600 hover:text-charcoal'
                }`}
              >
                Today's Tasks
              </button>
            )}

            <button
              onClick={() => setActiveTab('civic-map')}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                activeTab === 'civic-map' ? 'bg-white text-charcoal shadow-sm' : 'text-gray-600 hover:text-charcoal'
              }`}
            >
              Civic Map
            </button>

            <button
              onClick={() => setActiveTab('civic-pulse')}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                activeTab === 'civic-pulse' ? 'bg-white text-charcoal shadow-sm' : 'text-gray-600 hover:text-charcoal'
              }`}
            >
              Civic Pulse
            </button>

            {/* SINGLE NEW MAIN NAVIGATION ITEM (REQUIREMENT 3) */}
            <button
              onClick={() => setActiveTab('civic-intelligence')}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-extrabold flex items-center space-x-1.5 transition-all ${
                activeTab === 'civic-intelligence'
                  ? 'bg-emerald-600 text-white shadow-md shadow-emerald-600/20'
                  : 'text-emerald-800 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200'
              }`}
            >
              <Brain className="w-3.5 h-3.5" />
              <span>Civic Intelligence</span>
            </button>
          </nav>

          {/* Right Actions: Role Selector & Demo Button */}
          <div className="flex items-center space-x-3">
            <div className="hidden sm:block">
              <RoleSelector currentRole={currentRole} onRoleChange={onRoleChange} />
            </div>

            <button
              onClick={onStartDemo}
              className="flex items-center space-x-1.5 px-3.5 py-2 rounded-2xl bg-gradient-to-r from-emerald-600 to-lime-500 text-white text-xs font-bold shadow-md shadow-emerald-500/25 hover:brightness-110 active:scale-95 transition-all"
            >
              <Play className="w-3.5 h-3.5 fill-current" />
              <span>🚀 Start Demo</span>
            </button>
          </div>
        </div>

        {/* Role Bar on Small Mobile Screens */}
        <div className="sm:hidden px-4 py-2 border-t border-gray-100 bg-gray-50 flex justify-center">
          <RoleSelector currentRole={currentRole} onRoleChange={onRoleChange} />
        </div>
      </header>

      {/* Mobile Bottom Navigation */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-lg border-t border-gray-200 px-2 py-2 flex items-center justify-around shadow-lg">
        {currentRole === 'CITIZEN' && (
          <>
            <button
              onClick={() => setActiveTab('home')}
              className={`flex flex-col items-center py-1 px-2 rounded-xl text-[10px] font-semibold ${
                activeTab === 'home' ? 'text-emerald-600' : 'text-gray-500'
              }`}
            >
              <Home className="w-5 h-5" />
              <span>Home</span>
            </button>
            <button
              onClick={() => setActiveTab('report')}
              className={`flex flex-col items-center py-1 px-2 rounded-xl text-[10px] font-semibold ${
                activeTab === 'report' ? 'text-emerald-600' : 'text-gray-500'
              }`}
            >
              <PlusCircle className="w-5 h-5" />
              <span>Report</span>
            </button>
            <button
              onClick={() => setActiveTab('my-reports')}
              className={`flex flex-col items-center py-1 px-2 rounded-xl text-[10px] font-semibold ${
                activeTab === 'my-reports' ? 'text-emerald-600' : 'text-gray-500'
              }`}
            >
              <ClipboardList className="w-5 h-5" />
              <span>My Reports</span>
            </button>
          </>
        )}

        {currentRole === 'OFFICER' && (
          <button
            onClick={() => setActiveTab('officer-dashboard')}
            className={`flex flex-col items-center py-1 px-2 rounded-xl text-[10px] font-semibold ${
              activeTab === 'officer-dashboard' ? 'text-blue-600' : 'text-gray-500'
            }`}
          >
            <ShieldAlert className="w-5 h-5" />
            <span>Dashboard</span>
          </button>
        )}

        {currentRole === 'FIELD_WORKER' && (
          <button
            onClick={() => setActiveTab('worker-tasks')}
            className={`flex flex-col items-center py-1 px-2 rounded-xl text-[10px] font-semibold ${
              activeTab === 'worker-tasks' ? 'text-amber-600' : 'text-gray-500'
            }`}
          >
            <HardHat className="w-5 h-5" />
            <span>Tasks</span>
          </button>
        )}

        <button
          onClick={() => setActiveTab('civic-map')}
          className={`flex flex-col items-center py-1 px-2 rounded-xl text-[10px] font-semibold ${
            activeTab === 'civic-map' ? 'text-emerald-600' : 'text-gray-500'
          }`}
        >
          <Map className="w-5 h-5" />
          <span>Map</span>
        </button>

        <button
          onClick={() => setActiveTab('civic-pulse')}
          className={`flex flex-col items-center py-1 px-2 rounded-xl text-[10px] font-semibold ${
            activeTab === 'civic-pulse' ? 'text-emerald-600' : 'text-gray-500'
          }`}
        >
          <Activity className="w-5 h-5" />
          <span>Pulse</span>
        </button>

        <button
          onClick={() => setActiveTab('civic-intelligence')}
          className={`flex flex-col items-center py-1 px-2 rounded-xl text-[10px] font-bold ${
            activeTab === 'civic-intelligence' ? 'text-emerald-600' : 'text-emerald-800'
          }`}
        >
          <Brain className="w-5 h-5 text-emerald-600" />
          <span>Intelligence</span>
        </button>
      </div>
    </>
  );
};
