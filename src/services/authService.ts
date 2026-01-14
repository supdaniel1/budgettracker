import { supabase } from '../lib/supabase';
import bcrypt from 'bcryptjs';
import { User, Subscription, Plan } from '../types';
import { getStorageItem, setStorageItem, removeStorageItem } from '../lib/utils';

const SESSION_KEY = 'budget_tracker_session';
const SESSION_TIMEOUT = 30 * 60 * 1000; // 30 minutes

export interface AuthSession {
  user: User;
  subscription: Subscription;
  plan: Plan;
  expiresAt: number;
}

export interface SignupData {
  email: string;
  password: string;
  full_name: string;
  username: string;
  contact_number?: string;
}

export interface LoginData {
  email: string;
  password: string;
}

class AuthService {
  private session: AuthSession | null = null;

  constructor() {
    this.loadSession();
  }

  private loadSession(): void {
    const session = getStorageItem<AuthSession | null>(SESSION_KEY, null);
    if (session && session.expiresAt > Date.now()) {
      this.session = session;
    } else {
      this.clearSession();
    }
  }

  private saveSession(session: AuthSession): void {
    session.expiresAt = Date.now() + SESSION_TIMEOUT;
    this.session = session;
    setStorageItem(SESSION_KEY, session);
  }

  private clearSession(): void {
    this.session = null;
    removeStorageItem(SESSION_KEY);
  }

  async signup(data: SignupData): Promise<{ user: User; subscription: Subscription; plan: Plan }> {
    try {
      // Check if email is in invited_emails
      const { data: invitedEmail, error: inviteError } = await supabase
        .from('invited_emails')
        .select('*')
        .eq('email', data.email)
        .eq('is_approved', true)
        .single();

      if (inviteError || !invitedEmail) {
        throw new Error('This email is not approved for signup. Please contact support.');
      }

      // Check if user already exists
      const { data: existingUser } = await supabase
        .from('users')
        .select('id')
        .eq('email', data.email)
        .single();

      if (existingUser) {
        throw new Error('User with this email already exists');
      }

      // Hash password
      const passwordHash = await bcrypt.hash(data.password, 10);

      // Create user
      const { data: user, error: userError } = await supabase
        .from('users')
        .insert({
          email: data.email,
          password_hash: passwordHash,
          full_name: data.full_name,
          username: data.username,
          contact_number: data.contact_number,
          is_owner: false,
          two_factor_enabled: false,
        })
        .select()
        .single();

      if (userError) throw userError;

      // Get the plan for this invite
      const { data: plan, error: planError } = await supabase
        .from('plans')
        .select('*')
        .eq('id', invitedEmail.plan_id)
        .single();

      if (planError) throw planError;

      // Create subscription
      const endDate = new Date();
      endDate.setDate(endDate.getDate() + invitedEmail.trial_days);

      const { data: subscription, error: subError } = await supabase
        .from('subscriptions')
        .insert({
          user_id: user.id,
          plan_id: plan.id,
          status: 'active',
          start_date: new Date().toISOString(),
          end_date: endDate.toISOString(),
          auto_renew: false,
        })
        .select()
        .single();

      if (subError) throw subError;

      // Mark invite as used
      await supabase
        .from('invited_emails')
        .update({ is_used: true, used_at: new Date().toISOString() })
        .eq('id', invitedEmail.id);

      // Create default categories for the user
      await this.createDefaultCategories(user.id);

      return { user, subscription: { ...subscription, plan }, plan };
    } catch (error: any) {
      throw new Error(error.message || 'Signup failed');
    }
  }

  async login(data: LoginData): Promise<{ user: User; subscription: Subscription; plan: Plan }> {
    try {
      // Get user with password hash
      const { data: user, error: userError } = await supabase
        .from('users')
        .select('*')
        .eq('email', data.email)
        .single();

      if (userError || !user) {
        throw new Error('Invalid email or password');
      }

      // Verify password
      const validPassword = await bcrypt.compare(data.password, user.password_hash);
      if (!validPassword) {
        throw new Error('Invalid email or password');
      }

      // Get active subscription
      const { data: subscription, error: subError } = await supabase
        .from('subscriptions')
        .select('*, plans(*)')
        .eq('user_id', user.id)
        .eq('status', 'active')
        .order('created_at', { ascending: false })
        .limit(1)
        .single();

      if (subError) {
        throw new Error('No active subscription found');
      }

      const plan = subscription.plans as unknown as Plan;
      delete (subscription as any).plans;

      // Save session
      const session: AuthSession = {
        user,
        subscription: { ...subscription, plan },
        plan,
        expiresAt: Date.now() + SESSION_TIMEOUT,
      };
      this.saveSession(session);

      return { user, subscription: { ...subscription, plan }, plan };
    } catch (error: any) {
      throw new Error(error.message || 'Login failed');
    }
  }

  async logout(): Promise<void> {
    this.clearSession();
  }

  getSession(): AuthSession | null {
    if (this.session && this.session.expiresAt > Date.now()) {
      return this.session;
    }
    this.clearSession();
    return null;
  }

  isAuthenticated(): boolean {
    return this.getSession() !== null;
  }

  async refreshSession(): Promise<void> {
    const session = this.getSession();
    if (!session) return;

    try {
      const { data: subscription } = await supabase
        .from('subscriptions')
        .select('*, plans(*)')
        .eq('id', session.subscription.id)
        .single();

      if (subscription) {
        const plan = subscription.plans as unknown as Plan;
        delete (subscription as any).plans;
        this.saveSession({ ...session, subscription: { ...subscription, plan }, plan });
      }
    } catch (error) {
      console.error('Failed to refresh session:', error);
    }
  }

  private async createDefaultCategories(userId: string): Promise<void> {
    const defaultCategories = [
      // Expense categories
      { name: 'Food & Dining', type: 'expense', icon: 'utensils', color: '#f59e0b' },
      { name: 'Transportation', type: 'expense', icon: 'car', color: '#3b82f6' },
      { name: 'Shopping', type: 'expense', icon: 'shopping-bag', color: '#ec4899' },
      { name: 'Entertainment', type: 'expense', icon: 'film', color: '#8b5cf6' },
      { name: 'Bills & Utilities', type: 'expense', icon: 'receipt', color: '#ef4444' },
      { name: 'Healthcare', type: 'expense', icon: 'heart-pulse', color: '#10b981' },
      { name: 'Education', type: 'expense', icon: 'graduation-cap', color: '#6366f1' },
      { name: 'Personal Care', type: 'expense', icon: 'sparkles', color: '#d946ef' },
      // Income categories
      { name: 'Salary', type: 'income', icon: 'wallet', color: '#22c55e' },
      { name: 'Business', type: 'income', icon: 'briefcase', color: '#14b8a6' },
      { name: 'Investments', type: 'income', icon: 'trending-up', color: '#06b6d4' },
      { name: 'Other Income', type: 'income', icon: 'coins', color: '#84cc16' },
    ];

    await supabase.from('categories').insert(
      defaultCategories.map(cat => ({
        ...cat,
        user_id: userId,
        is_system: false,
      }))
    );
  }
}

export const authService = new AuthService();
