import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { useAuth } from '../../hooks/useAuth';
import { useTheme } from '../../hooks/useTheme';
import {
  Mail,
  Phone,
  CreditCard,
  Moon,
  Sun,
  LogOut,
  Crown,
  Settings,
  HelpCircle,
} from 'lucide-react';
import { formatDate, getInitials } from '../../lib/utils';

const Profile: React.FC = () => {
  const navigate = useNavigate();
  const { user, subscription, plan } = useApp();
  const { logout } = useAuth();
  const { isDarkMode, toggleDarkMode } = useTheme();

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  const subscriptionEndDate = subscription?.end_date
    ? formatDate(subscription.end_date, 'long')
    : 'N/A';

  return (
    <div className="min-h-screen pb-24 safe-area-top">
      {/* Header */}
      <div className="bg-gradient-to-br from-emerald-500 to-teal-500 p-6 pb-16">
        <div className="max-w-screen-xl mx-auto">
          <h1 className="text-2xl font-bold text-white">Profile</h1>
        </div>
      </div>

      <div className="max-w-screen-xl mx-auto px-4 -mt-12">
        {/* Profile Card */}
        <div className="glass-card rounded-3xl p-6 mb-6 shadow-glass-lg">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-500 flex items-center justify-center text-white text-2xl font-bold shadow-lg">
              {user ? getInitials(user.full_name) : 'U'}
            </div>
            <div className="flex-1">
              <h2 className="text-xl font-bold">{user?.full_name}</h2>
              <p className="text-slate-600 dark:text-slate-400">@{user?.username}</p>
            </div>
          </div>

          <div className="space-y-3">
            <div className="flex items-center gap-3 text-sm">
              <Mail className="w-5 h-5 text-slate-400" />
              <span>{user?.email}</span>
            </div>
            {user?.contact_number && (
              <div className="flex items-center gap-3 text-sm">
                <Phone className="w-5 h-5 text-slate-400" />
                <span>{user.contact_number}</span>
              </div>
            )}
          </div>
        </div>

        {/* Subscription Card */}
        <div className="glass-card rounded-2xl p-6 mb-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-xl bg-amber-100 dark:bg-amber-900/30 flex items-center justify-center">
              <Crown className="w-5 h-5 text-amber-600 dark:text-amber-400" />
            </div>
            <div className="flex-1">
              <h3 className="font-semibold">{plan?.name}</h3>
              <p className="text-sm text-slate-600 dark:text-slate-400 capitalize">
                {subscription?.status}
              </p>
            </div>
            <button
              onClick={() => navigate('/subscription')}
              className="btn-secondary text-sm px-4 py-2"
            >
              Manage
            </button>
          </div>

          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <p className="text-slate-600 dark:text-slate-400">Valid Until</p>
              <p className="font-semibold">{subscriptionEndDate}</p>
            </div>
            <div>
              <p className="text-slate-600 dark:text-slate-400">Max Wallets</p>
              <p className="font-semibold">{plan?.max_wallets || 0}</p>
            </div>
          </div>
        </div>

        {/* Settings */}
        <div className="glass-card rounded-2xl p-6 mb-6">
          <h3 className="font-semibold mb-4">Settings</h3>
          <div className="space-y-1">
            <button
              onClick={toggleDarkMode}
              className="w-full flex items-center justify-between p-4 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            >
              <div className="flex items-center gap-3">
                {isDarkMode ? (
                  <Moon className="w-5 h-5 text-slate-400" />
                ) : (
                  <Sun className="w-5 h-5 text-slate-400" />
                )}
                <span>Dark Mode</span>
              </div>
              <div
                className={`w-12 h-6 rounded-full transition-colors ${
                  isDarkMode ? 'bg-emerald-500' : 'bg-slate-300'
                }`}
              >
                <div
                  className={`w-5 h-5 rounded-full bg-white shadow-md transition-transform transform ${
                    isDarkMode ? 'translate-x-6' : 'translate-x-0.5'
                  } mt-0.5`}
                />
              </div>
            </button>

            <button
              onClick={() => navigate('/subscription')}
              className="w-full flex items-center gap-3 p-4 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            >
              <CreditCard className="w-5 h-5 text-slate-400" />
              <span>Subscription & Plans</span>
            </button>

            <button
              onClick={() => navigate('/help')}
              className="w-full flex items-center gap-3 p-4 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            >
              <HelpCircle className="w-5 h-5 text-slate-400" />
              <span>Help Center</span>
            </button>

            <button
              className="w-full flex items-center gap-3 p-4 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            >
              <Settings className="w-5 h-5 text-slate-400" />
              <span>Account Settings</span>
            </button>
          </div>
        </div>

        {/* Logout Button */}
        <button
          onClick={handleLogout}
          className="w-full glass-card rounded-2xl p-4 text-red-500 hover:text-red-600 font-medium flex items-center justify-center gap-2 transition-colors"
        >
          <LogOut className="w-5 h-5" />
          Sign Out
        </button>
      </div>
    </div>
  );
};

export default Profile;
