import { createContext, useContext, useState, useCallback, type ReactNode } from 'react';

export interface User {
  id: string;
  email: string;
  name: string;
  company?: string;
  tier: 'free' | 'basic' | 'pro' | 'premium';
  rowsUsed: number;
  rowLimit: number;
  conversions: number;
  resetDate: string;
  createdAt: string;
}

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (name: string, email: string, password: string) => Promise<void>;
  logout: () => void;
  updateUser: (updates: Partial<User>) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const MOCK_USER: User = {
  id: '1',
  email: 'sarah.jones@planners.co.uk',
  name: 'Sarah Jones',
  company: 'Urban Planners Ltd',
  tier: 'basic',
  rowsUsed: 423,
  rowLimit: 1000,
  conversions: 12,
  resetDate: '2026-03-01',
  createdAt: '2025-11-10',
};

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);

  const login = useCallback(async (_email: string, _password: string) => {
    await new Promise(r => setTimeout(r, 800));
    setUser(MOCK_USER);
  }, []);

  const register = useCallback(async (name: string, email: string, _password: string) => {
    await new Promise(r => setTimeout(r, 800));
    setUser({ ...MOCK_USER, name, email, tier: 'free', rowsUsed: 0, rowLimit: 100 });
  }, []);

  const logout = useCallback(() => setUser(null), []);

  const updateUser = useCallback((updates: Partial<User>) => {
    setUser(prev => prev ? { ...prev, ...updates } : null);
  }, []);

  return (
    <AuthContext.Provider value={{ user, isAuthenticated: !!user, login, register, logout, updateUser }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be within AuthProvider');
  return ctx;
}
