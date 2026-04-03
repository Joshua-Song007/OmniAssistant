import { PasswordStrength } from '../types';

export const generateKey = (masterKey: string): string => {
  let hash = 0;
  for (let i = 0; i < masterKey.length; i++) {
    const char = masterKey.charCodeAt(i);
    hash = (hash << 5) - hash + char;
    hash = hash & hash;
  }
  return btoa(hash.toString());
};

export const hashMasterKey = (masterKey: string): string => {
  return btoa(generateKey(masterKey));
};

export const encrypt = (data: string, masterKey: string): string => {
  const key = generateKey(masterKey);
  const encrypted = btoa(
    data
      .split('')
      .map((char, i) =>
        String.fromCharCode(char.charCodeAt(0) ^ key.charCodeAt(i % key.length))
      )
      .join('')
  );
  return encrypted;
};

export const decrypt = (encryptedData: string, masterKey: string): string => {
  try {
    const key = generateKey(masterKey);
    const decrypted = atob(encryptedData)
      .split('')
      .map((char, i) =>
        String.fromCharCode(char.charCodeAt(0) ^ key.charCodeAt(i % key.length))
      )
      .join('');
    return decrypted;
  } catch {
    return '';
  }
};

export const calculatePasswordStrength = (password: string): PasswordStrength => {
  let score = 0;

  if (!password) return { score: 0, label: 'No Password', color: 'bg-gray-600' };

  if (password.length >= 8) score += 1;
  if (password.length >= 12) score += 1;
  if (password.length >= 16) score += 1;

  if (/[a-z]/.test(password)) score += 1;
  if (/[A-Z]/.test(password)) score += 1;
  if (/[0-9]/.test(password)) score += 1;
  if (/[^a-zA-Z0-9]/.test(password)) score += 1;

  if (score <= 2) return { score, label: 'Weak', color: 'bg-red-500' };
  if (score <= 4) return { score, label: 'Fair', color: 'bg-orange-500' };
  if (score <= 6) return { score, label: 'Good', color: 'bg-yellow-500' };
  return { score, label: 'Strong', color: 'bg-green-500' };
};
