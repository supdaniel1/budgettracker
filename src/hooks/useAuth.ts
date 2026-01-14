import { useState } from 'react';
import { useApp } from '../context/AppContext';
import { authService, SignupData, LoginData } from '../services/authService';
import { securityService } from '../services/securityService';

export const useAuth = () => {
  const { user, setUser, setSubscription, setPlan, setError, logout } = useApp();
  const [isLoading, setIsLoading] = useState(false);

  const signup = async (data: SignupData) => {
    setIsLoading(true);
    setError(null);

    try {
      const result = await authService.signup(data);
      setUser(result.user);
      setSubscription(result.subscription);
      setPlan(result.plan);
      
      await securityService.logAudit(result.user.id, 'USER_SIGNUP');
      
      return { success: true };
    } catch (error: any) {
      const errorMessage = error.message || 'Signup failed';
      setError(errorMessage);
      return { success: false, error: errorMessage };
    } finally {
      setIsLoading(false);
    }
  };

  const login = async (data: LoginData) => {
    setIsLoading(true);
    setError(null);

    try {
      // Check rate limiting
      const { allowed } = await securityService.checkLoginAttempts(data.email);
      
      if (!allowed) {
        throw new Error('Too many login attempts. Please try again in 15 minutes.');
      }

      const result = await authService.login(data);
      setUser(result.user);
      setSubscription(result.subscription);
      setPlan(result.plan);
      
      await securityService.recordLoginAttempt(data.email, true, result.user.id);
      await securityService.logAudit(result.user.id, 'USER_LOGIN');
      
      return { success: true };
    } catch (error: any) {
      const errorMessage = error.message || 'Login failed';
      setError(errorMessage);
      
      await securityService.recordLoginAttempt(data.email, false);
      
      return { success: false, error: errorMessage };
    } finally {
      setIsLoading(false);
    }
  };

  const handleLogout = async () => {
    if (user) {
      await securityService.logAudit(user.id, 'USER_LOGOUT');
    }
    logout();
  };

  return {
    user,
    isLoading,
    signup,
    login,
    logout: handleLogout,
    isAuthenticated: !!user,
  };
};
