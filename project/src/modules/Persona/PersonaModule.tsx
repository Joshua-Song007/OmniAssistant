import { User, Briefcase, GraduationCap, Home, Users } from 'lucide-react';
import { VaultData, RoleType } from '../../types';

interface PersonaModuleProps {
  vaultData: VaultData;
}

export default function PersonaModule({ vaultData }: PersonaModuleProps) {
  const roleStats = vaultData.accounts.reduce(
    (acc, account) => {
      acc[account.role] = (acc[account.role] || 0) + 1;
      return acc;
    },
    {} as Record<RoleType, number>
  );

  const personas = [
    {
      role: 'Professional' as RoleType,
      icon: Briefcase,
      color: 'text-blue-400',
      bgColor: 'bg-blue-500',
      count: roleStats.Professional || 0,
      description: 'Work-related accounts and professional identities',
    },
    {
      role: 'Academic' as RoleType,
      icon: GraduationCap,
      color: 'text-purple-400',
      bgColor: 'bg-purple-500',
      count: roleStats.Academic || 0,
      description: 'Educational platforms and academic resources',
    },
    {
      role: 'Personal' as RoleType,
      icon: Home,
      color: 'text-green-400',
      bgColor: 'bg-green-500',
      count: roleStats.Personal || 0,
      description: 'Personal accounts and private services',
    },
    {
      role: 'Social' as RoleType,
      icon: Users,
      color: 'text-pink-400',
      bgColor: 'bg-pink-500',
      count: roleStats.Social || 0,
      description: 'Social media and communication platforms',
    },
  ];

  return (
    <div className="space-y-6">
      <div className="bg-gray-800 border border-gray-700 rounded-lg p-6">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-3 bg-blue-500 bg-opacity-20 rounded-lg border border-blue-500">
            <User className="w-6 h-6 text-blue-400" />
          </div>
          <div>
            <h2 className="text-xl font-semibold text-white">Identity Personas</h2>
            <p className="text-sm text-gray-400">Manage your context-based identities</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {personas.map((persona) => {
            const Icon = persona.icon;
            return (
              <div
                key={persona.role}
                className="bg-gray-900 border border-gray-700 rounded-lg p-5 hover:border-gray-600 transition-all duration-200"
              >
                <div className="flex items-start justify-between mb-3">
                  <div className={`p-2 ${persona.bgColor} bg-opacity-20 rounded-lg border border-current ${persona.color}`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="text-right">
                    <div className={`text-2xl font-bold ${persona.color}`}>
                      {persona.count}
                    </div>
                    <div className="text-xs text-gray-500">accounts</div>
                  </div>
                </div>
                <h3 className="text-lg font-semibold text-white mb-1">{persona.role}</h3>
                <p className="text-sm text-gray-400">{persona.description}</p>
              </div>
            );
          })}
        </div>
      </div>

      <div className="bg-gray-800 border border-gray-700 rounded-lg p-6">
        <h3 className="text-lg font-semibold text-white mb-4">Quick Stats</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-gray-900 border border-gray-700 rounded-lg p-4">
            <div className="text-2xl font-bold text-white mb-1">
              {vaultData.accounts.length}
            </div>
            <div className="text-sm text-gray-400">Total Accounts</div>
          </div>
          <div className="bg-gray-900 border border-gray-700 rounded-lg p-4">
            <div className="text-2xl font-bold text-white mb-1">
              {new Set(vaultData.accounts.map((a) => a.role)).size}
            </div>
            <div className="text-sm text-gray-400">Active Contexts</div>
          </div>
          <div className="bg-gray-900 border border-gray-700 rounded-lg p-4">
            <div className="text-2xl font-bold text-white mb-1">
              {vaultData.accounts.filter((a) => Date.now() - a.lastUsed < 86400000).length}
            </div>
            <div className="text-sm text-gray-400">Used Today</div>
          </div>
          <div className="bg-gray-900 border border-gray-700 rounded-lg p-4">
            <div className="text-2xl font-bold text-white mb-1">
              {vaultData.accounts.filter((a) => Date.now() - a.createdAt < 604800000).length}
            </div>
            <div className="text-sm text-gray-400">Added This Week</div>
          </div>
        </div>
      </div>
    </div>
  );
}
