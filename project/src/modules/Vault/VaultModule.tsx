import { useState } from 'react';
import { Search, Import as SortAsc } from 'lucide-react';
import { Account, RoleType, VaultData } from '../../types';
import { encrypt } from '../../utils/encryption';
import { addAccount, deleteAccount, updateLastUsed } from '../../utils/storage';
import AccountCard from './AccountCard';
import AddAccountForm from './AddAccountForm';

interface VaultModuleProps {
  vaultData: VaultData;
  masterKey: string;
  onVaultUpdate: (data: VaultData) => void;
  selectedRole: RoleType | 'All';
}

export default function VaultModule({
  vaultData,
  masterKey,
  onVaultUpdate,
  selectedRole,
}: VaultModuleProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<'lastUsed' | 'name'>('lastUsed');

  const handleAddAccount = (data: {
    serviceName: string;
    username: string;
    password: string;
    url: string;
    role: RoleType;
  }) => {
    const encryptedPassword = encrypt(data.password, masterKey);
    const newAccount: Account = {
      id: crypto.randomUUID(),
      serviceName: data.serviceName,
      username: data.username,
      encryptedPassword,
      url: data.url,
      role: data.role,
      lastUsed: Date.now(),
      createdAt: Date.now(),
    };

    const updatedData = addAccount(newAccount, vaultData);
    onVaultUpdate(updatedData);
  };

  const handleDeleteAccount = (accountId: string) => {
    if (confirm('Are you sure you want to delete this account?')) {
      const updatedData = deleteAccount(accountId, vaultData);
      onVaultUpdate(updatedData);
    }
  };

  const handleCopyField = (accountId: string) => {
    const updatedData = updateLastUsed(accountId, vaultData);
    onVaultUpdate(updatedData);
  };

  const filteredAccounts = vaultData.accounts
    .filter((account) => {
      const matchesRole = selectedRole === 'All' || account.role === selectedRole;
      const matchesSearch =
        account.serviceName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        account.username.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesRole && matchesSearch;
    })
    .sort((a, b) => {
      if (sortBy === 'lastUsed') {
        return b.lastUsed - a.lastUsed;
      }
      return a.serviceName.localeCompare(b.serviceName);
    });

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-500" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search accounts..."
            className="w-full bg-gray-800 border border-gray-700 text-white rounded-lg pl-10 pr-4 py-3 focus:outline-none focus:border-blue-500 transition-colors"
          />
        </div>
        <button
          onClick={() => setSortBy(sortBy === 'lastUsed' ? 'name' : 'lastUsed')}
          className="flex items-center gap-2 bg-gray-800 border border-gray-700 text-gray-300 rounded-lg px-4 py-3 hover:border-gray-600 transition-colors"
        >
          <SortAsc className="w-5 h-5" />
          <span className="text-sm font-medium">
            {sortBy === 'lastUsed' ? 'Last Used' : 'Name'}
          </span>
        </button>
      </div>

      <AddAccountForm onAdd={handleAddAccount} />

      {filteredAccounts.length === 0 ? (
        <div className="text-center py-12 bg-gray-800 border border-gray-700 rounded-lg">
          <p className="text-gray-400">
            {searchQuery
              ? 'No accounts found matching your search'
              : selectedRole !== 'All'
              ? `No ${selectedRole.toLowerCase()} accounts yet`
              : 'No accounts yet. Add your first account to get started.'}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {filteredAccounts.map((account) => (
            <AccountCard
              key={account.id}
              account={account}
              masterKey={masterKey}
              onCopy={handleCopyField}
              onDelete={handleDeleteAccount}
            />
          ))}
        </div>
      )}

      {filteredAccounts.length > 0 && (
        <div className="text-center text-sm text-gray-500">
          Showing {filteredAccounts.length} of {vaultData.accounts.length} accounts
        </div>
      )}
    </div>
  );
}
