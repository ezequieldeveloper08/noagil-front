export const LgpdConfig = {
  DataRetentionDays: 365,
  ConsentCategories: ['essential', 'analytics', 'marketing'] as const,
  DpoEmail: 'dpo@healthbot.com.br',
  PrivacyPolicyUrl: '/privacidade',
  TermsUrl: '/termos',
  CookieName: 'healthbot_consent',
  CookieMaxAgeDays: 180,
} as const;

export type ConsentCategory = typeof LgpdConfig.ConsentCategories[number];

export interface ConsentState {
  essential: boolean;
  analytics: boolean;
  marketing: boolean;
  timestamp: string;
}

export function GetDefaultConsent(): ConsentState {
  return {
    essential: true,
    analytics: false,
    marketing: false,
    timestamp: new Date().toISOString(),
  };
}

export function SaveConsent(consent: ConsentState): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem(LgpdConfig.CookieName, JSON.stringify(consent));
}

export function LoadConsent(): ConsentState | null {
  if (typeof window === 'undefined') return null;
  const stored = localStorage.getItem(LgpdConfig.CookieName);
  if (!stored) return null;
  try {
    return JSON.parse(stored) as ConsentState;
  } catch {
    return null;
  }
}
