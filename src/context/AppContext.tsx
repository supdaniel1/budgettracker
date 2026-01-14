import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { User, Subscription, Plan, AppState } from '../types';
import { authService } from '../services/authService';
import { themeService } from '../services/themeService';

const AppContext = createContext<AppState | undefined>(undefined);

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [subscription, setSubscription] = useState<Subscription | null>(null);
  const [plan, setPlan] = useState<Plan | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [theme] = useState(themeService.getTheme());

  useEffect(() => {
    // Load session on mount
    const session = authService.getSession();
    if (session) {
      setUser(session.user);
      setSubscription(session.subscription);
      setPlan(session.plan);
    }
    setIsLoading(false);

    // Set up session refresh interval
    const refreshInterval = setInterval(() => {
      authService.refreshSession();
    }, 5 * 60 * 1000); // Refresh every 5 minutes

    return () => clearInterval(refreshInterval);
  }, []);

  const logout = () => {
    authService.logout();
    setUser(null);
    setSubscription(null);
    setPlan(null);
  };

  const value: AppState = {
    user,
    subscription,
    plan,
    isLoading,
    error,
    theme,
    setUser,
    setSubscription,
    setPlan,
    setError,
    logout,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export const useApp = (): AppState => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within AppProvider');
  }
  return context;
};
