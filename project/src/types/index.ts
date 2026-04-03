export type RoleType = 'Professional' | 'Academic' | 'Personal' | 'Social';

export interface Account {
  id: string;
  serviceName: string;
  username: string;
  encryptedPassword: string;
  url: string;
  role: RoleType;
  lastUsed: number;
  createdAt: number;
}

export interface VaultData {
  accounts: Account[];
  masterKeyHash: string;
}

export type PasswordStrength = {
  score: number;
  label: string;
  color: string;
};
