import { Settings, Database, Lock, Download, Upload, Trash2 } from 'lucide-react';
import { VaultData } from '../../types';

interface SettingsModuleProps {
  vaultData: VaultData;
  onLock: () => void;
}

export default function SettingsModule({ vaultData, onLock }: SettingsModuleProps) {
  const handleExportData = () => {
    const dataStr = JSON.stringify(vaultData, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `omni-assistant-backup-${Date.now()}.json`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const handleImportData = () => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = 'application/json';
    input.onchange = (e) => {
      const file = (e.target as HTMLInputElement).files?.[0];
      if (file) {
        const reader = new FileReader();
        reader.onload = (event) => {
          try {
            const importedData = JSON.parse(event.target?.result as string);
            localStorage.setItem('omni_assistant_vault', JSON.stringify(importedData));
            alert('Data imported successfully. Please refresh the page.');
          } catch {
            alert('Invalid backup file');
          }
        };
        reader.readAsText(file);
      }
    };
    input.click();
  };

  const handleClearAllData = () => {
    if (
      confirm(
        'Are you sure you want to delete all data? This action cannot be undone. Make sure you have a backup!'
      )
    ) {
      if (confirm('This will permanently delete all your accounts. Continue?')) {
        localStorage.removeItem('omni_assistant_vault');
        window.location.reload();
      }
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-gray-800 border border-gray-700 rounded-lg p-6">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-3 bg-blue-500 bg-opacity-20 rounded-lg border border-blue-500">
            <Settings className="w-6 h-6 text-blue-400" />
          </div>
          <div>
            <h2 className="text-xl font-semibold text-white">Settings</h2>
            <p className="text-sm text-gray-400">Manage your vault preferences</p>
          </div>
        </div>

        <div className="space-y-4">
          <div className="bg-gray-900 border border-gray-700 rounded-lg p-5">
            <div className="flex items-start gap-4">
              <div className="p-2 bg-blue-500 bg-opacity-20 rounded-lg">
                <Lock className="w-5 h-5 text-blue-400" />
              </div>
              <div className="flex-1">
                <h3 className="text-white font-medium mb-1">Lock Vault</h3>
                <p className="text-sm text-gray-400 mb-3">
                  Secure your vault by locking it. You'll need your master key to unlock it again.
                </p>
                <button
                  onClick={onLock}
                  className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200"
                >
                  Lock Now
                </button>
              </div>
            </div>
          </div>

          <div className="bg-gray-900 border border-gray-700 rounded-lg p-5">
            <div className="flex items-start gap-4">
              <div className="p-2 bg-green-500 bg-opacity-20 rounded-lg">
                <Download className="w-5 h-5 text-green-400" />
              </div>
              <div className="flex-1">
                <h3 className="text-white font-medium mb-1">Export Data</h3>
                <p className="text-sm text-gray-400 mb-3">
                  Download a backup of your encrypted vault data as a JSON file.
                </p>
                <button
                  onClick={handleExportData}
                  className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200"
                >
                  Export Backup
                </button>
              </div>
            </div>
          </div>

          <div className="bg-gray-900 border border-gray-700 rounded-lg p-5">
            <div className="flex items-start gap-4">
              <div className="p-2 bg-yellow-500 bg-opacity-20 rounded-lg">
                <Upload className="w-5 h-5 text-yellow-400" />
              </div>
              <div className="flex-1">
                <h3 className="text-white font-medium mb-1">Import Data</h3>
                <p className="text-sm text-gray-400 mb-3">
                  Restore your vault from a previously exported backup file.
                </p>
                <button
                  onClick={handleImportData}
                  className="bg-yellow-500 hover:bg-yellow-600 text-white px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200"
                >
                  Import Backup
                </button>
              </div>
            </div>
          </div>

          <div className="bg-gray-900 border border-red-700 rounded-lg p-5">
            <div className="flex items-start gap-4">
              <div className="p-2 bg-red-500 bg-opacity-20 rounded-lg">
                <Trash2 className="w-5 h-5 text-red-400" />
              </div>
              <div className="flex-1">
                <h3 className="text-white font-medium mb-1">Clear All Data</h3>
                <p className="text-sm text-gray-400 mb-3">
                  Permanently delete all vault data. This action cannot be undone.
                </p>
                <button
                  onClick={handleClearAllData}
                  className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200"
                >
                  Delete Everything
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-gray-800 border border-gray-700 rounded-lg p-6">
        <div className="flex items-center gap-3 mb-4">
          <Database className="w-5 h-5 text-gray-400" />
          <h3 className="text-lg font-semibold text-white">Storage Information</h3>
        </div>
        <div className="space-y-2 text-sm">
          <div className="flex justify-between text-gray-400">
            <span>Total Accounts:</span>
            <span className="text-white font-medium">{vaultData.accounts.length}</span>
          </div>
          <div className="flex justify-between text-gray-400">
            <span>Storage Type:</span>
            <span className="text-white font-medium">LocalStorage</span>
          </div>
          <div className="flex justify-between text-gray-400">
            <span>Encryption:</span>
            <span className="text-green-400 font-medium">Client-Side</span>
          </div>
        </div>
      </div>
    </div>
  );
}
