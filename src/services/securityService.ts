import { supabase } from '../lib/supabase';
import { sanitizeHtml } from '../lib/utils';

const MAX_LOGIN_ATTEMPTS = 5;
const LOCKOUT_DURATION = 15 * 60 * 1000; // 15 minutes
const RATE_LIMIT_WINDOW = 60 * 1000; // 1 minute

interface RateLimitEntry {
  count: number;
  resetAt: number;
}

class SecurityService {
  private rateLimits: Map<string, RateLimitEntry> = new Map();

  async logAudit(
    userId: string,
    action: string,
    resourceType?: string,
    resourceId?: string,
    metadata?: Record<string, any>
  ): Promise<void> {
    try {
      await supabase.from('audit_logs').insert({
        user_id: userId,
        action,
        resource_type: resourceType,
        resource_id: resourceId,
        metadata,
        ip_address: await this.getClientIP(),
        user_agent: navigator.userAgent,
      });
    } catch (error) {
      console.error('Failed to log audit:', error);
    }
  }

  async checkLoginAttempts(email: string): Promise<{ allowed: boolean; attemptsRemaining: number }> {
    try {
      const { data: attempts } = await supabase
        .from('login_attempts')
        .select('*')
        .eq('email', email)
        .gte('attempted_at', new Date(Date.now() - LOCKOUT_DURATION).toISOString())
        .order('attempted_at', { ascending: false });

      const attemptCount = attempts?.length || 0;
      const attemptsRemaining = Math.max(0, MAX_LOGIN_ATTEMPTS - attemptCount);

      return {
        allowed: attemptCount < MAX_LOGIN_ATTEMPTS,
        attemptsRemaining,
      };
    } catch (error) {
      console.error('Failed to check login attempts:', error);
      return { allowed: true, attemptsRemaining: MAX_LOGIN_ATTEMPTS };
    }
  }

  async recordLoginAttempt(email: string, success: boolean, userId?: string): Promise<void> {
    try {
      await supabase.from('login_attempts').insert({
        email,
        success,
        user_id: userId,
        ip_address: await this.getClientIP(),
        user_agent: navigator.userAgent,
      });
    } catch (error) {
      console.error('Failed to record login attempt:', error);
    }
  }

  sanitize(input: string): string {
    return sanitizeHtml(input);
  }

  validateInput(input: string, maxLength: number = 1000): boolean {
    if (!input || typeof input !== 'string') return false;
    if (input.length > maxLength) return false;
    
    // Check for common XSS patterns
    const xssPatterns = [
      /<script/i,
      /javascript:/i,
      /on\w+\s*=/i,
      /<iframe/i,
    ];
    
    return !xssPatterns.some(pattern => pattern.test(input));
  }

  checkRateLimit(key: string, maxRequests: number = 10): boolean {
    const now = Date.now();
    const entry = this.rateLimits.get(key);

    if (!entry || now > entry.resetAt) {
      this.rateLimits.set(key, {
        count: 1,
        resetAt: now + RATE_LIMIT_WINDOW,
      });
      return true;
    }

    if (entry.count >= maxRequests) {
      return false;
    }

    entry.count++;
    return true;
  }

  generateCSRFToken(): string {
    return Math.random().toString(36).substring(2) + Date.now().toString(36);
  }

  async getClientIP(): Promise<string> {
    try {
      const response = await fetch('https://api.ipify.org?format=json');
      const data = await response.json();
      return data.ip;
    } catch {
      return 'unknown';
    }
  }

  validateCSRFToken(token: string, storedToken: string): boolean {
    return token === storedToken;
  }

  async createSession(userId: string): Promise<string> {
    const sessionToken = this.generateSessionToken();
    const expiresAt = new Date();
    expiresAt.setHours(expiresAt.getHours() + 24);

    try {
      await supabase.from('auth_sessions').insert({
        user_id: userId,
        session_token: sessionToken,
        expires_at: expiresAt.toISOString(),
        ip_address: await this.getClientIP(),
        user_agent: navigator.userAgent,
      });

      return sessionToken;
    } catch (error) {
      console.error('Failed to create session:', error);
      throw error;
    }
  }

  async validateSession(sessionToken: string): Promise<boolean> {
    try {
      const { data } = await supabase
        .from('auth_sessions')
        .select('*')
        .eq('session_token', sessionToken)
        .eq('is_active', true)
        .gte('expires_at', new Date().toISOString())
        .single();

      return !!data;
    } catch {
      return false;
    }
  }

  async invalidateSession(sessionToken: string): Promise<void> {
    try {
      await supabase
        .from('auth_sessions')
        .update({ is_active: false })
        .eq('session_token', sessionToken);
    } catch (error) {
      console.error('Failed to invalidate session:', error);
    }
  }

  private generateSessionToken(): string {
    const array = new Uint8Array(32);
    crypto.getRandomValues(array);
    return Array.from(array, byte => byte.toString(16).padStart(2, '0')).join('');
  }

  maskSensitiveData(data: string, visibleChars: number = 4): string {
    if (data.length <= visibleChars) return '*'.repeat(data.length);
    return '*'.repeat(data.length - visibleChars) + data.slice(-visibleChars);
  }
}

export const securityService = new SecurityService();
