export interface User {
  id: string;
  email: string;
  full_name: string;
  username: string;
  contact_number?: string;
  is_owner: boolean;
  profile_picture?: string;
  theme_preference?: string;
  notification_preferences?: Record<string, boolean>;
  two_factor_enabled: boolean;
  created_at: string;
  updated_at: string;
}

export interface Plan {
  id: string;
  name: string;
  slug: string;
  price: number;
  currency: string;
  interval: 'monthly' | 'yearly';
  max_wallets: number;
  max_spaces: number;
  max_goals: number;
  cloud_sync_enabled: boolean;
  features: string[];
  is_active: boolean;
}

export interface Subscription {
  id: string;
  user_id: string;
  plan_id: string;
  status: 'active' | 'expired' | 'cancelled' | 'pending';
  start_date: string;
  end_date: string;
  auto_renew: boolean;
  custom_overrides?: {
    max_wallets?: number;
    cloud_sync_enabled?: boolean;
  };
  plan?: Plan;
}

export interface Wallet {
  id: string;
  user_id: string;
  space_id?: string;
  name: string;
  type: 'bank' | 'cash' | 'e_wallet' | 'credit';
  currency: string;
  initial_balance: number;
  current_balance: number;
  icon?: string;
  color?: string;
  is_shared: boolean;
  is_archived: boolean;
  created_at: string;
  updated_at: string;
}

export interface Transaction {
  id: string;
  wallet_id: string;
  category_id?: string;
  user_id: string;
  type: 'expense' | 'income' | 'transfer';
  amount: number;
  currency: string;
  description?: string;
  transaction_date: string;
  tags?: string[];
  receipt_url?: string;
  location?: string;
  is_recurring: boolean;
  recurring_item_id?: string;
  created_at: string;
  category?: Category;
  wallet?: Wallet;
}

export interface Category {
  id: string;
  user_id?: string;
  name: string;
  type: 'expense' | 'income';
  icon: string;
  color: string;
  is_system: boolean;
  parent_id?: string;
}

export interface Bill {
  id: string;
  user_id: string;
  wallet_id?: string;
  category_id?: string;
  title: string;
  amount: number;
  currency: string;
  due_date: string;
  recurrence_pattern?: 'daily' | 'weekly' | 'monthly' | 'yearly';
  recurrence_interval?: number;
  status: 'pending' | 'paid' | 'overdue';
  reminder_days?: number;
  notes?: string;
  created_at: string;
}

export interface Goal {
  id: string;
  user_id: string;
  wallet_id?: string;
  title: string;
  target_amount: number;
  current_amount: number;
  currency: string;
  target_date?: string;
  category?: string;
  icon?: string;
  color?: string;
  status: 'active' | 'completed' | 'cancelled';
  created_at: string;
}

export interface RecurringItem {
  id: string;
  user_id: string;
  wallet_id?: string;
  category_id?: string;
  type: 'expense' | 'income';
  amount: number;
  currency: string;
  description: string;
  recurrence_pattern: 'daily' | 'weekly' | 'monthly' | 'yearly';
  recurrence_interval: number;
  start_date: string;
  end_date?: string;
  is_active: boolean;
  last_generated?: string;
}

export interface Space {
  id: string;
  owner_id: string;
  name: string;
  description?: string;
  type: 'personal' | 'family' | 'business' | 'shared';
  member_limit: number;
  created_at: string;
}

export interface SpaceMember {
  id: string;
  space_id: string;
  user_id: string;
  role: 'owner' | 'admin' | 'member' | 'viewer';
  joined_at: string;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  category: string;
  points: number;
  condition_type: string;
  condition_value: number;
  is_active: boolean;
}

export interface UserAchievement {
  id: string;
  user_id: string;
  achievement_id: string;
  progress: number;
  is_completed: boolean;
  completed_at?: string;
  achievement?: Achievement;
}

export interface Challenge {
  id: string;
  title: string;
  description: string;
  type: 'savings' | 'budgeting' | 'streak' | 'custom';
  target_value: number;
  duration_days: number;
  reward_points: number;
  icon: string;
  is_active: boolean;
}

export interface UserChallenge {
  id: string;
  user_id: string;
  challenge_id: string;
  start_date: string;
  end_date: string;
  current_value: number;
  status: 'active' | 'completed' | 'failed' | 'abandoned';
  completed_at?: string;
  challenge?: Challenge;
}

export interface Streak {
  id: string;
  user_id: string;
  type: 'daily_logging' | 'budget_adherence' | 'savings';
  current_count: number;
  longest_count: number;
  last_activity_date: string;
}

export interface DailyMood {
  id: string;
  user_id: string;
  date: string;
  mood: 'excellent' | 'good' | 'neutral' | 'bad' | 'terrible';
  notes?: string;
  spending_amount?: number;
}

export interface Friendship {
  id: string;
  user_id: string;
  friend_id: string;
  status: 'pending' | 'accepted' | 'blocked';
  created_at: string;
  friend?: User;
}

export interface Notification {
  id: string;
  user_id: string;
  type: string;
  title: string;
  message: string;
  data?: Record<string, any>;
  is_read: boolean;
  created_at: string;
}

export interface AuditLog {
  id: string;
  user_id: string;
  action: string;
  resource_type?: string;
  resource_id?: string;
  metadata?: Record<string, any>;
  ip_address?: string;
  user_agent?: string;
  created_at: string;
}

export interface AppState {
  user: User | null;
  subscription: Subscription | null;
  plan: Plan | null;
  isLoading: boolean;
  error: string | null;
  theme: string;
  setUser: (user: User | null) => void;
  setSubscription: (subscription: Subscription | null) => void;
  setPlan: (plan: Plan | null) => void;
  setError: (error: string | null) => void;
  logout: () => void;
}

export interface FeatureLimit {
  feature: string;
  limit: number;
  used: number;
  allowed: boolean;
}

export interface ThemeConfig {
  name: string;
  colors: {
    primary: string;
    secondary: string;
    background: string;
    surface: string;
    text: string;
    textSecondary: string;
    border: string;
  };
}
