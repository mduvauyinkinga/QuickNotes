import React, { createContext, useContext, useState, useCallback, ReactNode } from 'react';
import { User, SubscriptionTier, SUBSCRIPTION_LIMITS } from '@/types';

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  signup: (name: string, email: string, password: string, isFirstAdmin?: boolean) => Promise<boolean>;
  logout: () => void;
  updateSubscription: (tier: SubscriptionTier) => void;
  incrementAiQuestions: () => boolean;
  incrementPapersAccessed: () => boolean;
  canAccessAi: () => boolean;
  canAccessPaper: () => boolean;
}

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(() => {
    const saved = localStorage.getItem('quicknotes_user');
    return saved ? JSON.parse(saved) : null;
  });

  const saveUser = (u: User | null) => {
    setUser(u);
    if (u) localStorage.setItem('quicknotes_user', JSON.stringify(u));
    else localStorage.removeItem('quicknotes_user');
  };

  const login = useCallback(async (email: string, _password: string) => {
    const users = JSON.parse(localStorage.getItem('quicknotes_users') || '[]');
    const found = users.find((u: any) => u.email === email);
    if (found) {
      const u: User = { ...found, aiQuestionsUsedToday: 0, papersAccessedToday: 0 };
      saveUser(u);
      return true;
    }
    return false;
  }, []);

  const signup = useCallback(async (name: string, email: string, _password: string, isFirstAdmin = false) => {
    const users = JSON.parse(localStorage.getItem('quicknotes_users') || '[]');
    if (users.find((u: any) => u.email === email)) return false;

    let role = 'student';
    if (isFirstAdmin || localStorage.getItem('adminCreated') === null) {
      role = 'admin';
      localStorage.setItem('adminCreated', 'true');
    }

    const newUser: User = {
      id: crypto.randomUUID(),
      email,
      name,
      role,
      subscription: 'standard',
      aiQuestionsUsedToday: 0,
      papersAccessedToday: 0,
    };
    users.push({ ...newUser, password: _password });
    localStorage.setItem('quicknotes_users', JSON.stringify(users));
    saveUser(newUser);
    return true;
  }, []);

  const logout = useCallback(() => saveUser(null), []);

  const updateSubscription = useCallback((tier: SubscriptionTier) => {
    if (user) saveUser({ ...user, subscription: tier });
  }, [user]);

  const canAccessAi = useCallback(() => {
    if (!user) return false;
    const limits = SUBSCRIPTION_LIMITS[user.subscription];
    return user.aiQuestionsUsedToday < limits.aiQuestions;
  }, [user]);

  const canAccessPaper = useCallback(() => {
    if (!user) return false;
    const limits = SUBSCRIPTION_LIMITS[user.subscription];
    return user.papersAccessedToday < limits.papers;
  }, [user]);

  const incrementAiQuestions = useCallback(() => {
    if (!user || !canAccessAi()) return false;
    const newUser = { ...user, aiQuestionsUsedToday: user.aiQuestionsUsedToday + 1 };
    saveUser(newUser);
    return true;
  }, [user, canAccessAi]);

  const incrementPapersAccessed = useCallback(() => {
    if (!user || !canAccessPaper()) return false;
    const newUser = { ...user, papersAccessedToday: user.papersAccessedToday + 1 };
    saveUser(newUser);
    return true;
  }, [user, canAccessPaper]);

  return (
    <AuthContext.Provider value={{
      user, 
      isAuthenticated: !!user, 
      login, 
      signup, 
      logout,
      updateSubscription, 
      incrementAiQuestions, 
      incrementPapersAccessed,
      canAccessAi, 
      canAccessPaper,
    }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}

