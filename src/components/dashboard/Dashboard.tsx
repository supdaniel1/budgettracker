import React from 'react';
import { useApp } from '../../context/AppContext';
import { Wallet, TrendingUp, TrendingDown, Target, DollarSign, Activity } from 'lucide-react';
import { formatCurrency } from '../../lib/utils';

const Dashboard: React.FC = () => {
  const { user, subscription, plan } = useApp();

  // Mock data - would be fetched from API
  const metrics = {
    totalBalance: 125430.50,
    monthlyIncome: 85000,
    monthlyExpenses: 52340.25,
    safeToSpend: 32659.75,
    activeGoals: 3,
    upcomingBills: 5,
  };

  return (
    <div className="min-h-screen pb-24 safe-area-top">
      {/* Header */}
      <div className="bg-gradient-to-br from-emerald-500 to-teal-500 p-6 pb-12">
        <div className="max-w-screen-xl mx-auto">
          <h1 className="text-2xl font-bold text-white mb-1">
            Welcome back, {user?.full_name?.split(' ')[0]}!
          </h1>
          <p className="text-emerald-50">
            {plan?.name} Plan • {subscription?.status === 'active' ? 'Active' : 'Inactive'}
          </p>
        </div>
      </div>

      <div className="max-w-screen-xl mx-auto px-4 -mt-8">
        {/* Balance Card */}
        <div className="glass-card rounded-3xl p-6 mb-6 shadow-glass-lg">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-slate-600 dark:text-slate-400">
              Total Balance
            </span>
            <Wallet className="w-5 h-5 text-emerald-500" />
          </div>
          <h2 className="text-4xl font-bold gradient-text mb-1">
            {formatCurrency(metrics.totalBalance)}
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            Across all wallets
          </p>
        </div>

        {/* Metrics Grid */}
        <div className="grid grid-cols-2 gap-4 mb-6">
          {/* Monthly Income */}
          <div className="metric-card">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-medium text-slate-600 dark:text-slate-400">
                Income
              </span>
              <div className="w-8 h-8 rounded-lg bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center">
                <TrendingUp className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
              </div>
            </div>
            <p className="text-xl font-bold text-emerald-600 dark:text-emerald-400">
              {formatCurrency(metrics.monthlyIncome)}
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              This month
            </p>
          </div>

          {/* Monthly Expenses */}
          <div className="metric-card">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-medium text-slate-600 dark:text-slate-400">
                Expenses
              </span>
              <div className="w-8 h-8 rounded-lg bg-red-100 dark:bg-red-900/30 flex items-center justify-center">
                <TrendingDown className="w-4 h-4 text-red-600 dark:text-red-400" />
              </div>
            </div>
            <p className="text-xl font-bold text-red-600 dark:text-red-400">
              {formatCurrency(metrics.monthlyExpenses)}
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              This month
            </p>
          </div>

          {/* Safe to Spend */}
          <div className="metric-card">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-medium text-slate-600 dark:text-slate-400">
                Safe to Spend
              </span>
              <div className="w-8 h-8 rounded-lg bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center">
                <DollarSign className="w-4 h-4 text-blue-600 dark:text-blue-400" />
              </div>
            </div>
            <p className="text-xl font-bold">
              {formatCurrency(metrics.safeToSpend)}
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              Available
            </p>
          </div>

          {/* Financial Health */}
          <div className="metric-card">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-medium text-slate-600 dark:text-slate-400">
                Health Score
              </span>
              <div className="w-8 h-8 rounded-lg bg-purple-100 dark:bg-purple-900/30 flex items-center justify-center">
                <Activity className="w-4 h-4 text-purple-600 dark:text-purple-400" />
              </div>
            </div>
            <p className="text-xl font-bold text-purple-600 dark:text-purple-400">
              85/100
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              Excellent
            </p>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="glass-card rounded-2xl p-6 mb-6">
          <h3 className="font-semibold mb-4">Quick Stats</h3>
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center">
                  <Target className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                </div>
                <div>
                  <p className="font-medium">Active Goals</p>
                  <p className="text-sm text-slate-500 dark:text-slate-400">In progress</p>
                </div>
              </div>
              <span className="text-lg font-bold">{metrics.activeGoals}</span>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-amber-100 dark:bg-amber-900/30 flex items-center justify-center">
                  <Activity className="w-5 h-5 text-amber-600 dark:text-amber-400" />
                </div>
                <div>
                  <p className="font-medium">Upcoming Bills</p>
                  <p className="text-sm text-slate-500 dark:text-slate-400">Next 7 days</p>
                </div>
              </div>
              <span className="text-lg font-bold">{metrics.upcomingBills}</span>
            </div>
          </div>
        </div>

        {/* Recent Activity Placeholder */}
        <div className="glass-card rounded-2xl p-6">
          <h3 className="font-semibold mb-4">Recent Activity</h3>
          <div className="text-center py-8 text-slate-500 dark:text-slate-400">
            <Activity className="w-12 h-12 mx-auto mb-3 opacity-50" />
            <p className="text-sm">No recent transactions</p>
            <p className="text-xs mt-1">Start by adding a transaction</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
