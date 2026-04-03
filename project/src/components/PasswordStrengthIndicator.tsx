import { calculatePasswordStrength } from '../utils/encryption';

interface PasswordStrengthIndicatorProps {
  password: string;
}

export default function PasswordStrengthIndicator({ password }: PasswordStrengthIndicatorProps) {
  const strength = calculatePasswordStrength(password);
  const percentage = (strength.score / 7) * 100;

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <span className="text-xs text-gray-400">Password Strength</span>
        <span className={`text-xs font-medium ${
          strength.label === 'Weak' ? 'text-red-400' :
          strength.label === 'Fair' ? 'text-orange-400' :
          strength.label === 'Good' ? 'text-yellow-400' :
          strength.label === 'Strong' ? 'text-green-400' :
          'text-gray-400'
        }`}>
          {strength.label}
        </span>
      </div>
      <div className="w-full bg-gray-700 rounded-full h-2 overflow-hidden">
        <div
          className={`h-full transition-all duration-300 ${strength.color}`}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
}
