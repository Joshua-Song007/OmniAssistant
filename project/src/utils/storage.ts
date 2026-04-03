import { VaultData, Account } from '../types';

const STORAGE_KEY = 'omni_assistant_vault';

export const saveVaultData = (data: VaultData): void => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch (error) {
    console.error('Failed to save vault data:', error);
  }
};

export const loadVaultData = (): VaultData | null => {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    if (!data) return null;
    return JSON.parse(data);
  } catch (error) {
    console.error('Failed to load vault data:', error);
    return null;
  }
};

export const initializeVault = (masterKeyHash: string): void => {
  const initialData: VaultData = {
    accounts: [],
    masterKeyHash,
  };
  saveVaultData(initialData);
};

export const addAccount = (account: Account, vaultData: VaultData): VaultData => {
  const updatedData = {
    ...vaultData,
    accounts: [...vaultData.accounts, account],
  };
  saveVaultData(updatedData);
  return updatedData;
};

export const updateAccount = (
  accountId: string,
  updates: Partial<Account>,
  vaultData: VaultData
): VaultData => {
  const updatedData = {
    ...vaultData,
    accounts: vaultData.accounts.map((acc) =>
      acc.id === accountId ? { ...acc, ...updates } : acc
    ),
  };
  saveVaultData(updatedData);
  return updatedData;
};

export const deleteAccount = (accountId: string, vaultData: VaultData): VaultData => {
  const updatedData = {
    ...vaultData,
    accounts: vaultData.accounts.filter((acc) => acc.id !== accountId),
  };
  saveVaultData(updatedData);
  return updatedData;
};

export const updateLastUsed = (accountId: string, vaultData: VaultData): VaultData => {
  return updateAccount(accountId, { lastUsed: Date.now() }, vaultData);
};
