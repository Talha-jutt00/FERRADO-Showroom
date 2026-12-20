import React, { createContext, useCallback, useContext, useMemo, useState } from 'react';
import type { MarketRegion } from '../config/currency';

export interface DemoUserSession {
  id: string;
  fullName: string;
  email: string;
  market: MarketRegion;
  tier: string;
  signedInAt: string;
}

interface AuthContextValue {
  user: DemoUserSession | null;
  signInDemo: (email: string, market: MarketRegion) => Promise<void>;
  signUpDemo: (fullName: string, email: string, market: MarketRegion) => Promise<void>;
  signOutDemo: () => void;
  requestPasswordResetDemo: (email: string) => Promise<string>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

// Note: Intentionally uses sessionStorage only for non-sensitive UI session preview.
// Never stores passwords or secrets in localStorage/sessionStorage.
const DEMO_SESSION_KEY = 'ferrado_demo_session_preview';

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<DemoUserSession | null>(() => {
    if (typeof window === 'undefined') return null;
    try {
      const raw = window.sessionStorage.getItem(DEMO_SESSION_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw) as DemoUserSession;
      return parsed && typeof parsed.email === 'string' ? parsed : null;
    } catch {
      return null;
    }
  });

  const signInDemo = useCallback(async (email: string, market: MarketRegion) => {
    await new Promise((resolve) => window.setTimeout(resolve, 450));
    const localPart = email.split('@')[0] || 'Collector';
    const derivedName = localPart
      .replace(/[._-]+/g, ' ')
      .replace(/\b\w/g, (ch) => ch.toUpperCase());

    const session: DemoUserSession = {
      id: `demo_${Date.now().toString(36)}`,
      fullName: derivedName,
      email: email.trim().toLowerCase(),
      market,
      tier: 'Private Client Preview',
      signedInAt: new Date().toISOString(),
    };
    setUser(session);
    if (typeof window !== 'undefined') {
      window.sessionStorage.setItem(DEMO_SESSION_KEY, JSON.stringify(session));
    }
  }, []);

  const signUpDemo = useCallback(
    async (fullName: string, email: string, market: MarketRegion) => {
      await new Promise((resolve) => window.setTimeout(resolve, 500));
      const session: DemoUserSession = {
        id: `demo_${Date.now().toString(36)}`,
        fullName: fullName.trim(),
        email: email.trim().toLowerCase(),
        market,
        tier: 'Private Client Preview',
        signedInAt: new Date().toISOString(),
      };
      setUser(session);
      if (typeof window !== 'undefined') {
        window.sessionStorage.setItem(DEMO_SESSION_KEY, JSON.stringify(session));
      }
    },
    []
  );

  const signOutDemo = useCallback(() => {
    setUser(null);
    if (typeof window !== 'undefined') {
      window.sessionStorage.removeItem(DEMO_SESSION_KEY);
    }
  }, []);

  const requestPasswordResetDemo = useCallback(async (email: string) => {
    await new Promise((resolve) => window.setTimeout(resolve, 450));
    return `Frontend demonstration only: no email was dispatched to ${email.trim().toLowerCase()}. In production, this triggers a signed, time-limited token delivered via transactional SMTP.`;
  }, []);

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      signInDemo,
      signUpDemo,
      signOutDemo,
      requestPasswordResetDemo,
    }),
    [user, signInDemo, signUpDemo, signOutDemo, requestPasswordResetDemo]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return ctx;
}
