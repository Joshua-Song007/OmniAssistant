import { useState } from 'react';
import { Key, Shield, AlertCircle } from 'lucide-react';
import { hashMasterKey } from '../utils/encryption';
import { loadVaultData, initializeVault } from '../utils/storage';

interface MasterKeyLoginProps {
  onUnlock: (masterKey: string) => void;
}

export default function MasterKeyLogin({ onUnlock }: MasterKeyLoginProps) {
  const [masterKey, setMasterKey] = useState('');
  const [isCreatingVault, setIsCreatingVault] = useState(false);
  const [confirmKey, setConfirmKey] = useState('');
  const [error, setError] = useState('');

  const existingVault = loadVaultData();

  const handleUnlock = () => {
    if (!masterKey) {
      setError('Please enter your master key');
      return;
    }

    if (existingVault) {
      const keyHash = hashMasterKey(masterKey);
      if (keyHash === existingVault.masterKeyHash) {
        onUnlock(masterKey);
      } else {
        setError('Incorrect master key');
      }
    }
  };

  const handleCreateVault = () => {
    if (!masterKey || !confirmKey) {
      setError('Please fill in all fields');
      return;
    }

    if (masterKey !== confirmKey) {
      setError('Master keys do not match');
      return;
    }

    if (masterKey.length < 8) {
      setError('Master key must be at least 8 characters');
      return;
    }

    const keyHash = hashMasterKey(masterKey);
    initializeVault(keyHash);
    onUnlock(masterKey);
  };

  return (
    <div className="min-h-screen bg-gray-900 flex items-center justify-center p-4">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-blue-400 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-pulse delay-1000"></div>
      </div>

      <div className="w-full max-w-md relative">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-500 bg-opacity-20 rounded-lg mb-4 border border-blue-500">
            <Shield className="w-8 h-8 text-blue-400" />
          </div>
          <h1 className="text-3xl font-bold text-white mb-2">Omni-Assistant</h1>
          <p className="text-gray-400">Personal Identity & Password Vault</p>
        </div>

        <div className="bg-gray-800 border border-gray-700 rounded-lg p-6 shadow-2xl">
          {!existingVault && !isCreatingVault && (
            <div className="text-center">
              <h2 className="text-xl font-semibold text-white mb-4">Welcome</h2>
              <p className="text-gray-400 mb-6">No vault found. Create your secure vault to get started.</p>
              <button
                onClick={() => setIsCreatingVault(true)}
                className="w-full bg-blue-500 hover:bg-blue-600 text-white font-medium py-3 px-4 rounded-lg transition-all duration-200 transform hover:scale-105"
              >
                Create New Vault
              </button>
            </div>
          )}

          {!existingVault && isCreatingVault && (
            <div>
              <h2 className="text-xl font-semibold text-white mb-6">Create Master Key</h2>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Master Key
                  </label>
                  <div className="relative">
                    <Key className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-500" />
                    <input
                      type="password"
                      value={masterKey}
                      onChange={(e) => {
                        setMasterKey(e.target.value);
                        setError('');
                      }}
                      className="w-full bg-gray-900 border border-gray-700 text-white rounded-lg pl-10 pr-4 py-3 focus:outline-none focus:border-blue-500 transition-colors"
                      placeholder="Enter master key"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Confirm Master Key
                  </label>
                  <div className="relative">
                    <Key className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-500" />
                    <input
                      type="password"
                      value={confirmKey}
                      onChange={(e) => {
                        setConfirmKey(e.target.value);
                        setError('');
                      }}
                      className="w-full bg-gray-900 border border-gray-700 text-white rounded-lg pl-10 pr-4 py-3 focus:outline-none focus:border-blue-500 transition-colors"
                      placeholder="Confirm master key"
                    />
                  </div>
                </div>

                {error && (
                  <div className="flex items-center gap-2 text-red-400 text-sm bg-red-500 bg-opacity-10 border border-red-500 rounded-lg p-3">
                    <AlertCircle className="w-4 h-4" />
                    <span>{error}</span>
                  </div>
                )}

                <button
                  onClick={handleCreateVault}
                  className="w-full bg-blue-500 hover:bg-blue-600 text-white font-medium py-3 px-4 rounded-lg transition-all duration-200 transform hover:scale-105"
                >
                  Create Vault
                </button>

                <button
                  onClick={() => {
                    setIsCreatingVault(false);
                    setMasterKey('');
                    setConfirmKey('');
                    setError('');
                  }}
                  className="w-full bg-gray-700 hover:bg-gray-600 text-gray-300 font-medium py-3 px-4 rounded-lg transition-all duration-200"
                >
                  Cancel
                </button>
              </div>
            </div>
          )}

          {existingVault && (
            <div>
              <h2 className="text-xl font-semibold text-white mb-6">Unlock Vault</h2>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Master Key
                  </label>
                  <div className="relative">
                    <Key className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-500" />
                    <input
                      type="password"
                      value={masterKey}
                      onChange={(e) => {
                        setMasterKey(e.target.value);
                        setError('');
                      }}
                      onKeyPress={(e) => e.key === 'Enter' && handleUnlock()}
                      className="w-full bg-gray-900 border border-gray-700 text-white rounded-lg pl-10 pr-4 py-3 focus:outline-none focus:border-blue-500 transition-colors"
                      placeholder="Enter your master key"
                      autoFocus
                    />
                  </div>
                </div>

                {error && (
                  <div className="flex items-center gap-2 text-red-400 text-sm bg-red-500 bg-opacity-10 border border-red-500 rounded-lg p-3">
                    <AlertCircle className="w-4 h-4" />
                    <span>{error}</span>
                  </div>
                )}

                <button
                  onClick={handleUnlock}
                  className="w-full bg-blue-500 hover:bg-blue-600 text-white font-medium py-3 px-4 rounded-lg transition-all duration-200 transform hover:scale-105"
                >
                  Unlock Vault
                </button>
              </div>
            </div>
          )}
        </div>

        <p className="text-center text-gray-500 text-sm mt-6">
          Secured with client-side encryption
        </p>
      </div>
    </div>
  );
}
