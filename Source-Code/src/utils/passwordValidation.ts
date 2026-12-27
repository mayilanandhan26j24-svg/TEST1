export interface PasswordRuleResult {
  id: string;
  label: string;
  passed: boolean;
}

export type PasswordStrength = 'weak' | 'fair' | 'good' | 'strong';

export interface PasswordValidationResult {
  rules: PasswordRuleResult[];
  isValid: boolean;
  score: number;
  strength: PasswordStrength;
  errorMessage?: string;
}

export function evaluatePassword(password: string): PasswordValidationResult {
  const rules: PasswordRuleResult[] = [
    {
      id: 'length',
      label: 'At least 8 characters',
      passed: password.length >= 8,
    },
    {
      id: 'uppercase',
      label: 'One uppercase letter (A–Z)',
      passed: /[A-Z]/.test(password),
    },
    {
      id: 'lowercase',
      label: 'One lowercase letter (a–z)',
      passed: /[a-z]/.test(password),
    },
    {
      id: 'number',
      label: 'One number (0–9)',
      passed: /\d/.test(password),
    },
    {
      id: 'special',
      label: 'One special character (!@#$...)',
      passed: /[^A-Za-z0-9]/.test(password),
    },
  ];

  const score = rules.filter((rule) => rule.passed).length;
  const isValid = score === rules.length;

  const strength: PasswordStrength =
    score <= 2 ? 'weak' : score === 3 ? 'fair' : score === 4 ? 'good' : 'strong';

  const firstMissing = rules.find((rule) => !rule.passed);
  const errorMessage = isValid
    ? undefined
    : `Password must include: ${firstMissing?.label.toLowerCase()}.`;

  return { rules, isValid, score, strength, errorMessage };
}
