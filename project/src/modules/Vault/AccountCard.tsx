import { useState } from 'react';
import { Copy, Eye, EyeOff, ExternalLink, Trash2, Check, Briefcase, GraduationCap, Home, Users } from 'lucide-react';
import { Account } from '../../types';
import { decrypt } from '../../utils/encryption';

interface AccountCardProps {
  account: Account;
  masterKey: string;
  onCopy: (accountId: string) => void;
  onDelete: (accountId: string) => void;
}

const roleIcons = {
  Professional: Briefcase,
  Academic: GraduationCap,
  Personal: Home,
  Social: Users,
};

const roleColors = {
  Professional: 'text-blue-400 bg-blue-500',
  Academic: 'text-purple-400 bg-purple-500',
  Personal: 'text-green-400 bg-green-500',
  Social: 'text-pink-400 bg-pink-500',
};

export default function AccountCard({ account, masterKey, onCopy, onDelete }: AccountCardProps) {
  const [showPassword, setShowPassword] = useState(false);
  const [copiedField, setCopiedField] = useState<'username' | 'password' | null>(null);

  const decryptedPassword = decrypt(account.encryptedPassword, masterKey);
  const RoleIcon = roleIcons[account.role];
  const roleColor = roleColors[account.role];

  const handleCopy = async (text: string, field: 'username' | 'password') => {
    await navigator.clipboard.writeText(text);
    setCopiedField(field);
    onCopy(account.id);
    setTimeout(() => setCopiedField(null), 2000);
  };

  const formatLastUsed = (timestamp: number) => {
    const diff = Date.now() - timestamp;
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);

    if (minutes < 1) return 'Just now';
    if (minutes < 60) return `${minutes}m ago`;
    if (hours < 24) return `${hours}h ago`;
    if (days < 30) return `${days}d ago`;
    return new Date(timestamp).toLocaleDateString();
  };

  return (
    <div className="bg-gray-800 border border-gray-700 rounded-lg p-5 hover:border-blue-500 transition-all duration-200 group">
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-2">
            <h3 className="text-lg font-semibold text-white">{account.serviceName}</h3>
            {account.url && (
              <a
                href={account.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-500 hover:text-blue-400 transition-colors"
              >
                <ExternalLink className="w-4 h-4" />
              </a>
            )}
          </div>
          <div className="flex items-center gap-2">
            <div className={`inline-flex items-center gap-1 px-2 py-1 rounded ${roleColor} bg-opacity-20 border border-current`}>
              <RoleIcon className="w-3 h-3" />
              <span className="text-xs font-medium">{account.role}</span>
            </div>
            <span className="text-xs text-gray-500">
              {formatLastUsed(account.lastUsed)}
            </span>
          </div>
        </div>
        <button
          onClick={() => onDelete(account.id)}
          className="text-gray-500 hover:text-red-400 transition-colors opacity-0 group-hover:opacity-100"
        >
          <Trash2 className="w-4 h-4" />
        </button>
      </div>

      <div className="space-y-3">
        <div>
          <label className="block text-xs text-gray-400 mb-1">Username</label>
          <div className="flex items-center gap-2">
            <div className="flex-1 bg-gray-900 border border-gray-700 rounded px-3 py-2 text-white text-sm font-mono">
              {account.username}
            </div>
            <button
              onClick={() => handleCopy(account.username, 'username')}
              className="p-2 bg-gray-900 border border-gray-700 rounded hover:border-blue-500 hover:bg-blue-500 hover:bg-opacity-10 transition-all"
            >
              {copiedField === 'username' ? (
                <Check className="w-4 h-4 text-green-400" />
              ) : (
                <Copy className="w-4 h-4 text-gray-400" />
              )}
            </button>
          </div>
        </div>

        <div>
          <label className="block text-xs text-gray-400 mb-1">Password</label>
          <div className="flex items-center gap-2">
            <div className="flex-1 bg-gray-900 border border-gray-700 rounded px-3 py-2 text-white text-sm font-mono">
              {showPassword ? decryptedPassword : '••••••••••••'}
            </div>
            <button
              onClick={() => setShowPassword(!showPassword)}
              className="p-2 bg-gray-900 border border-gray-700 rounded hover:border-gray-600 transition-all"
            >
              {showPassword ? (
                <EyeOff className="w-4 h-4 text-gray-400" />
              ) : (
                <Eye className="w-4 h-4 text-gray-400" />
              )}
            </button>
            <button
              onClick={() => handleCopy(decryptedPassword, 'password')}
              className="p-2 bg-gray-900 border border-gray-700 rounded hover:border-blue-500 hover:bg-blue-500 hover:bg-opacity-10 transition-all"
            >
              {copiedField === 'password' ? (
                <Check className="w-4 h-4 text-green-400" />
              ) : (
                <Copy className="w-4 h-4 text-gray-400" />
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
