import { useState, useEffect } from 'react';
import { Shield, Vault, User, Settings, LogOut } from 'lucide-react';
import { RoleType, VaultData } from './types';
import { loadVaultData } from './utils/storage';
import MasterKeyLogin from './components/MasterKeyLogin';
import ContextSwitcher from './components/ContextSwitcher';
import VaultModule from './modules/Vault/VaultModule';
import PersonaModule from './modules/Persona/PersonaModule';
import SettingsModule from './modules/Settings/SettingsModule';

type ActiveModule = 'vault' | 'persona' | 'settings';

function App() {
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [masterKey, setMasterKey] = useState('');
  const [vaultData, setVaultData] = useState<VaultData | null>(null);
  const [selectedRole, setSelectedRole] = useState<RoleType | 'All'>('All');
  const [activeModule, setActiveModule] = useState<ActiveModule>('vault');

  useEffect(() => {
    if (isUnlocked) {
      const data = loadVaultData();
      if (data) {
        setVaultData(data);
      }
    }
  }, [isUnlocked]);

  const handleUnlock = (key: string) => {
    setMasterKey(key);
    setIsUnlocked(true);
  };

  const handleLock = () => {
    setIsUnlocked(false);
    setMasterKey('');
    setVaultData(null);
    setSelectedRole('All');
    setActiveModule('vault');
  };

  const handleVaultUpdate = (data: VaultData) => {
    setVaultData(data);
  };

  if (!isUnlocked) {
    return <MasterKeyLogin onUnlock={handleUnlock} />;
  }

  if (!vaultData) {
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center">
        <div className="text-white">Loading vault...</div>
      </div>
    );
  }

  const navigationItems = [
    { id: 'vault' as ActiveModule, label: 'Vault', icon: Vault },
    { id: 'persona' as ActiveModule, label: 'Personas', icon: User },
    { id: 'settings' as ActiveModule, label: 'Settings', icon: Settings },
  ];

  return (
    <div className="min-h-screen bg-gray-900">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 right-20 w-96 h-96 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-5 animate-pulse"></div>
        <div className="absolute bottom-20 left-20 w-96 h-96 bg-blue-400 rounded-full mix-blend-multiply filter blur-3xl opacity-5 animate-pulse delay-1000"></div>
      </div>

      <header className="bg-gray-800 border-b border-gray-700 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-blue-500 bg-opacity-20 rounded-lg border border-blue-500">
                <Shield className="w-6 h-6 text-blue-400" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-white">Omni-Assistant</h1>
                <p className="text-xs text-gray-400">Password Vault</p>
              </div>
            </div>

            <nav className="hidden md:flex items-center gap-2">
              {navigationItems.map((item) => {
                const Icon = item.icon;
                const isActive = activeModule === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => setActiveModule(item.id)}
                    className={`
                      flex items-center gap-2 px-4 py-2 rounded-lg transition-all duration-200
                      ${
                        isActive
                          ? 'bg-blue-500 bg-opacity-20 text-blue-400 border border-blue-500'
                          : 'text-gray-400 hover:text-gray-300 hover:bg-gray-700'
                      }
                    `}
                  >
                    <Icon className="w-4 h-4" />
                    <span className="text-sm font-medium">{item.label}</span>
                  </button>
                );
              })}
            </nav>

            <button
              onClick={handleLock}
              className="flex items-center gap-2 px-4 py-2 bg-gray-700 hover:bg-gray-600 text-gray-300 rounded-lg transition-all duration-200"
            >
              <LogOut className="w-4 h-4" />
              <span className="text-sm font-medium hidden sm:inline">Lock Vault</span>
            </button>
          </div>

          <div className="md:hidden pb-4 flex gap-2 overflow-x-auto">
            {navigationItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeModule === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveModule(item.id)}
                  className={`
                    flex items-center gap-2 px-4 py-2 rounded-lg transition-all duration-200 whitespace-nowrap
                    ${
                      isActive
                        ? 'bg-blue-500 bg-opacity-20 text-blue-400 border border-blue-500'
                        : 'text-gray-400 hover:text-gray-300 bg-gray-700'
                    }
                  `}
                >
                  <Icon className="w-4 h-4" />
                  <span className="text-sm font-medium">{item.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 relative">
        {activeModule === 'vault' && (
          <>
            <ContextSwitcher selectedRole={selectedRole} onRoleChange={setSelectedRole} />
            <div className="mt-6">
              <VaultModule
                vaultData={vaultData}
                masterKey={masterKey}
                onVaultUpdate={handleVaultUpdate}
                selectedRole={selectedRole}
              />
            </div>
          </>
        )}

        {activeModule === 'persona' && <PersonaModule vaultData={vaultData} />}

        {activeModule === 'settings' && (
          <SettingsModule vaultData={vaultData} onLock={handleLock} />
        )}
      </main>

      <footer className="bg-gray-800 border-t border-gray-700 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="text-center text-sm text-gray-500">
            <p>Secured with client-side encryption • Your data never leaves your device</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
