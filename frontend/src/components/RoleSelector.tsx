import React from 'react';
import type { UserRole } from '../types';
import { User, ShieldCheck, HardHat } from 'lucide-react';

interface RoleSelectorProps {
  currentRole: UserRole;
  onRoleChange: (role: UserRole) => void;
}

export const RoleSelector: React.FC<RoleSelectorProps> = ({ currentRole, onRoleChange }) => {
  return (
    <div className="inline-flex items-center bg-gray-100 p-1 rounded-2xl border border-gray-200 shadow-inner">
      <button
        onClick={() => onRoleChange('CITIZEN')}
        className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${
          currentRole === 'CITIZEN'
            ? 'bg-white text-charcoal shadow-sm border border-gray-200'
            : 'text-gray-500 hover:text-charcoal'
        }`}
      >
        <User className="w-3.5 h-3.5 text-emerald-600" />
        <span>Citizen</span>
      </button>

      <button
        onClick={() => onRoleChange('OFFICER')}
        className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${
          currentRole === 'OFFICER'
            ? 'bg-white text-charcoal shadow-sm border border-gray-200'
            : 'text-gray-500 hover:text-charcoal'
        }`}
      >
        <ShieldCheck className="w-3.5 h-3.5 text-blue-600" />
        <span>Officer</span>
      </button>

      <button
        onClick={() => onRoleChange('FIELD_WORKER')}
        className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${
          currentRole === 'FIELD_WORKER'
            ? 'bg-white text-charcoal shadow-sm border border-gray-200'
            : 'text-gray-500 hover:text-charcoal'
        }`}
      >
        <HardHat className="w-3.5 h-3.5 text-amber-600" />
        <span>Field Worker</span>
      </button>
    </div>
  );
};
