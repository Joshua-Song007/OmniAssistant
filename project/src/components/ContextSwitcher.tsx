import { Briefcase, GraduationCap, Home, Users } from 'lucide-react';
import { RoleType } from '../types';

interface ContextSwitcherProps {
  selectedRole: RoleType | 'All';
  onRoleChange: (role: RoleType | 'All') => void;
}

const roles: { value: RoleType | 'All'; label: string; icon: typeof Briefcase; color: string }[] = [
  { value: 'All', label: 'All Contexts', icon: Home, color: 'text-gray-400' },
  { value: 'Professional', label: 'Professional', icon: Briefcase, color: 'text-blue-400' },
  { value: 'Academic', label: 'Academic', icon: GraduationCap, color: 'text-purple-400' },
  { value: 'Personal', label: 'Personal', icon: Home, color: 'text-green-400' },
  { value: 'Social', label: 'Social', icon: Users, color: 'text-pink-400' },
];

export default function ContextSwitcher({ selectedRole, onRoleChange }: ContextSwitcherProps) {
  return (
    <div className="bg-gray-800 border border-gray-700 rounded-lg p-4">
      <h3 className="text-sm font-medium text-gray-400 mb-3">Context Filter</h3>
      <div className="grid grid-cols-2 md:grid-cols-5 gap-2">
        {roles.map((role) => {
          const Icon = role.icon;
          const isSelected = selectedRole === role.value;

          return (
            <button
              key={role.value}
              onClick={() => onRoleChange(role.value)}
              className={`
                flex items-center gap-2 px-4 py-3 rounded-lg border transition-all duration-200
                ${
                  isSelected
                    ? 'bg-blue-500 bg-opacity-20 border-blue-500 text-blue-400'
                    : 'bg-gray-900 border-gray-700 text-gray-400 hover:border-gray-600 hover:bg-gray-850'
                }
              `}
            >
              <Icon className={`w-4 h-4 ${isSelected ? 'text-blue-400' : role.color}`} />
              <span className="text-sm font-medium">{role.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
