import { useCallback, useMemo, useState, type ReactNode } from 'react';
import { AuthContext } from '../hooks/authContext';

const LOCAL_AUTH_KEY = 'funcionarios_local_auth';

function readStoredEmail(): string | null {
  try {
    const raw = window.localStorage.getItem(LOCAL_AUTH_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as { email?: unknown } | string;
    if (typeof parsed === 'string' && parsed.trim()) {
      return parsed.trim();
    }
    if (
      parsed &&
      typeof parsed === 'object' &&
      typeof parsed.email === 'string' &&
      parsed.email.trim()
    ) {
      return parsed.email.trim();
    }
    return null;
  } catch {
    return null;
  }
}

function writeStoredEmail(email: string) {
  try {
    window.localStorage.setItem(LOCAL_AUTH_KEY, JSON.stringify({ email }));
  } catch {
    // Ignore storage errors
  }
}

function clearStoredEmail() {
  try {
    window.localStorage.removeItem(LOCAL_AUTH_KEY);
  } catch {
    // Ignore storage errors
  }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [userEmail, setUserEmail] = useState<string | null>(readStoredEmail);

  const login = useCallback((email: string) => {
    const trimmed = email.trim();
    writeStoredEmail(trimmed);
    setUserEmail(trimmed);
  }, []);

  const logout = useCallback(() => {
    clearStoredEmail();
    setUserEmail(null);
  }, []);

  const value = useMemo(
    () => ({
      userEmail,
      isAuthenticated: Boolean(userEmail),
      login,
      logout,
    }),
    [userEmail, login, logout],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
